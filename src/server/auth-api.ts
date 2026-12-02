/** Server-only sign-in and sign-up API. Never import this from code under src/app. */
import type { Storage } from './storage';

export interface AuthConfig {
  email?: string;
  password?: string;
  secret?: string;
}

export interface AuthContext {
  config: AuthConfig;
  storage: () => Storage;
  ip: string;
}

export interface Session {
  role: 'admin' | 'customer';
  /** Hash that identifies the account in storage; "admin" for the administrator */
  id: string;
}

interface Profile {
  role: 'resident' | 'business';
  fullName: string;
  email: string;
  phone: string;
  lga: string;
  address: string;
  businessName: string;
  businessCategory: string;
}

interface Account extends Profile {
  createdAt: string;
  password: PasswordHash;
}

interface PasswordHash {
  salt: string;
  iterations: number;
  hash: string;
}

const COOKIE = 'ecobin_session';
const MINUTE = 60;
const HOUR = 60 * MINUTE;
const SESSION_SECONDS = 12 * HOUR;
const REMEMBERED_SECONDS = 7 * 24 * HOUR;
// Kept moderate for Netlify Edge's CPU limit; stored per account so it can be raised later
const HASH_ITERATIONS = 100_000;
const MAX_BODY = 10_000;

const encoder = new TextEncoder();

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
const fromHex = (hex: string) =>
  Uint8Array.from(hex.match(/../g) ?? [], (pair) => parseInt(pair, 16));
const normalizeEmail = (email: string) => email.trim().toLowerCase();

async function sha256(text: string): Promise<string> {
  return toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(text))));
}

// ---- Signing ----

async function hmacKey(...parts: string[]): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(JSON.stringify(parts)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
}

/** Returns null when a setting it needs is missing, so missing settings always deny access. */
async function sessionKey(config: AuthConfig, role: string): Promise<CryptoKey | null> {
  const { email, password, secret } = config;
  if (!secret || secret.length < 32) return null;
  if (role === 'customer') return hmacKey(secret, 'customer');
  // Including the password signs the admin out everywhere when it changes
  return role === 'admin' && email && password ? hmacKey(secret, email, password) : null;
}

async function sign(key: CryptoKey, text: string): Promise<string> {
  return toHex(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(text))));
}

/** crypto.subtle.verify compares in constant time. */
async function verify(key: CryptoKey, signature: string, text: string): Promise<boolean> {
  if (!/^[0-9a-f]{64}$/.test(signature)) return false;
  return crypto.subtle.verify('HMAC', key, fromHex(signature), encoder.encode(text));
}

async function sameText(key: CryptoKey, a: string, b: string): Promise<boolean> {
  return verify(key, await sign(key, `compare:${a}`), `compare:${b}`);
}

// ---- Passwords ----

async function hashPassword(
  password: string,
  salt = toHex(crypto.getRandomValues(new Uint8Array(16))),
  iterations = HASH_ITERATIONS,
): Promise<PasswordHash> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: fromHex(salt), iterations },
    key,
    256,
  );
  return { salt, iterations, hash: toHex(new Uint8Array(bits)) };
}

// ---- Rate limiting ----

/** Counts one attempt. Returns false when over the limit, or when the count cannot be saved. */
async function allowAttempt(
  storage: Storage,
  bucket: string,
  limit: number,
  windowSeconds: number,
): Promise<boolean> {
  const key = `limit/${await sha256(bucket)}`;
  for (let tries = 0; tries < 5; tries++) {
    const stored = await storage.read<{ count: number; resetAt: number }>(key);
    const now = Date.now() / 1000;
    const active = stored && stored.value.resetAt > now ? stored.value : null;
    if (active && active.count >= limit) return false;

    const next = {
      count: (active?.count ?? 0) + 1,
      resetAt: active?.resetAt ?? now + windowSeconds,
    };
    if (await storage.write(key, next, stored ? { tag: stored.tag } : 'if-new')) return true;
  }
  return false;
}

// ---- Sessions ----

export async function readSession(request: Request, config: AuthConfig): Promise<Session | null> {
  const token = (request.headers.get('cookie') ?? '')
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  const [role, id, expires, signature, ...rest] = token?.split('.') ?? [];
  if (!role || !id || !expires || !signature || rest.length || !/^\d+$/.test(expires)) return null;

  const key = await sessionKey(config, role);
  if (!key || Number(expires) <= Date.now() / 1000) return null;
  if (!(await verify(key, signature, `session:${role}.${id}.${expires}`))) return null;
  return { role: role as Session['role'], id };
}

export function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'private, no-store',
      ...headers,
    },
  });
}

function cookieFor(request: Request, value: string, maxAge?: number): string {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  const age = maxAge === undefined ? '' : `; Max-Age=${maxAge}`;
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax${secure}${age}`;
}

const tooMany = (seconds: number) =>
  json({ error: 'too-many-attempts' }, 429, { 'retry-after': String(seconds) });

async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const text = await request.text();
    const body = text.length <= MAX_BODY ? JSON.parse(text) : null;
    return body && typeof body === 'object' ? body : null;
  } catch {
    return null;
  }
}

// ---- Accounts ----

const accountKey = async (email: string) => `account/${await sha256(normalizeEmail(email))}`;
const phoneKey = async (phone: string) => `phone/${await sha256(phone)}`;

/** Accepts 08012345678 and +234 801 234 5678. */
function normalizePhone(text: string): string {
  const digits = text.replace(/\D/g, '');
  return digits.length === 13 && digits.startsWith('234') ? `0${digits.slice(3)}` : digits;
}

async function findAccountKey(storage: Storage, identifier: string): Promise<string> {
  if (identifier.includes('@')) return accountKey(identifier);
  const phone = await storage.read<{ account: string }>(await phoneKey(normalizePhone(identifier)));
  return phone?.value.account ?? 'account/none';
}

async function signIn(request: Request, context: AuthContext): Promise<Response> {
  const { config, ip } = context;
  const customerKey = await sessionKey(config, 'customer');
  if (!customerKey) return json({ error: 'not-configured' }, 503);

  const body = await readBody(request);
  const identifier = body?.['identifier'];
  const password = body?.['password'];
  if (typeof identifier !== 'string' || typeof password !== 'string') {
    return json({ error: 'bad-request' }, 400);
  }

  const storage = context.storage();
  const name = identifier.includes('@') ? normalizeEmail(identifier) : normalizePhone(identifier);
  const window = 15 * MINUTE;
  if (
    !(await allowAttempt(storage, `login-ip:${ip}`, 20, window)) ||
    !(await allowAttempt(storage, `login-name-ip:${ip}:${name}`, 5, window)) ||
    !(await allowAttempt(storage, `login-name:${name}`, 50, window))
  ) {
    return tooMany(window);
  }

  let session: Session | null = null;
  const adminKey = await sessionKey(config, 'admin');
  if (adminKey && name === normalizeEmail(config.email!)) {
    if (await sameText(adminKey, password, config.password!)) {
      session = { role: 'admin', id: 'admin' };
    }
  } else {
    const key = await findAccountKey(storage, identifier);
    const account = (await storage.read<Account>(key))?.value;
    // Hash even when there is no account, so timing does not reveal who is registered
    const given = await hashPassword(
      password,
      account?.password.salt,
      account?.password.iterations,
    );
    if (account && (await sameText(customerKey, given.hash, account.password.hash))) {
      session = { role: 'customer', id: key.slice('account/'.length) };
    }
  }
  if (!session) return json({ error: 'invalid-credentials' }, 401);

  const remember = body?.['remember'] === true;
  const lifetime = remember ? REMEMBERED_SECONDS : SESSION_SECONDS;
  const payload = `${session.role}.${session.id}.${Math.floor(Date.now() / 1000) + lifetime}`;
  const key = session.role === 'admin' ? adminKey! : customerKey;
  const token = `${payload}.${await sign(key, `session:${payload}`)}`;
  return json({ role: session.role }, 200, {
    'set-cookie': cookieFor(request, token, remember ? lifetime : undefined),
  });
}

async function signUp(request: Request, context: AuthContext): Promise<Response> {
  const { config, ip } = context;
  if (!(await sessionKey(config, 'customer'))) return json({ error: 'not-configured' }, 503);

  const body = await readBody(request);
  const text = (field: string) => {
    const value = body?.[field];
    return typeof value === 'string' ? value.trim().slice(0, 200) : '';
  };
  const password = body?.['password'];
  const isBusiness = body?.['role'] === 'business';
  const profile: Profile = {
    role: isBusiness ? 'business' : 'resident',
    fullName: text('fullName'),
    email: normalizeEmail(text('email')),
    phone: normalizePhone(text('phone')),
    lga: text('lga'),
    address: text('address'),
    businessName: isBusiness ? text('businessName') : '',
    businessCategory: isBusiness ? text('businessCategory') : '',
  };
  if (
    !profile.fullName ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email) ||
    !/^\d{11}$/.test(profile.phone) ||
    (isBusiness && !profile.businessName) ||
    typeof password !== 'string' ||
    password.length < 8 ||
    password.length > 200
  ) {
    return json({ error: 'bad-request' }, 400);
  }

  const storage = context.storage();
  if (!(await allowAttempt(storage, `signup-ip:${ip}`, 10, HOUR))) return tooMany(HOUR);
  if (config.email && profile.email === normalizeEmail(config.email)) {
    return json({ error: 'taken' }, 409);
  }

  const key = await accountKey(profile.email);
  const account: Account = {
    ...profile,
    createdAt: new Date().toISOString(),
    password: await hashPassword(password),
  };
  if (!(await storage.write(key, account, 'if-new'))) return json({ error: 'taken' }, 409);
  if (!(await storage.write(await phoneKey(profile.phone), { account: key }, 'if-new'))) {
    await storage.remove(key);
    return json({ error: 'taken' }, 409);
  }
  return json({ created: true }, 201);
}

async function describeSession(request: Request, context: AuthContext): Promise<Response> {
  const session = await readSession(request, context.config);
  if (session?.role !== 'customer') return json({ role: session?.role ?? null });

  const account = (await context.storage().read<Account>(`account/${session.id}`))?.value;
  if (!account) return json({ role: null });
  const { password: _password, createdAt: _createdAt, ...profile } = account;
  return json({ role: 'customer', profile });
}

/** Answers /api/auth/* requests; returns null for anything else. */
export async function handleAuthRequest(
  request: Request,
  context: AuthContext,
): Promise<Response | null> {
  try {
    switch (`${request.method} ${new URL(request.url).pathname}`) {
      case 'POST /api/auth/login':
        return await signIn(request, context);
      case 'POST /api/auth/signup':
        return await signUp(request, context);
      case 'POST /api/auth/logout':
        return json({ role: null }, 200, { 'set-cookie': cookieFor(request, '', 0) });
      case 'GET /api/auth/session':
        return await describeSession(request, context);
      default:
        return null;
    }
  } catch (error) {
    console.error('Auth request failed', error);
    return json({ error: 'unavailable' }, 503);
  }
}

/** Server-only sign-in API. Never import this from code under src/app. */
export interface AuthConfig {
  email?: string;
  password?: string;
  secret?: string;
}

const COOKIE = 'ecobin_session';
const HOUR = 60 * 60;
const SESSION_SECONDS = 12 * HOUR;
const REMEMBERED_SECONDS = 7 * 24 * HOUR;

const encoder = new TextEncoder();

/** Returns null unless every setting is present, so missing settings always deny access. */
async function signingKey(config: AuthConfig): Promise<CryptoKey | null> {
  const { email, password, secret } = config;
  if (!email || !password || !secret || secret.length < 32) return null;
  // Including the password signs everyone out when it changes
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(JSON.stringify([secret, email, password])),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
}

async function sign(key: CryptoKey, text: string): Promise<string> {
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(text)));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/** crypto.subtle.verify compares in constant time. */
async function verify(key: CryptoKey, signature: string, text: string): Promise<boolean> {
  if (!/^[0-9a-f]{64}$/.test(signature)) return false;
  const bytes = Uint8Array.from(signature.match(/../g)!, (hex) => parseInt(hex, 16));
  return crypto.subtle.verify('HMAC', key, bytes, encoder.encode(text));
}

export async function isAuthenticated(request: Request, config: AuthConfig): Promise<boolean> {
  const key = await signingKey(config);
  if (!key) return false;

  const token = (request.headers.get('cookie') ?? '')
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  const [expires, signature, ...rest] = token?.split('.') ?? [];
  if (!expires || !signature || rest.length || !/^\d+$/.test(expires)) return false;

  return Number(expires) > Date.now() / 1000 && verify(key, signature, `session:${expires}`);
}

function json(body: unknown, status = 200, cookie?: string): Response {
  const headers = new Headers({
    'content-type': 'application/json',
    'cache-control': 'private, no-store',
  });
  if (cookie) headers.set('set-cookie', cookie);
  return new Response(JSON.stringify(body), { status, headers });
}

function cookieFor(request: Request, value: string, maxAge?: number): string {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  const age = maxAge === undefined ? '' : `; Max-Age=${maxAge}`;
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax${secure}${age}`;
}

async function login(request: Request, config: AuthConfig): Promise<Response> {
  const key = await signingKey(config);
  if (!key) return json({ error: 'not-configured' }, 503);

  let body: { identifier?: unknown; password?: unknown; remember?: unknown } | null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  if (typeof body?.identifier !== 'string' || typeof body.password !== 'string') {
    return json({ error: 'bad-request' }, 400);
  }

  const emailOk = body.identifier.trim().toLowerCase() === config.email!.trim().toLowerCase();
  const passwordOk = await verify(
    key,
    await sign(key, `password:${config.password}`),
    `password:${body.password}`,
  );
  if (!emailOk || !passwordOk) return json({ error: 'invalid-credentials' }, 401);

  const remember = body.remember === true;
  const lifetime = remember ? REMEMBERED_SECONDS : SESSION_SECONDS;
  const expires = Math.floor(Date.now() / 1000) + lifetime;
  const token = `${expires}.${await sign(key, `session:${expires}`)}`;
  return json(
    { authenticated: true },
    200,
    cookieFor(request, token, remember ? lifetime : undefined),
  );
}

/** Answers /api/auth/* requests; returns null for anything else. */
export async function handleAuthRequest(
  request: Request,
  config: AuthConfig,
): Promise<Response | null> {
  switch (`${request.method} ${new URL(request.url).pathname}`) {
    case 'POST /api/auth/login':
      return login(request, config);
    case 'POST /api/auth/logout':
      return json({ authenticated: false }, 200, cookieFor(request, '', 0));
    case 'GET /api/auth/session':
      return json({ authenticated: await isAuthenticated(request, config) });
    default:
      return null;
  }
}

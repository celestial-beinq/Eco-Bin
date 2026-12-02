import { AuthConfig, AuthContext, handleAuthRequest, readSession } from './auth-api';
import type { Storage } from './storage';

const config: AuthConfig = {
  email: 'admin@example.com',
  password: 'correct horse',
  secret: 'x'.repeat(32),
};

function memoryStorage(): Storage {
  const items = new Map<string, string>();
  return {
    async read<T>(key: string) {
      const text = items.get(key);
      return text === undefined ? null : { value: JSON.parse(text) as T, tag: text };
    },
    async write(key, value, condition) {
      const current = items.get(key);
      if (condition === 'if-new' ? current !== undefined : current !== condition.tag) return false;
      items.set(key, JSON.stringify(value));
      return true;
    },
    async remove(key) {
      items.delete(key);
    },
  };
}

function setup(overrides: Partial<AuthContext> = {}) {
  const storage = memoryStorage();
  const context: AuthContext = { config, storage: () => storage, ip: '1.1.1.1', ...overrides };
  const post = (action: string, body: unknown, ip = context.ip) =>
    handleAuthRequest(
      new Request(`https://example.com/api/auth/${action}`, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
      { ...context, ip },
    ) as Promise<Response>;
  const login = (identifier: string, password: string, ip?: string) =>
    post('login', { identifier, password }, ip);
  const session = (cookie: string) =>
    handleAuthRequest(withCookie(cookie), context) as Promise<Response>;
  return { context, post, login, session };
}

// jsdom's Request drops the Cookie header, so stand in with the parts that are read
const withCookie = (cookie: string) =>
  ({
    method: 'GET',
    headers: new Headers({ cookie }),
    url: 'https://example.com/api/auth/session',
  }) as Request;
const cookieOf = (response: Response) => response.headers.get('set-cookie')!.split(';')[0];

const resident = {
  role: 'resident',
  fullName: 'Ada Test',
  email: 'Ada@Example.com',
  phone: '08012345678',
  lga: 'Ikeja',
  address: '',
  password: 'long enough',
};

describe('admin sign-in', () => {
  it('accepts only the right credentials and signs out everywhere on a password change', async () => {
    const { login } = setup();
    expect((await login('admin@example.com', 'wrong')).status).toBe(401);
    const ok = await login('Admin@example.com', 'correct horse');
    expect(ok.headers.get('set-cookie')).toMatch(/HttpOnly.*Secure/);
    const cookie = cookieOf(ok);
    expect(await readSession(withCookie(cookie), config)).toEqual({ role: 'admin', id: 'admin' });
    expect(await readSession(withCookie(cookie), { ...config, password: 'new' })).toBeNull();
  });

  it('rejects forged, altered and expired sessions', async () => {
    const { login, post } = setup();
    const [name, token] = cookieOf(await login('admin@example.com', 'correct horse')).split('=');
    const [role, id, expires, signature] = token.split('.');
    for (const bad of [
      '',
      `${role}.${id}.${expires}.${'0'.repeat(64)}`,
      `${role}.${id}.${Number(expires) + 1}.${signature}`,
      `customer.${id}.${expires}.${signature}`,
    ]) {
      expect(await readSession(withCookie(`${name}=${bad}`), config)).toBeNull();
    }

    // A customer cannot turn their session into an admin one
    await post('signup', resident);
    const customer = cookieOf(await login('ada@example.com', 'long enough'));
    const forged = customer.replace('customer.', 'admin.');
    expect(await readSession(withCookie(forged), config)).toBeNull();

    const now = Date.now();
    vi.spyOn(Date, 'now').mockReturnValue(now + 13 * 60 * 60 * 1000);
    expect(await readSession(withCookie(`${name}=${token}`), config)).toBeNull();
    vi.restoreAllMocks();
  });

  it('denies everything when settings are missing or weak', async () => {
    for (const bad of [{}, { ...config, secret: 'short' }]) {
      const { login } = setup({ config: bad });
      expect((await login('admin@example.com', 'correct horse')).status).toBe(503);
    }
    const { login } = setup({ config: { ...config, password: '' } });
    expect((await login('admin@example.com', '')).status).toBe(401);
  });
});

describe('customer accounts', () => {
  it('signs up, signs in by email or phone, and never returns the password', async () => {
    const { post, login, session } = setup();
    expect((await post('signup', resident)).status).toBe(201);
    expect((await login('ada@example.com', 'wrong')).status).toBe(401);
    expect((await login('+234 801 234 5678', 'long enough')).status).toBe(200);

    const signedIn = await login('ada@example.com', 'long enough');
    const body = await (await session(cookieOf(signedIn))).json();
    expect(body.role).toBe('customer');
    expect(body.profile.fullName).toBe('Ada Test');
    expect(JSON.stringify(body)).not.toMatch(/password|salt|hash/);
  });

  it('rejects duplicates, the admin email and invalid details', async () => {
    const { post, login } = setup();
    await post('signup', resident);
    const other = { ...resident, email: 'b@example.com', phone: '08000000000' };
    expect((await post('signup', { ...other, email: resident.email })).status).toBe(409);
    expect((await post('signup', { ...other, phone: resident.phone })).status).toBe(409);
    expect((await post('signup', { ...other, email: 'ADMIN@example.com' })).status).toBe(409);
    expect((await post('signup', { ...other, password: 'short' })).status).toBe(400);
    expect((await post('signup', { ...other, phone: '123' })).status).toBe(400);
    expect((await post('signup', { ...other, role: 'business' })).status).toBe(400);
    expect((await login('b@example.com', 'long enough')).status).toBe(401);
  });
});

describe('rate limits', () => {
  it('blocks repeated guesses, even with the right password, until the window passes', async () => {
    const { login } = setup();
    for (let i = 0; i < 5; i++) {
      expect((await login('admin@example.com', `guess ${i}`)).status).toBe(401);
    }
    expect((await login('admin@example.com', 'correct horse')).status).toBe(429);
    // Someone else's failures do not lock the admin out from their own connection
    expect((await login('admin@example.com', 'correct horse', '2.2.2.2')).status).toBe(200);

    const now = Date.now();
    vi.spyOn(Date, 'now').mockReturnValue(now + 16 * 60 * 1000);
    expect((await login('admin@example.com', 'correct horse')).status).toBe(200);
    vi.restoreAllMocks();
  });

  it('limits one connection trying many accounts', async () => {
    const { login } = setup();
    const statuses: number[] = [];
    for (let i = 0; i < 21; i++) statuses.push((await login(`u${i}@example.com`, 'x')).status);
    expect(statuses[19]).toBe(401);
    expect(statuses[20]).toBe(429);
  });

  it('answers 503 when storage fails, rather than skipping the limit', async () => {
    const broken = () => {
      throw new Error('offline');
    };
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { login } = setup({ storage: broken });
    expect((await login('admin@example.com', 'correct horse')).status).toBe(503);
    error.mockRestore();
  });
});

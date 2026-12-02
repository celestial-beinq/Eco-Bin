import { AuthConfig, handleAuthRequest, isAuthenticated } from './auth-api';

const config: AuthConfig = {
  email: 'admin@example.com',
  password: 'correct horse',
  secret: 'x'.repeat(32),
};
const login = (body: unknown, cfg = config) =>
  handleAuthRequest(
    new Request('https://example.com/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
    cfg,
  ) as Promise<Response>;
// jsdom's Request drops the Cookie header, so stand in with the one part that is read
const withCookie = (cookie: string) =>
  ({ headers: new Headers({ cookie }), url: 'https://example.com/admin' }) as Request;

describe('auth API', () => {
  it('signs in with the right credentials only, and the cookie opens a session', async () => {
    const ok = await login({ identifier: 'Admin@example.com', password: 'correct horse' });
    expect(ok.status).toBe(200);
    expect((await login({ identifier: 'admin@example.com', password: 'wrong' })).status).toBe(401);
    expect((await login({ identifier: 'a@b.c', password: 'correct horse' })).status).toBe(401);
    expect((await login(null)).status).toBe(400);

    const cookie = ok.headers.get('set-cookie')!;
    expect(cookie).toContain('HttpOnly');
    expect(cookie).toContain('Secure');
    const pair = cookie.split(';')[0];
    expect(await isAuthenticated(withCookie(pair), config)).toBe(true);
    expect(await isAuthenticated(withCookie(pair), { ...config, password: 'new' })).toBe(false);
  });

  it('rejects forged, altered and missing sessions', async () => {
    const ok = await login({ identifier: 'admin@example.com', password: 'correct horse' });
    const [expires, signature] = ok.headers.get('set-cookie')!.split(/[=;]/)[1].split('.');
    for (const token of [
      '',
      `${expires}.${'0'.repeat(64)}`,
      `${Number(expires) + 1}.${signature}`,
      `${expires}.${signature}.x`,
    ]) {
      expect(await isAuthenticated(withCookie(`ecobin_session=${token}`), config)).toBe(false);
    }
  });

  it('denies an expired session', async () => {
    const ok = await login({ identifier: 'admin@example.com', password: 'correct horse' });
    const pair = ok.headers.get('set-cookie')!.split(';')[0];
    const now = Date.now();
    vi.spyOn(Date, 'now').mockReturnValue(now + 13 * 60 * 60 * 1000);
    expect(await isAuthenticated(withCookie(pair), config)).toBe(false);
    vi.restoreAllMocks();
  });

  it('denies everything when settings are missing or weak', async () => {
    for (const bad of [{}, { ...config, secret: 'short' }, { ...config, password: '' }]) {
      const body = { identifier: 'admin@example.com', password: 'correct horse' };
      expect((await login(body, bad)).status).toBe(503);
    }
  });
});

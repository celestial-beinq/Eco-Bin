import { isPlatformServer } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, REQUEST_CONTEXT } from '@angular/core';
import { CanActivateFn, RedirectCommand, ResolveFn, Router } from '@angular/router';
import type { DashboardData } from '../../server/dashboard-data';

export type Role = 'admin' | 'customer' | null;
export type AuthError = 'invalid' | 'taken' | 'limited' | 'unavailable';

export interface Profile {
  role: 'resident' | 'business';
  fullName: string;
  email: string;
  phone: string;
  lga: string;
  address: string;
  businessName: string;
  businessCategory: string;
}

interface ServerContext {
  role?: Role;
  dashboard?: DashboardData | null;
}

const errorByStatus: Record<number, AuthError> = {
  400: 'invalid',
  401: 'invalid',
  409: 'taken',
  429: 'limited',
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly onServer = isPlatformServer(inject(PLATFORM_ID));
  private readonly serverContext = inject(REQUEST_CONTEXT, {
    optional: true,
  }) as ServerContext | null;

  async role(): Promise<Role> {
    if (this.onServer) return this.serverContext?.role ?? null;
    return (await this.session())?.role ?? null;
  }

  async profile(): Promise<Profile | null> {
    return (await this.session())?.profile ?? null;
  }

  async dashboard(): Promise<DashboardData | null> {
    if (this.onServer) return this.serverContext?.dashboard ?? null;
    return this.get<DashboardData>('/api/admin/dashboard');
  }

  async signIn(
    identifier: string,
    password: string,
    remember: boolean,
  ): Promise<{ role: Role } | AuthError> {
    const response = await this.post('login', { identifier, password, remember });
    return response.ok ? response.json() : (errorByStatus[response.status] ?? 'unavailable');
  }

  async signUp(profile: Profile & { password: string }): Promise<'ok' | AuthError> {
    const response = await this.post('signup', profile);
    return response.ok ? 'ok' : (errorByStatus[response.status] ?? 'unavailable');
  }

  /** Returns false when the server could not be reached, so the session is still active. */
  async signOut(): Promise<boolean> {
    return (await this.post('logout', {})).ok;
  }

  private session(): Promise<{ role: Role; profile?: Profile } | null> {
    return this.get('/api/auth/session');
  }

  private async get<T>(url: string): Promise<T | null> {
    try {
      const response = await fetch(url, { cache: 'no-store' });
      return response.ok ? await response.json() : null;
    } catch {
      return null;
    }
  }

  private async post(action: string, body: unknown): Promise<Response> {
    try {
      return await fetch(`/api/auth/${action}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
    } catch {
      return new Response(null, { status: 503 });
    }
  }
}

/** Allows one role in; sends everyone else to the page they can use. */
function roleGuard(allowed: 'admin' | 'customer'): CanActivateFn {
  return async () => {
    const router = inject(Router);
    const role = await inject(AuthService).role();
    if (role === allowed) return true;
    return router.parseUrl(role === null ? '/sign-in' : role === 'admin' ? '/admin' : '/account');
  };
}

export const adminGuard = roleGuard('admin');
export const customerGuard = roleGuard('customer');

export const dashboardResolver: ResolveFn<DashboardData> = async () => {
  const router = inject(Router);
  const data = await inject(AuthService).dashboard();
  return data ?? new RedirectCommand(router.parseUrl('/sign-in?unavailable=1'));
};

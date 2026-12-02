import { isPlatformServer } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, REQUEST_CONTEXT } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export type SignInResult = 'ok' | 'invalid' | 'unavailable';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly onServer = isPlatformServer(inject(PLATFORM_ID));
  private readonly serverContext = inject(REQUEST_CONTEXT, { optional: true }) as {
    authenticated?: boolean;
  } | null;

  async isAuthenticated(): Promise<boolean> {
    if (this.onServer) return this.serverContext?.authenticated === true;
    try {
      const response = await fetch('/api/auth/session', { cache: 'no-store' });
      return response.ok && (await response.json()).authenticated === true;
    } catch {
      return false;
    }
  }

  async signIn(identifier: string, password: string, remember: boolean): Promise<SignInResult> {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ identifier, password, remember }),
      });
      if (response.ok) return 'ok';
      return response.status === 401 ? 'invalid' : 'unavailable';
    } catch {
      return 'unavailable';
    }
  }

  /** Returns false when the server could not be reached, so the session is still active. */
  async signOut(): Promise<boolean> {
    try {
      return (await fetch('/api/auth/logout', { method: 'POST' })).ok;
    } catch {
      return false;
    }
  }
}

/** Sends signed-out visitors to the sign-in page, in the browser and on the server. */
export const adminGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return (await auth.isAuthenticated()) || router.parseUrl('/sign-in');
};

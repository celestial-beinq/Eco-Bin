import { env } from 'node:process';
import { AngularAppEngine, createRequestHandler } from '@angular/ssr';
import {
  getAllowedHosts,
  getContext,
  getTrustProxyHeaders,
} from '@netlify/angular-runtime/app-engine.js';
import { AuthConfig, handleAuthRequest, json, readSession } from './server/auth-api';
import { dashboardData } from './server/dashboard-data';
import { blobStorage, fileStorage } from './server/storage';

const angularAppEngine = new AngularAppEngine({
  allowedHosts: getAllowedHosts(),
  trustProxyHeaders: getTrustProxyHeaders(),
});

// Netlify's runtime looks for this exact export name
export async function netlifyAppEngineHandler(request: Request): Promise<Response> {
  const netlify = getContext();
  const config: AuthConfig = {
    email: env['ADMIN_EMAIL'],
    password: env['ADMIN_PASSWORD'],
    secret: env['SESSION_SECRET'],
  };

  const { pathname } = new URL(request.url);
  if (pathname.startsWith('/api/auth/')) {
    const response = await handleAuthRequest(request, {
      config,
      storage: () => ('Netlify' in globalThis ? blobStorage() : fileStorage()),
      ip: netlify?.ip ?? 'local',
    });
    if (response) return response;
  }

  const session = await readSession(request, config);
  const isAdmin = session?.role === 'admin';
  if (pathname === '/api/admin/dashboard' && request.method === 'GET') {
    return isAdmin ? json(dashboardData) : json({ error: 'unauthorized' }, 401);
  }
  if (pathname.startsWith('/api/')) return json({ error: 'not-found' }, 404);

  // Route guards and the dashboard resolver read this while rendering on the server
  const result = await angularAppEngine.handle(request, {
    netlify,
    role: session?.role ?? null,
    dashboard: isAdmin ? dashboardData : null,
  });
  return result || new Response('Not found', { status: 404 });
}

/** The request handler used by the Angular CLI (dev-server and during build). */
export const reqHandler = createRequestHandler(netlifyAppEngineHandler);

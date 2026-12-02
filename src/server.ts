import { env } from 'node:process';
import { AngularAppEngine, createRequestHandler } from '@angular/ssr';
import {
  getAllowedHosts,
  getContext,
  getTrustProxyHeaders,
} from '@netlify/angular-runtime/app-engine.js';
import { AuthConfig, handleAuthRequest, isAuthenticated } from './auth-api';

const angularAppEngine = new AngularAppEngine({
  allowedHosts: getAllowedHosts(),
  trustProxyHeaders: getTrustProxyHeaders(),
});

// Netlify's runtime looks for this exact export name
export async function netlifyAppEngineHandler(request: Request): Promise<Response> {
  const config: AuthConfig = {
    email: env['ADMIN_EMAIL'],
    password: env['ADMIN_PASSWORD'],
    secret: env['SESSION_SECRET'],
  };

  const authResponse = await handleAuthRequest(request, config);
  if (authResponse) return authResponse;

  // The admin route guard reads `authenticated` while rendering on the server
  const result = await angularAppEngine.handle(request, {
    netlify: getContext(),
    authenticated: await isAuthenticated(request, config),
  });
  return result || new Response('Not found', { status: 404 });
}

/** The request handler used by the Angular CLI (dev-server and during build). */
export const reqHandler = createRequestHandler(netlifyAppEngineHandler);

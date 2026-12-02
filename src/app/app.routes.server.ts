import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    // Rendered per request so the guard runs; prerendering would publish it as a public file
    path: 'admin',
    renderMode: RenderMode.Server,
    headers: { 'Cache-Control': 'private, no-store' }
  },
  {
    path: 'account',
    renderMode: RenderMode.Server,
    headers: { 'Cache-Control': 'private, no-store' }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];

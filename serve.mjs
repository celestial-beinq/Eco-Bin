// Runs the production build locally: npm run build, then npm run serve:ssr:Eco-Bin
import '@angular/compiler'; // @angular/ssr/node is not precompiled outside the app bundle
import { createWebRequestFromNodeRequest, writeResponseToNodeResponse } from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import { netlifyAppEngineHandler } from './dist/Eco-Bin/server/server.mjs';

const app = express();
app.use(
  express.static(join(import.meta.dirname, 'dist/Eco-Bin/browser'), {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);
app.use((req, res, next) => {
  netlifyAppEngineHandler(createWebRequestFromNodeRequest(req))
    .then((response) => writeResponseToNodeResponse(response, res))
    .catch(next);
});

const port = process.env.PORT || 4000;
app.listen(port, (error) => {
  if (error) throw error;
  console.log(`Server listening on http://localhost:${port}`);
});

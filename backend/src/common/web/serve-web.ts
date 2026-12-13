import { join, resolve } from 'node:path';

import type { NestExpressApplication } from '@nestjs/platform-express';

import type { NextFunction, Request, Response } from 'express';

const SERVER_PATHS = /^\/(api|files|docs)(\/|$)/;
const HASHED_ASSETS_PATH = '/assets/';

export function serveWeb(app: NestExpressApplication, distDir: string): void {
  const root = resolve(distDir);
  const indexFile = join(root, 'index.html');

  app.useStaticAssets(root, {
    index: false,
    setHeaders: (res, path) => {
      const hashed = path.replaceAll('\\', '/').includes(HASHED_ASSETS_PATH);
      res.setHeader('Cache-Control', hashed ? 'public, max-age=31536000, immutable' : 'no-cache');
    },
  });

  app.use((req: Request, res: Response, next: NextFunction) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || SERVER_PATHS.test(req.path)) {
      next();
      return;
    }
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(indexFile);
  });
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ASSET_EXTENSION_RE =
  /\.(?:js|mjs|cjs|css|map|png|jpg|jpeg|gif|webp|avif|svg|ico|woff|woff2|ttf|otf|eot|json|txt|xml)$/i;

function isAssetRequest(reqPath: string): boolean {
  return ASSET_EXTENSION_RE.test(reqPath);
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response, next) => {
      if (isAssetRequest(req.path)) {
        res.status(404).type('text/plain').send('404 Not Found');
        return;
      }

      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        const template = fs.readFileSync(templatePath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        const isHome = req.path === '/';
        const statusCode = isHome ? 200 : 404;

        res.status(statusCode).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (error) {
        if (error instanceof Error) {
          vite.ssrFixStacktrace(error);
        }
        next(error);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    const notFoundHtmlPath = path.join(distDir, '404.html');

    app.use(
      express.static(distDir, {
        index: false,
        fallthrough: true,
      }),
    );

    app.get('/', (_req: Request, res: Response) => {
      if (!fs.existsSync(indexHtmlPath)) {
        res.status(500).type('text/plain').send('Production build missing. Run npm run build.');
        return;
      }
      res.status(200).sendFile(indexHtmlPath);
    });

    app.get('*', (req: Request, res: Response) => {
      if (isAssetRequest(req.path)) {
        res.status(404).type('text/plain').send('404 Not Found');
        return;
      }

      const fallbackFile = fs.existsSync(notFoundHtmlPath) ? notFoundHtmlPath : indexHtmlPath;
      if (!fs.existsSync(fallbackFile)) {
        res.status(404).type('text/plain').send('404 Not Found');
        return;
      }

      res.status(404).sendFile(fallbackFile);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Station 04-A receiver listening on http://0.0.0.0:${PORT} (${IS_PROD ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Station 04-A server:', err);
  process.exit(1);
});

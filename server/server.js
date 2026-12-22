// Express server: serves the quote API and (in production) the built site from /dist.
// Dev: `npm run dev:api` (port 3001) alongside `npm run dev` (Vite proxies /api).
// Prod: `npm run build && npm start`.
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleQuote } from './quote.js';

try {
  process.loadEnvFile?.(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env'));
} catch {
  /* no .env file */
}

const app = express();
const PORT = Number(process.env.PORT || 3001);
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '16kb' }));

app.post('/api/quote', async (req, res) => {
  const { status, body } = await handleQuote(req.body, req.ip);
  res.status(status).json(body);
});
app.all('/api/*', (_req, res) => res.status(404).json({ error: 'Not found' }));

if (fs.existsSync(dist)) {
  // Photos and videos keep the same file name when they change, so they are not cached as immutable.
  app.use('/assets/images', express.static(path.join(dist, 'assets/images'), { maxAge: '7d' }));
  app.use('/assets/videos', express.static(path.join(dist, 'assets/videos'), { maxAge: '7d' }));
  app.get('/how-it-works', (_req, res) => res.redirect(301, '/process'));
  app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
  app.use(express.static(dist, { maxAge: '1h' }));
  // SPA fallback for page routes only; missing files (paths with an extension) get a real 404.
  app.get('*', (req, res) => {
    if (path.extname(req.path)) return res.status(404).end();
    res.sendFile(path.join(dist, 'index.html'));
  });
}

// JSON body parse errors etc.
app.use((err, _req, res, _next) => {
  console.error('[server]', err.message);
  res.status(err.status || 500).json({ error: 'Bad request' });
});

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));

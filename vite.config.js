import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Public site URL used for canonical/OG URLs and sitemap.xml.
// Set SITE_URL in the environment (Vercel sets VERCEL_PROJECT_PRODUCTION_URL automatically).
const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  ''
).replace(/\/$/, '');

const ROUTES = ['/', '/christmas-lighting', '/permanent-lighting', '/commercial-lighting', '/landscape-lighting', '/gallery', '/reviews', '/process', '/faq', '/contact'];

function seoFiles() {
  return {
    name: 'seo-files',
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /'];
      if (SITE_URL) {
        robots.push('', `Sitemap: ${SITE_URL}/sitemap.xml`);
        const today = new Date().toISOString().slice(0, 10);
        const urls = ROUTES.map(
          (r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`,
        ).join('\n');
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' });
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles()],
  define: { __SITE_URL__: JSON.stringify(SITE_URL) },
  server: {
    proxy: { '/api': 'http://localhost:3001' },
  },
  build: { cssMinify: true },
});

# GlowOKC Illuminations

The GlowOKC Illuminations website: React + Vite, with an email quote form.

| Route | Page |
|---|---|
| `/` | Home, with the short quote form |
| `/christmas-lighting` | Christmas Lighting |
| `/permanent-lighting` | Permanent Lighting |
| `/commercial-lighting` | Commercial Lighting |
| `/landscape-lighting` | Landscape & Outdoor Living |
| `/gallery` | 67 photos, filtered by type |
| `/reviews` | Reviews |
| `/process` | The full 01-05 steps (`/how-it-works` redirects here) |
| `/faq` | General, Christmas and Permanent questions |
| `/contact` | The full quote form. `?service=christmas`, `permanent`, `commercial` or `landscape` pre-selects the service |

Unknown URLs redirect to `/`. Open questions for the client are in [CLIENT_TODO.md](CLIENT_TODO.md).

### Photos and videos

Every photo is listed once in `src/data/media.js` with its category, caption and `isExample` flag. The originals are in the client's Google Drive folder.

- **Christmas** (`public/assets/images/christmas`): the client's drone photos. All are seasonal installs, so never use them as permanent lighting. Made with `node scripts/optimize-christmas.mjs <folder>`.
- **Permanent, commercial, landscape**: manufacturer photos with the logo cropped out, saved as `-clean.webp` and captioned "Example installation". Made with `node scripts/crop-logos/crop.mjs <folder>`. Never add the originals.
- **Videos** (`public/assets/videos`): two brand videos (1080p, captions on Warm & Cozy) and the 10-second loop behind the Christmas hero.

## Stack

- React 19, React Router 7, Vite 6, plain JavaScript
- Styles: `src/styles/site.css` is the original site's compiled stylesheet (plain CSS), so the components use the same class names. `src/styles/app.css` holds the additions (keyframes, reduced motion).
- Animations: CSS transitions driven by IntersectionObserver (`src/components/Reveal.jsx`). There are no animation libraries.
- Fonts are self-hosted through `@fontsource` (Inter, Montserrat, Mr Dafoe).
- SEO: per-page `<title>`/meta/OG/Twitter tags through React 19's built-in metadata hoisting (`src/components/Seo.jsx`), plus LocalBusiness, FAQPage and BreadcrumbList JSON-LD. `robots.txt` and `sitemap.xml` are generated at build time.
- Backend: `server/quote.js` (validation, sanitizing, honeypot, timing check, rate limit, SMTP via nodemailer). It is used by both `server/server.js` (Express) and `api/quote.js` (Vercel function).

## Project layout

```
src/
  components/   Header, Footer, Button, Accordion, Collapse, Lightbox, QuoteForm, Reveal, SectionHeading, Seo, Icons, ...
  sections/
    home/       home page sections, plus the gallery grid and the Contact page body
    shared/     StepsBlock, InnerPage (heroes, cards, photo tiles, FAQ, cross-sell, CTA band)
  pages/        Home, one file per service page, ExtraPages (gallery, reviews, process, FAQ, contact)
  data/         site.js (shared copy, FAQ, SEO), services.js (service pages), media.js (photos and videos)
  hooks/        useInView, useMediaQuery
scripts/        image crop and compression scripts
server/         Express server + shared quote handler
api/            Vercel serverless function
public/assets/  photos and videos
```

## Setup

```bash
npm install
cp .env.example .env     # then fill in SMTP values
```

### Environment variables

| Variable | Purpose |
|---|---|
| `SITE_URL` | Public URL used for canonical/OG URLs and the sitemap (Vercel falls back to `VERCEL_PROJECT_PRODUCTION_URL`) |
| `SMTP_HOST`, `SMTP_PORT` | SMTP server (port 465 uses TLS, anything else uses STARTTLS) |
| `SMTP_USER`, `SMTP_PASS` | SMTP login (for Gmail, use an App Password) |
| `MAIL_FROM` | Sender address (defaults to `SMTP_USER`) |
| `MAIL_TO` | Where quote requests go |
| `PORT` | Express port (default 3001) |

Credentials are read only on the server. Until SMTP is configured, the API answers `503` and the form shows its error message ("That didn't go through...") with the phone number. It never pretends that a request was sent.

## Development

```bash
npm run dev:api   # Express API on :3001 (terminal 1)
npm run dev       # Vite on :5173, proxies /api to :3001 (terminal 2)
```

## Production

```bash
npm run build     # outputs dist/ (+ robots.txt, sitemap.xml when SITE_URL is set)
npm start         # Express serves dist/ and /api/quote on $PORT
```

## Deploying to Vercel

1. Push the repo to GitHub and import it in Vercel. The framework (Vite) is detected, and `vercel.json` sets the build, the SPA rewrites and the cache headers.
2. In Project → Settings → Environment Variables, add `SITE_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` and `MAIL_TO`.
3. Deploy. `api/quote.js` becomes the `/api/quote` serverless function.

Note: the rate limit is in memory, per server instance. On serverless it is best-effort only.

## Editing content

Copy is in `src/data/site.js` and `src/data/services.js`. To add reviews, push `{ name, rating, text, platform: 'google' | 'facebook', date }` objects into `reviews`; the home page section then appears by itself.

`src/styles/site.css` is a precompiled stylesheet, not a Tailwind build. A utility class that is not already in it must be added to `src/styles/app.css`.

The service names in `src/data/site.js` and `server/quote.js` must match.

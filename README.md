# Glow OKC Illuminations: React rebuild

A React + Vite rebuild of https://glowokcilluminations.base44.app: all 3 pages, with content, layout, animations and the quote form.

| Route | Page |
|---|---|
| `/` | Home |
| `/christmas-lighting` | Christmas Lighting |
| `/permanent-lighting` | Permanent Lighting |
| `/commercial-lighting` | Commercial Lighting |
| `/landscape-lighting` | Landscape Lighting |
| `/gallery` | Full gallery: 72 photos (filters: All, Christmas, Permanent, Commercial, Landscape) + 11 videos |
| `/reviews` | Reviews |
| `/how-it-works` | Process + service area |
| `/faq` | All FAQs (general, Christmas, permanent) |
| `/contact` | Free quote form + contact details |

The first three pages copy the original site. The last five were added on request and are built from the site's existing copy and components. Header and footer navigation link to these pages. Unknown URLs redirect to `/`.

### Client photos and videos

The photos and videos come from the client's Google Drive folder and are listed in `src/data/media.js`:
- Photos are in `public/images/gallery/` as `<name>-800.webp` (thumbnail) and `<name>-1600.webp` (full size, used in the lightbox).
- Videos are in `public/videos/`, re-encoded to 720p H.264 (1–3 MB each, from 50–600 MB 4K originals). Each has a `.jpg` poster, and "Warm and Cozy" has English captions (`.vtt`). A video plays muted when 60% of it is visible, and there is a mute toggle.
- Every drone (DJI) photo is a Glow OKC holiday install, so all of them are filed under **Christmas**.
- Photos from the "Other types of lighting" folder are manufacturer example photos, not Glow OKC installs. They are marked `example: true` in `media.js` and show an "Example project" label on the site. The client asked for no OMNI branding, so the watermark was cropped out of each one (re-exported from the original PNGs).
- Product facts on the service pages (specs, warranty, app features) come from the client's 2026 catalog, comparison chart and residential door hanger in the same folder.
- The home page shows the first 9 photos of the selected filter, plus a "View full gallery" button. Inspection notes and assets are in [`reference/`](reference/README.md).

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
    home/       Hero, Marquee, Services, Permanent, Gallery, Reviews, Process/ServiceArea/Faq, Contact
    shared/     StepsBlock, InnerPage (PageHero, PageSection, CardsBlock, GalleryGrid, FaqSplit, ContactSection, CrossLink)
  pages/        Home, ServicePage (shared layout for the 4 service pages), ExtraPages
  data/site.js  all text, links, images, FAQs, SEO
  hooks/        useInView
server/         Express server + shared quote handler
api/            Vercel serverless function
public/images/  optimized images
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

All copy lives in `src/data/site.js`. To add reviews, push `{ name, rating, text, platform: 'google' | 'facebook', date }` objects into `reviews`; the carousel replaces the empty state automatically. To add videos, push `{ title, facebookUrl }` objects into `videos`.

## QA summary

- 3/3 pages built. At 1440px and 390px, the full-page height of each page matches the original exactly (to the pixel).
- Functional checks pass: dropdown, mobile menu, accordions, gallery filters, lightbox (keyboard), form validation, error state, direct URLs, hash links, back/forward navigation, 404 redirect.
- There are no runtime console errors. The only failed request is the expected `503` from `/api/quote`, because SMTP is not configured.
- The production build succeeds.

## Limitations

- The original form posts to a private Base44 function, so its exact delivery target is unknown. Email over SMTP replaces it.
- The original has no reviews and no videos yet. The rebuild shows the same empty state and placeholders.
- Base44 platform extras (analytics, the "Made with Base44" badge) were left out.
- The gallery filter's gold pill slides between the tabs with CSS. The original used a Framer Motion shared-layout animation, so the motion is very close but not identical.

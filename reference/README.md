# Reference: glowokcilluminations.base44.app

Inspected with Playwright on 2026-12-17. This folder is the source of truth for the React rebuild.

## Page inventory (complete)

Found by crawling every internal link from the homepage (header, dropdown, footer, CTAs, cards):

| Route | Title |
|---|---|
| `/` | Custom Christmas & Permanent Exterior Lighting in Oklahoma City \| Glow OKC Illuminations |
| `/christmas-lighting` | Christmas Lighting in Oklahoma City \| Glow OKC Illuminations |
| `/permanent-lighting` | Permanent Exterior Lighting in Oklahoma City \| Glow OKC Illuminations |

All other links are in-page anchors (`#services`, `#gallery`, `#reviews`, `#process`, `#faq`, `#contact`), `tel:`, `mailto:` or Facebook.

## Section order

- **Home:** Header · Hero (roofline SVG, twinkle dots) · Marquee · Services (2 cards) · Permanent lighting (sticky intro, 5 info cards + colors card, mini FAQ) · Gallery (All/Christmas/Permanent filters, masonry, lightbox, 3 "Watch on Facebook" placeholders) · Reviews (empty state) · How it works (3 steps) · Service area (8 cities) · FAQ (6) · Free quote form · Footer · Mobile call button
- **Christmas lighting:** Hero · What we do (2 cards) · Warm white or colorful (2 cards) · How it works · Gallery (4 Christmas photos) · FAQ (4) · Quote form · Cross-link to permanent · Footer
- **Permanent lighting:** Hero · 5 info blocks (colors block wide) · Gallery (2 permanent photos) · FAQ (4) · Quote form · Cross-link to Christmas · Footer

## Contents

- `raw/` – rendered HTML and 1440px full-page screenshots of each page, `pages.json` (text, links, images, meta per page)
- `bundle/` – the site's compiled CSS and JS chunks (`pretty-*.js` are formatted copies). Component structure, Tailwind class names, animation timings and all copy were taken from these files.
- `assets/images/` – original images as downloaded (optimized copies are in `/public/images`)
- `content/extracted-content.json` – verbatim text per page
- `metadata/seo.json` – titles and meta tags per page (the original has no canonical tags; JSON-LD `LocalBusiness` on the home page)
- `compare/` – reference vs. rebuild screenshots at 1440px and 390px

## Design tokens

- Fonts: Montserrat 600/700/800 (headings), Inter 400/500/600 (body), Mr Dafoe (script)
- Colors: night `#08080A`, surface `#0D0D12` / `#121216`, gold `#F7B63A`, neon blue `#2147FF`, purple `#A31FE0`, red `#FF2B2B`, yellow `#FFD21F`
- Container 1240px, cards radius 24px

## Interactions (see `bundle/` for exact values)

- Header: fixed; turns blurred/dark after 40px scroll; slides in on load (0.4s, 0.4s delay); active section underline via IntersectionObserver; Services dropdown on hover/click
- Mobile (<1024px): full-screen menu with expandable Services; floating "Call" pill (<640px) that hides while the contact section is visible
- Scroll reveals: headings rise word by word (0.06s stagger); cards fade/slide in (once, -80px margin)
- Hero: roofline draws (pathLength), "GLOW." flicker, twinkling drifting dots
- Marquee: 40s loop, pauses on hover
- Permanent section: parallax glow blob; info cards always open on ≥768px and tap-to-expand on phones
- Gallery: filter pill, hover "VIEW" overlay, lightbox (keyboard ←/→/Esc, swipe)
- Process: gradient line draws (1.2s), outlined numbers fill with gold
- Accordions: 0.3s height/opacity, plus icon rotates 45°
- Quote form: floating labels, client validation, honeypot `website` field, 600-character counter, loading spinner, success checkmark animation

## Limitations

- The quote form posts to a private Base44 server function; its delivery target can't be seen. The rebuild sends email over SMTP (configure `.env`).
- The reference has no reviews and no videos yet (empty state and placeholders). The rebuild shows the same and supports adding them in `src/data/site.js`.
- Base44 platform scripts (analytics, "Made with Base44" badge) are not part of the site's content and were not reproduced.

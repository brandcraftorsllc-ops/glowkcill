import { seo, PHONE_HREF, EMAIL, FACEBOOK, SERVICE_AREA } from '../data/site';

/* global __SITE_URL__ */
const SITE_URL = __SITE_URL__;
const abs = (p) => (SITE_URL ? `${SITE_URL}${p}` : p);

/**
 * Per-page metadata. React 19 hoists <title>/<meta>/<link> rendered anywhere into <head>.
 * Structured data only uses facts published on the reference site.
 */
export default function Seo({ path, faq }) {
  const page = seo[path];
  const url = abs(path);
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Glow OKC Illuminations',
    telephone: PHONE_HREF.replace('tel:', ''),
    email: EMAIL,
    areaServed: SERVICE_AREA,
    sameAs: [FACEBOOK],
    ...(SITE_URL ? { url: SITE_URL, image: abs('/images/logo.png') } : {}),
  };
  const graph = [business];
  if (faq?.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  if (page.crumb) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
        { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
      ],
    });
  }

  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content="index, follow" />
      {SITE_URL ? <link rel="canonical" href={url} /> : null}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Glow OKC Illuminations" />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={abs(page.image)} />
      {SITE_URL ? <meta property="og:url" content={url} /> : null}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={abs(page.image)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
    </>
  );
}

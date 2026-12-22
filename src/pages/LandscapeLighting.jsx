import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Seo from '../components/Seo';
import { CrossSell, CtaBand, FaqSplit, Figure, FullHero, PageSection } from '../sections/shared/InnerPage';
import { photo, src } from '../data/media';
import { landscapePage as page } from '../data/services';

/** Portrait photo on phones, a landscape cut of the same photo from 768px. */
function HeroPhoto() {
  const p = photo('landscape/1-clean');
  return (
    <picture className="contents">
      <source media="(min-width: 768px)" srcSet="/assets/images/landscape/1-wide-clean.webp" />
      <img src={src(p)} alt={p.caption} width={p.w} height={p.h} fetchPriority="high" className="h-full w-full object-cover" />
    </picture>
  );
}

/** One photo fills the frame; two sit side by side; three put a tall photo next to two stacked ones. */
function ZonePhotos({ photos }) {
  if (photos.length === 1) return <Figure item={photos[0]} className="aspect-[4/3]" />;
  if (photos.length === 2) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {photos.map((p) => (
          <Figure key={p} item={p} className="aspect-square" sizes="(min-width: 1024px) 30vw, 50vw" />
        ))}
      </div>
    );
  }
  const [tall, ...rest] = photos;
  return (
    <div className="grid grid-cols-2 items-start gap-3">
      <Figure item={tall} className="ratio-3-4" sizes="(min-width: 1024px) 30vw, 50vw" />
      <div className="grid gap-3">
        {rest.map((p) => (
          <Figure key={p} item={p} className="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 50vw" />
        ))}
      </div>
    </div>
  );
}

export default function LandscapeLighting() {
  return (
    <>
      <Seo path="/landscape-lighting" faq={page.faq.items} />
      <FullHero {...page.hero} note media={<HeroPhoto />}>
        <Button to="/contact?service=landscape" size="lg">
          Get a Free Quote
        </Button>
        <Button href="#zones" variant="ghost" size="lg">
          See what we light
        </Button>
      </FullHero>

      <PageSection id="zones">
        <div className="space-y-14 lg:space-y-24">
          {page.zones.map((z, i) => (
            <div key={z.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                <ZonePhotos photos={z.photos} />
              </div>
              <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
                <SectionHeading title={z.title} lead={z.text} />
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection id="patio" tone="alt">
        <div className="mx-auto max-w-[980px]">
          <SectionHeading title={page.patio.title} lead={page.patio.text} />
          <div className="mt-8">
            <Figure item={page.patio.photo} className="aspect-video" />
          </div>
        </div>
      </PageSection>

      <PageSection id="app">
        <SectionHeading align="center" title={page.app.title} lead={page.app.text} />
      </PageSection>

      <PageSection id="faq" tone="alt">
        <FaqSplit {...page.faq} />
      </PageSection>
      <div className="pt-14 md:pt-20">
        <CrossSell {...page.crossSell} />
      </div>
      <CtaBand {...page.cta} service="landscape" />
    </>
  );
}

import Button from '../components/Button';
import Photo, { ExampleNote } from '../components/Photo';
import SectionHeading from '../components/SectionHeading';
import Seo from '../components/Seo';
import { CardsBlock, CtaBand, FaqSplit, Figure, FullHero, PageSection, PhotoTiles } from '../sections/shared/InnerPage';
import { commercialPage as page } from '../data/services';

export default function CommercialLighting() {
  return (
    <>
      <Seo path="/commercial-lighting" faq={page.faq.items} />
      <FullHero {...page.hero} note media={<Photo item="commercial/design-256-clean" eager sizes="100vw" className="h-full w-full object-cover" />}>
        <Button to="/contact?service=commercial" size="lg">
          {page.cta.button}
        </Button>
      </FullHero>

      <PageSection id="colors" tone="alt">
        <SectionHeading title={page.strip.title} />
        <div className="mt-8">
          <PhotoTiles photos={page.strip.photos} grid="grid gap-3 grid-cols-2 lg:grid-cols-4" tile="aspect-square" sizes="(min-width: 1024px) 25vw, 50vw" />
        </div>
        <p className="mt-5 text-[16px] leading-[1.7] text-white/80">{page.strip.caption}</p>
        <ExampleNote className="mt-1" />
      </PageSection>

      <PageSection id="built">
        <CardsBlock {...page.built} columns={4} />
      </PageSection>

      <PageSection id="who" tone="alt">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading title={page.who.title} />
          </div>
          <ul className="grid grid-cols-2 gap-x-8 md:grid-cols-3 lg:col-span-8">
            {page.who.items.map((t) => (
              <li key={t} className="border-b border-white/10 py-4 font-heading text-[16px] font-semibold leading-snug lg:text-[18px]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </PageSection>

      <PageSection id="bistro">
        <SectionHeading title={page.bistro.title} lead={page.bistro.text} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {page.bistro.photos.map((p) => (
            <Figure key={p} item={p} className="aspect-[4/3]" />
          ))}
        </div>
      </PageSection>

      <PageSection id="faq" tone="alt">
        <FaqSplit {...page.faq} />
      </PageSection>
      <CtaBand {...page.cta} service="commercial" />
    </>
  );
}

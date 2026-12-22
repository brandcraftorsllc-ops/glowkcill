import { useState } from 'react';
import Button from '../components/Button';
import Icon from '../components/Icons';
import Photo, { ExampleNote } from '../components/Photo';
import SectionHeading from '../components/SectionHeading';
import Seo from '../components/Seo';
import { CardsBlock, CrossSell, CtaBand, FaqSplit, PageHero, PageSection, PhotoTiles } from '../sections/shared/InnerPage';
import { permanentPage as page } from '../data/services';

/** Tap a swatch and the photo of the same building crossfades to that look. */
function LookPicker({ title, lead, caption, options }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading title={title} lead={lead} />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a look">
          {options.map((o, i) => (
            <button
              key={o.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2.5 rounded-full border px-5 py-3 text-[14px] font-semibold transition-colors ${
                i === active ? 'border-gold bg-gold/10 text-white' : 'border-white/20 text-white/70 hover:text-white'
              }`}
            >
              <span aria-hidden="true" className="h-4 w-4 rounded-full" style={{ backgroundColor: o.color, boxShadow: `0 0 12px ${o.color}` }} />
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 md:aspect-video">
        {options.map((o, i) => (
          <div
            key={o.photo}
            aria-hidden={i !== active}
            className="absolute inset-0"
            style={{ opacity: i === active ? 1 : 0, transition: 'opacity 0.7s ease' }}
          >
            <Photo item={o.photo} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
      <p className="mt-4 text-[15px] leading-[1.7] text-white/75">{caption}</p>
      <ExampleNote className="mt-1" />
    </div>
  );
}

export default function PermanentLighting() {
  const rows = page.specs.rows.filter((r) => r.verified);
  return (
    <>
      <Seo path="/permanent-lighting" faq={page.faq.items} />
      <PageHero {...page.hero} image="permanent/design-268-clean">
        <Button to="/contact?service=permanent" size="lg">
          Get a Free Quote
        </Button>
        <Button href="#specs" variant="ghost" size="lg">
          See the specs
        </Button>
      </PageHero>

      <PageSection id="looks" tone="alt">
        <LookPicker {...page.looks} />
      </PageSection>

      <PageSection id="app">
        <CardsBlock title={page.app.title} cards={page.app.items} columns={3} />
      </PageSection>

      <PageSection id="why" tone="alt">
        <SectionHeading title={page.worth.title} />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:gap-12">
          {page.worth.cards.map((c) => (
            <div key={c.title} className="border-t border-gold/40 pt-5">
              <h3 className="font-heading text-[19px] font-bold leading-snug lg:text-[21px]">{c.title}</h3>
              <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.7] text-white/65">{c.text}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection id="specs">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading title={page.specs.title} lead={page.specs.lead} />
          </div>
          <dl className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {rows.map((r) => (
              <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-[190px_1fr] sm:gap-6">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">{r.label}</dt>
                <dd className="text-[15px] leading-[1.65] text-white/80">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageSection>

      <PageSection id="compare" tone="alt">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading title={page.questions.title} lead={page.questions.lead} />
          </div>
          <ul className="grid content-start gap-3 lg:col-span-7">
            {page.questions.items.map((t) => (
              <li key={t} className="card-night flex items-start gap-3 p-4 sm:p-5">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span className="text-[15px] leading-[1.65] text-white/80">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageSection>

      <PageSection id="gallery">
        <SectionHeading title={page.gallery.title} />
        <div className="mt-8">
          <PhotoTiles photos={page.gallery.photos} grid="grid gap-4 grid-cols-2 lg:grid-cols-4" sizes="(min-width: 1024px) 25vw, 50vw" notes />
        </div>
      </PageSection>

      <PageSection id="faq" tone="alt">
        <FaqSplit {...page.faq} />
      </PageSection>
      <div className="pt-14 md:pt-20">
        <CrossSell {...page.crossSell} />
      </div>
      <CtaBand {...page.cta} service="permanent" />
    </>
  );
}

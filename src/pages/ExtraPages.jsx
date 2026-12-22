import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Accordion from '../components/Accordion';
import Icon from '../components/Icons';
import PillTabs from '../components/PillTabs';
import Seo from '../components/Seo';
import StepsBlock from '../sections/shared/StepsBlock';
import { CtaBand, PageHero, PageSection } from '../sections/shared/InnerPage';
import { PhotoGallery } from '../sections/home/Gallery';
import { ReviewsBody } from '../sections/home/Reviews';
import { ServiceArea } from '../sections/home/ProcessArea';
import Contact from '../sections/home/Contact';
import { gallery } from '../data/media';
import { extraPages, faqTabs, christmasSteps, permanentSteps, SERVICE_PARAMS } from '../data/site';

export function GalleryPage() {
  return (
    <>
      <Seo path="/gallery" />
      <PageHero {...extraPages.gallery.hero} />
      <PageSection id="gallery">
        <PhotoGallery items={gallery} />
      </PageSection>
      <CtaBand {...extraPages.gallery.cta} />
    </>
  );
}

export function ReviewsPage() {
  return (
    <>
      <Seo path="/reviews" />
      <PageHero {...extraPages.reviews.hero} />
      <PageSection id="reviews" tone="alt">
        <ReviewsBody />
      </PageSection>
      <CtaBand {...extraPages.reviews.cta} />
    </>
  );
}

/** The only page with the full 01-05 steps. */
export function ProcessPage() {
  return (
    <>
      <Seo path="/process" />
      <PageHero {...extraPages.process.hero} />
      <PageSection id="process">
        <StepsBlock {...christmasSteps} />
      </PageSection>
      <PageSection tone="alt">
        <StepsBlock {...permanentSteps} />
      </PageSection>
      <CtaBand {...extraPages.process.cta} />
    </>
  );
}

export function FaqPage() {
  const [tab, setTab] = useState(faqTabs[0].id);
  const active = faqTabs.find((t) => t.id === tab);
  return (
    <>
      <Seo path="/faq" faq={faqTabs.flatMap((t) => t.items)} />
      <PageHero {...extraPages.faq.hero} />
      <PageSection id="faq" tone="alt">
        <div className="mx-auto max-w-[860px]">
          <PillTabs tabs={faqTabs} value={tab} onChange={setTab} label="Question topics" />
          <div className="mt-8">
            <Accordion key={tab} items={active.items} />
          </div>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {active.links.map((l) => (
              <Link key={l.to} to={l.to} className="inline-flex items-center gap-2 text-[15px] font-semibold text-gold transition-colors hover:text-white">
                {l.label}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            ))}
          </p>
        </div>
      </PageSection>
      <CtaBand {...extraPages.faq.cta} />
    </>
  );
}

export function ContactPage() {
  const [params] = useSearchParams();
  const requested = SERVICE_PARAMS[params.get('service')] || '';
  return (
    <>
      <Seo path="/contact" />
      <Contact key={requested} initialService={requested} />
      <ServiceArea note />
    </>
  );
}

import { useState } from 'react';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import StepsBlock from '../sections/shared/StepsBlock';
import { PageHero, PageSection, FaqSplit, ContactSection, CrossLink } from '../sections/shared/InnerPage';
import { PhotoGallery, Videos } from '../sections/home/Gallery';
import { ReviewsBody } from '../sections/home/Reviews';
import { ServiceArea } from '../sections/home/ProcessAreaFaq';
import Contact from '../sections/home/Contact';
import {
  extraPages,
  homeFaq,
  christmasPage,
  permanentPage,
  commercialPage,
  landscapePage,
  christmasSteps,
  permanentSteps,
} from '../data/site';

function Cta() {
  const [interest, setInterest] = useState('');
  return <ContactSection {...extraPages.cta} interest={interest} setInterest={setInterest} />;
}

export function GalleryPage() {
  return (
    <>
      <Seo path="/gallery" />
      <PageHero {...extraPages.gallery} />
      <PageSection id="gallery">
        <SectionHeading eyebrow="PHOTOS" title="Browse by type." />
        <PhotoGallery />
        <Videos layout="grid" />
      </PageSection>
      <Cta />
    </>
  );
}

export function ReviewsPage() {
  return (
    <>
      <Seo path="/reviews" />
      <PageHero {...extraPages.reviews} />
      <PageSection id="reviews" tone="alt">
        <ReviewsBody />
      </PageSection>
      <PageSection>
        <CrossLink text="See the homes we've lit." label="View the gallery" to="/gallery" />
      </PageSection>
      <Cta />
    </>
  );
}

export function ProcessPage() {
  return (
    <>
      <Seo path="/how-it-works" />
      <PageHero {...extraPages.process} />
      <PageSection id="process">
        <StepsBlock {...christmasSteps} />
      </PageSection>
      <PageSection tone="alt">
        <StepsBlock {...permanentSteps} />
      </PageSection>
      <ServiceArea />
      <Cta />
    </>
  );
}

const FAQ_GROUPS = [
  { eyebrow: 'GENERAL', title: 'Straight answers.', items: homeFaq },
  { eyebrow: 'CHRISTMAS LIGHTING', title: christmasPage.faq.title, items: christmasPage.faq.items },
  { eyebrow: 'PERMANENT LIGHTING', title: permanentPage.faq.title, items: permanentPage.faq.items },
  { eyebrow: 'COMMERCIAL LIGHTING', title: commercialPage.faq.title, items: commercialPage.faq.items },
  { eyebrow: 'LANDSCAPE LIGHTING', title: landscapePage.faq.title, items: landscapePage.faq.items },
];

export function FaqPage() {
  const all = FAQ_GROUPS.flatMap((g) => g.items).filter((f, i, arr) => arr.findIndex((x) => x.q === f.q) === i);
  return (
    <>
      <Seo path="/faq" faq={all} />
      <PageHero {...extraPages.faq} />
      {FAQ_GROUPS.map((g, i) => (
        <PageSection key={g.eyebrow} id={i === 0 ? 'faq' : undefined} tone={i % 2 ? 'alt' : 'night'}>
          <FaqSplit {...g} />
        </PageSection>
      ))}
      <Cta />
    </>
  );
}

export function ContactPage() {
  const [interest, setInterest] = useState('');
  return (
    <>
      <Seo path="/contact" />
      <Contact page interest={interest} setInterest={setInterest} />
      <ServiceArea />
    </>
  );
}

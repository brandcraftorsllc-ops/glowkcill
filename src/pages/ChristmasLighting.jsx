import { useState } from 'react';
import Seo from '../components/Seo';
import StepsBlock from '../sections/shared/StepsBlock';
import { PageHero, PageSection, CardsBlock, GalleryGrid, FaqSplit, ContactSection, CrossLink } from '../sections/shared/InnerPage';
import { christmasPage as p, gallery } from '../data/site';

const items = gallery.filter((g) => g.category === 'christmas');

export default function ChristmasLighting() {
  const [interest, setInterest] = useState('Custom Christmas Lighting');
  return (
    <>
      <Seo path="/christmas-lighting" faq={p.faq.items} />
      <PageHero {...p.hero} />
      <PageSection id="what">
        <CardsBlock {...p.what} />
      </PageSection>
      <PageSection id="options" tone="alt">
        <CardsBlock {...p.options} />
      </PageSection>
      <PageSection id="process">
        <StepsBlock {...p.steps} />
      </PageSection>
      <PageSection id="gallery">
        <GalleryGrid {...p.gallery} items={items} limit={6} />
      </PageSection>
      <PageSection id="faq" tone="alt">
        <FaqSplit {...p.faq} />
      </PageSection>
      <ContactSection {...p.cta} interest={interest} setInterest={setInterest} />
      <PageSection>
        <CrossLink {...p.crossLink} />
      </PageSection>
    </>
  );
}

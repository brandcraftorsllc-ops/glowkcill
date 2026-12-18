import { useState } from 'react';
import Seo from '../components/Seo';
import { PageHero, PageSection, CardsBlock, GalleryGrid, FaqSplit, ContactSection, CrossLink } from '../sections/shared/InnerPage';
import { landscapePage as p, gallery } from '../data/site';

const items = gallery.filter((g) => g.category === 'landscape');

export default function LandscapeLighting() {
  const [interest, setInterest] = useState('Landscape Lighting');
  return (
    <>
      <Seo path="/landscape-lighting" faq={p.faq.items} />
      <PageHero {...p.hero} />
      <PageSection id="what">
        <CardsBlock {...p.what} />
      </PageSection>
      <PageSection id="gallery" tone="alt">
        <GalleryGrid {...p.gallery} items={items} limit={6} />
      </PageSection>
      <PageSection id="faq">
        <FaqSplit {...p.faq} />
      </PageSection>
      <ContactSection {...p.cta} interest={interest} setInterest={setInterest} />
      <PageSection>
        <CrossLink {...p.crossLink} />
      </PageSection>
    </>
  );
}

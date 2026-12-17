import { useState } from 'react';
import Seo from '../components/Seo';
import { ColorsBlock, InfoBlock } from '../components/PermanentBlocks';
import { PageHero, PageSection, GalleryGrid, FaqSplit, ContactSection, CrossLink } from '../sections/shared/InnerPage';
import { permanentPage as p, permanent, gallery } from '../data/site';

const items = gallery.filter((g) => g.category === 'permanent');
const blocks = permanent.blocks.filter((b) => b.text.trim());

export default function PermanentLighting() {
  const [interest, setInterest] = useState('Permanent Exterior Lighting');
  return (
    <>
      <Seo path="/permanent-lighting" faq={p.faq.items} />
      <PageHero {...p.hero} />
      <PageSection id="what">
        <div className="grid gap-4 sm:grid-cols-2">
          {blocks.map((b) => (b.id === 'colors' ? <ColorsBlock key={b.id} block={b} /> : <InfoBlock key={b.id} block={b} />))}
        </div>
      </PageSection>
      <PageSection id="gallery" tone="alt">
        <GalleryGrid {...p.gallery} items={items} columns={2} limit={4} />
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

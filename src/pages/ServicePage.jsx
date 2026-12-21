import { useState } from 'react';
import Seo from '../components/Seo';
import StepsBlock from '../sections/shared/StepsBlock';
import {
  PageHero,
  PageSection,
  CardsBlock,
  GalleryGrid,
  FaqSplit,
  ContactSection,
  CrossLink,
  IntroSplit,
  SpecGrid,
  Checklist,
  Callout,
} from '../sections/shared/InnerPage';
import { gallery } from '../data/site';
import { inCategory } from '../data/media';

const BLOCKS = {
  intro: IntroSplit,
  cards: CardsBlock,
  specs: SpecGrid,
  checklist: Checklist,
  callout: Callout,
  steps: StepsBlock,
};

/**
 * A service page built from a data object in data/site.js:
 * hero, then `sections` in order (intro | cards | specs | checklist | callout | steps | gallery), FAQ, quote form, cross-link.
 */
export default function ServicePage({ path, page, interestDefault }) {
  const [interest, setInterest] = useState(interestDefault);
  return (
    <>
      <Seo path={path} faq={page.faq.items} />
      <PageHero {...page.hero} />
      {page.sections.map(({ type, id, ...props }, i) => {
        const tone = i % 2 ? 'night' : 'alt';
        if (type === 'gallery') {
          const items = gallery.filter((g) => inCategory(g, props.category));
          return (
            <PageSection key={id || i} id={id || 'gallery'} tone={tone}>
              <GalleryGrid {...props} items={items} />
            </PageSection>
          );
        }
        const Block = BLOCKS[type];
        return (
          <PageSection key={id || i} id={id} tone={tone}>
            <Block {...props} />
          </PageSection>
        );
      })}
      <PageSection id="faq" tone={page.sections.length % 2 ? 'night' : 'alt'}>
        <FaqSplit {...page.faq} />
      </PageSection>
      <ContactSection {...page.cta} interest={interest} setInterest={setInterest} />
      <PageSection>
        <CrossLink {...page.crossLink} />
      </PageSection>
    </>
  );
}

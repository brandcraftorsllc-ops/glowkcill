import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Icon from '../components/Icons';
import SectionHeading from '../components/SectionHeading';
import Seo from '../components/Seo';
import VideoPlayer from '../components/VideoPlayer';
import { prefersReducedMotion } from '../hooks/useInView';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { CrossSell, CtaBand, FaqSplit, FullHero, PageSection, PhotoTiles } from '../sections/shared/InnerPage';
import { jpg, photo, videos } from '../data/media';
import { christmasPage as page } from '../data/services';

/** Muted drone loop. Visitors who prefer reduced motion see the poster only. */
function HeroLoop() {
  const ref = useRef(null);
  useEffect(() => {
    if (!prefersReducedMotion()) ref.current?.play().catch(() => {});
  }, []);
  return (
    <video
      ref={ref}
      src={videos.christmasHero.src}
      poster={jpg(photo('christmas/DJI_0133'))}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
      className="h-full w-full object-cover"
    />
  );
}

// Tile shapes repeat so the two masonry columns stay uneven.
const SHAPES = ['aspect-[4/3]', 'aspect-video', 'aspect-square', 'aspect-[4/3]', 'aspect-video', 'aspect-[4/3]', 'aspect-square', 'aspect-video'];

export default function ChristmasLighting() {
  const desktop = useMediaQuery('(min-width: 768px)');
  return (
    <>
      <Seo path="/christmas-lighting" faq={page.faq.items} />
      <FullHero {...page.hero} media={<HeroLoop />}>
        <Button to="/contact?service=christmas" size="lg">
          Get a Free Quote
        </Button>
        <Button href="#work" variant="ghost" size="lg">
          See our work
        </Button>
      </FullHero>

      <PageSection id="included" tone="alt">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading title={page.included.title} lead={page.included.lead} />
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            {page.included.items.map((it) => (
              <li key={it.title} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <Icon name={it.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-[17px] font-bold leading-snug lg:text-[18px]">{it.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[1.7] text-white/65">{it.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </PageSection>

      <PageSection id="work">
        <SectionHeading title={page.story.title} lead={page.story.lead} />
        <div className="mt-10">
          <PhotoTiles
            photos={page.story.photos.map((n) => `christmas/DJI_${n}`)}
            grid="masonry-2"
            tile={(i) => SHAPES[i % SHAPES.length]}
            sizes="(min-width: 640px) 50vw, 100vw"
          />
        </div>
      </PageSection>

      <PageSection tone="alt">
        <div className="mx-auto max-w-[900px]">
          <SectionHeading title={page.video.title} />
          <VideoPlayer
            key={desktop ? 'wide' : 'tall'}
            video={desktop ? videos.warmCozy : videos.warmCozyVertical}
            className={desktop ? 'mt-8' : 'mx-auto mt-8 max-w-[340px]'}
          />
        </div>
      </PageSection>

      <PageSection>
        <div className="border-l-2 border-gold pl-6 sm:pl-10">
          <SectionHeading title={page.smart.title} lead={page.smart.text} />
          <Link to={page.smart.link.to} className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-gold transition-colors hover:text-white">
            {page.smart.link.label}
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
      </PageSection>

      <PageSection id="faq">
        <FaqSplit {...page.faq} />
      </PageSection>
      <CrossSell {...page.crossSell} />
      <CtaBand {...page.cta} service="christmas" />
    </>
  );
}

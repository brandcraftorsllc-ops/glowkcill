import { useEffect, useRef, useState } from 'react';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import SectionHeading from '../../components/SectionHeading';
import { reviews, reviewsIntro, FACEBOOK } from '../../data/site';

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="star" className={`h-4 w-4 ${i < rating ? 'fill-gold text-gold' : 'text-white/20'}`} />
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className="card-night flex w-[300px] shrink-0 snap-start flex-col gap-3 p-6 sm:w-[340px]">
      <div className="flex items-center justify-between">
        <Stars rating={review.rating} />
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] text-white/50">
          {review.platform === 'google' ? 'G' : <Icon name="facebook" className="h-3 w-3" />}
          {review.platform === 'google' ? 'Google' : 'Facebook'}
        </span>
      </div>
      <p className={`text-[15px] leading-[1.7] text-white/80 ${expanded ? '' : 'line-clamp-5'}`}>{review.text}</p>
      {review.text.length > 180 ? (
        <button type="button" onClick={() => setExpanded(!expanded)} className="self-start text-[13px] font-semibold text-gold">
          {expanded ? 'Show less' : 'Read more'}
        </button>
      ) : null}
      <div className="mt-auto pt-2">
        <p className="text-[14px] font-semibold text-white">{review.name}</p>
        {review.date ? <p className="text-[12px] text-white/40">{review.date}</p> : null}
      </div>
    </article>
  );
}

const ARROW =
  'inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-night';

function Carousel() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reviews.length < 2) return;
    const t = setInterval(() => {
      const el = trackRef.current;
      if (!el || paused) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: 360, behavior: 'smooth' });
    }, 5000);
    return () => clearInterval(t);
  }, [paused]);

  const move = (dir) => trackRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });

  return (
    <div className="mt-10">
      <div
        ref={trackRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} />
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button type="button" onClick={() => move(-1)} aria-label="Previous reviews" className={ARROW}>
          <Icon name="chevronLeft" className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next reviews" className={ARROW}>
          <Icon name="chevronRight" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

// TODO(client): add Google reviews (data/site.js). Until then the home page shows nothing here.
export default function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section id="reviews" className="relative overflow-hidden bg-surface py-16 md:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/8 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading eyebrow={reviewsIntro.eyebrow} title={reviewsIntro.title} />
        <ReviewsBody />
      </div>
    </section>
  );
}

/** Reviews carousel, or a soft invite to leave a review while the list is empty. */
export function ReviewsBody() {
  return reviews.length === 0 ? (
          <div className="mx-auto mt-10 max-w-[560px]">
            <div className="card-night relative overflow-hidden p-8 text-center sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[24px] border border-gold/20"
                style={{ boxShadow: 'inset 0 0 60px -20px rgba(247,182,58,0.35)' }}
              />
              <h3 className="relative font-heading text-[24px] font-extrabold leading-tight lg:text-[28px]">{reviewsIntro.emptyTitle}</h3>
              <p className="relative mx-auto mt-3 max-w-[40ch] text-[15px] leading-[1.7] text-white/65">{reviewsIntro.emptyText}</p>
              <div className="relative mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href={FACEBOOK} target="_blank" rel="noreferrer" variant="gold" size="md">
                  <Icon name="facebook" className="h-4 w-4" />
                  Review on Facebook
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <Carousel />
        );
}

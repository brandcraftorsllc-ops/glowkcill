import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import Lightbox from '../../components/Lightbox';
import Reveal, { fromState } from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { gallery, galleryIntro, videos, FACEBOOK, HOME_GALLERY_LIMIT } from '../../data/site';
import { inCategory } from '../../data/media';
import { ExampleBadge } from '../shared/InnerPage';

/** Responsive gallery image: 800px thumbnail with the 1600px file for large screens. */
export function GalleryImg({ item, className, sizes = '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw' }) {
  return (
    <img
      src={item.thumb || item.src}
      srcSet={item.thumb ? `${item.thumb} 800w, ${item.src} 1600w` : undefined}
      sizes={item.thumb ? sizes : undefined}
      alt={item.alt}
      loading="lazy"
      decoding="async"
      width={item.w || 1200}
      height={item.h || 900}
      className={className}
    />
  );
}

/** Filter pills with a gold indicator that slides to the active tab. */
function Filters({ value, onChange }) {
  const wrapRef = useRef(null);
  const [pill, setPill] = useState(null);

  useLayoutEffect(() => {
    const measure = () => {
      const btn = wrapRef.current?.querySelector(`[data-id="${value}"]`);
      if (btn) setPill({ left: btn.offsetLeft, top: btn.offsetTop, width: btn.offsetWidth, height: btn.offsetHeight });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [value]);

  return (
    <div ref={wrapRef} className="relative mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter photos">
      {pill ? (
        <span aria-hidden="true" className="gold-btn absolute rounded-full" style={{ ...pill, transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)' }} />
      ) : null}
      {galleryIntro.filters.map((f) => {
        const active = value === f.id;
        return (
          <button
            key={f.id}
            data-id={f.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(f.id)}
            className={`relative rounded-full px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] transition-colors ${
              active ? 'text-night' : 'text-white/60 hover:text-white'
            }`}
          >
            {!active ? <span className="absolute inset-0 rounded-full border border-white/12" /> : null}
            <span className="relative">{f.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Video card: plays muted while at least 60% visible, with a mute toggle (same behavior as the reference). */
export function VideoCard({ video, fluid = false }) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const vertical = video?.orientation !== 'horizontal';

  useEffect(() => {
    if (!video?.src || !wrapRef.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const el = videoRef.current;
        if (!el) return;
        if (entry.intersectionRatio >= 0.6) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: [0, 0.6, 1] },
    );
    io.observe(wrapRef.current);
    return () => io.disconnect();
  }, [video]);

  const size = fluid ? 'w-full' : vertical ? 'w-[240px] sm:w-[280px]' : 'w-[300px] sm:w-[500px]';

  return (
    <div
      ref={wrapRef}
      className={`relative ${size} shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-black`}
      style={{ aspectRatio: vertical ? '9 / 16' : '16 / 9' }}
    >
      {video?.src ? (
        <>
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            muted={muted}
            loop
            playsInline
            preload="none"
            aria-label={video.title}
            className="h-full w-full object-cover"
          >
            {video.captions ? <track kind="captions" src={video.captions} srcLang="en" label="English" default={!muted} /> : null}
          </video>
          <button
            type="button"
            onClick={() => setMuted(!muted)}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
            className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:text-gold"
          >
            <Icon name={muted ? 'volumeX' : 'volume'} className="h-4 w-4" />
          </button>
          <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-14 pt-8 text-[13px] text-white/80">
            {video.title}
          </p>
        </>
      ) : (
        <a
          href={FACEBOOK}
          target="_blank"
          rel="noreferrer"
          className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-surface2 to-night px-6 text-center transition-colors hover:from-surface2"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold/70 text-gold shadow-[0_0_30px_-6px_rgba(247,182,58,0.6)]">
            <Icon name="play" className="ml-0.5 h-5 w-5" />
          </span>
          <p className="text-[13px] uppercase tracking-[0.16em] text-white/50">Watch on Facebook</p>
        </a>
      )}
    </div>
  );
}

/** Videos: a horizontal scroller (home) or a masonry grid (gallery page). */
export function Videos({ layout = 'scroller' }) {
  const list = videos.length ? videos : [{ title: 'Video coming soon' }, { title: 'Video coming soon' }, { title: 'Video coming soon' }];
  return (
    <div id="videos" className="mt-14 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-heading text-[21px] font-bold lg:text-[26px]">{galleryIntro.videoTitle}</h3>
        <p className="text-[13px] text-white/45">{galleryIntro.videoNote}</p>
      </div>
      {layout === 'grid' ? (
        <div className="mt-5 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {list.map((v, i) => (
            <div key={`${v.title}-${i}`} className="mb-4 break-inside-avoid">
              <VideoCard video={v.src ? v : null} fluid />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {list.map((v, i) => (
            <VideoCard key={`${v.title}-${i}`} video={v.src ? v : null} />
          ))}
        </div>
      )}
      <div className="mt-2">
        <Button href={FACEBOOK} target="_blank" rel="noreferrer" variant="outline" size="sm">
          More on Facebook
        </Button>
      </div>
    </div>
  );
}

/** Filterable masonry photo grid with lightbox. `limit` caps how many photos show (home page). */
export function PhotoGallery({ limit }) {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(null);
  const filtered = gallery.filter((g) => inCategory(g, filter));
  const items = limit ? filtered.slice(0, limit) : filtered;
  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i === 0 ? items.length - 1 : i - 1)), [items.length]);
  const next = useCallback(() => setIndex((i) => (i === items.length - 1 ? 0 : i + 1)), [items.length]);

  return (
    <>
      <Filters value={filter} onChange={setFilter} />
      {items.some((g) => g.example) ? <p className="mt-4 max-w-[70ch] text-[13px] leading-[1.6] text-white/50">{galleryIntro.exampleNote}</p> : null}
      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((g, i) => (
          <Reveal
            as="button"
            type="button"
            key={`${filter}-${g.src}`}
            onClick={() => setIndex(i)}
            aria-label={`View photo: ${g.alt}`}
            initial={fromState({ scale: 0.97 })}
            duration={0.45}
            delay={(i % 3) * 0.05}
            margin="-40px"
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl border border-white/10"
          >
            <GalleryImg item={g} className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            {g.example ? <ExampleBadge /> : null}
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-5 pb-5 text-left text-[13px] font-semibold uppercase tracking-[0.16em] text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              View
            </span>
          </Reveal>
        ))}
      </div>
      {limit && filtered.length > limit ? (
        <div className="mt-4">
          <Button to="/gallery" variant="outline" size="md">
            View full gallery ({filtered.length} photos)
            <Icon name="arrowRight" className="h-4 w-4" />
          </Button>
        </div>
      ) : null}
      {index !== null ? <Lightbox items={items} index={index} onClose={close} onPrev={prev} onNext={next} /> : null}
    </>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="relative overflow-hidden bg-night py-16 md:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gold/5 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading eyebrow={galleryIntro.eyebrow} title={galleryIntro.title} />
        <PhotoGallery limit={HOME_GALLERY_LIMIT} />
        <Videos />
      </div>
    </section>
  );
}

import { useCallback, useState } from 'react';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import Lightbox from '../../components/Lightbox';
import Photo from '../../components/Photo';
import PillTabs from '../../components/PillTabs';
import Reveal, { fromState } from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { photo } from '../../data/media';
import { galleryFilters, homeGallery } from '../../data/site';

/** Filterable masonry photo grid with a lightbox. */
export function PhotoGallery({ items: all }) {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(null);
  const items = filter === 'all' ? all : all.filter((g) => g.category === filter);
  const n = items.length;
  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i + n - 1) % n), [n]);
  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n]);

  return (
    <>
      <PillTabs tabs={galleryFilters} value={filter} onChange={setFilter} label="Filter photos" />
      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((g, i) => (
          <Reveal
            as="button"
            type="button"
            key={`${filter}-${g.file}`}
            data-category={g.category}
            onClick={() => setIndex(i)}
            aria-label={`View photo: ${g.caption}`}
            initial={fromState({ scale: 0.97 })}
            duration={0.45}
            delay={(i % 3) * 0.05}
            margin="-40px"
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl border border-white/10"
          >
            <Photo
              item={g}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-5 pb-5 text-left text-[13px] font-semibold uppercase tracking-[0.16em] text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              View
            </span>
          </Reveal>
        ))}
      </div>
      {index !== null ? <Lightbox items={items} index={index} onClose={close} onPrev={prev} onNext={next} /> : null}
    </>
  );
}

const homePhotos = homeGallery.photos.map(photo);

export default function Gallery() {
  return (
    <section id="gallery" className="relative overflow-hidden bg-night py-16 md:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gold/5 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading title={homeGallery.title} />
        <p className="mb-8 mt-4 max-w-[70ch] text-[13px] leading-[1.6] text-white/50">{homeGallery.note}</p>
        <PhotoGallery items={homePhotos} />
        <div className="mt-4">
          <Button to="/gallery" variant="outline" size="md">
            View full gallery
            <Icon name="arrowRight" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

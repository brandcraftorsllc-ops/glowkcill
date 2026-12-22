import { useEffect, useRef } from 'react';
import Icon from './Icons';
import { src, jpg } from '../data/media';

const NAV_BTN =
  'absolute z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:border-gold hover:text-gold';

export default function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const touchX = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    const prevFocus = document.activeElement;
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prevFocus?.focus?.();
    };
  }, [onClose, onPrev, onNext]);

  const item = items[index];
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project photo"
      className="fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur-sm"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? onPrev : onNext)();
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-4 sm:px-6">
        <span className="text-[13px] uppercase tracking-[0.18em] text-white/50">
          {index + 1} / {items.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
        >
          <Icon name="x" className="h-5 w-5" />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16">
        <button type="button" onClick={onPrev} aria-label="Previous photo" className={`${NAV_BTN} left-2 sm:left-4`}>
          <Icon name="chevronLeft" className="h-5 w-5" />
        </button>
        <picture className="contents">
          <source type="image/webp" srcSet={src(item)} />
          <img src={jpg(item) || src(item)} alt={item.caption} className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain" />
        </picture>
        <button type="button" onClick={onNext} aria-label="Next photo" className={`${NAV_BTN} right-2 sm:right-4`}>
          <Icon name="chevronRight" className="h-5 w-5" />
        </button>
      </div>
      <p className="px-6 pb-6 text-center text-[13px] leading-[1.6] text-white/60">
        {item.caption}
        {item.isExample ? <span className="block text-[12px] text-white/45">Example installation</span> : null}
      </p>
    </div>
  );
}

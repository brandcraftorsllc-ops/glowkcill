import { photo, src, thumb, jpg, size } from '../data/media';

/**
 * A gallery photo as a lazy, sized <picture>: WebP (with an 800px version) and a JPG fallback where one exists.
 * `item` is a gallery item or its short name, e.g. "christmas/DJI_0175".
 */
export default function Photo({ item, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', eager = false, alt }) {
  const p = typeof item === 'string' ? photo(item) : item;
  const small = thumb(p);
  const { w, h } = size(p);
  const img = (
    <img
      src={jpg(p) || src(p)}
      alt={alt ?? p.caption}
      width={w}
      height={h}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  );
  if (!small) return img;
  return (
    <picture className="contents">
      <source type="image/webp" srcSet={`${small} 800w, ${src(p)} ${w}w`} sizes={sizes} />
      {img}
    </picture>
  );
}

/** Small caption for manufacturer photos. Client photos get no label. */
export function ExampleNote({ className = '' }) {
  return <p className={`text-[12px] leading-[1.6] text-white/45 ${className}`}>Example installation</p>;
}

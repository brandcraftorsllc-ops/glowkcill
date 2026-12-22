import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Accordion from '../../components/Accordion';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import Lightbox from '../../components/Lightbox';
import Photo, { ExampleNote } from '../../components/Photo';
import Reveal, { fromState } from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { photo } from '../../data/media';
import { PHONE, PHONE_HREF } from '../../data/site';

const mount = (delay, y = 16) => ({ onMount: true, initial: fromState({ y }), duration: y === 10 ? 0.5 : 0.6, delay });

/** Eyebrow, H1, intro and buttons shared by both hero layouts. */
function HeroText({ eyebrow, title, intro, children }) {
  return (
    <>
      <Reveal as="p" {...mount(0, 10)} className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[13px]">
        {eyebrow}
      </Reveal>
      <Reveal
        as="h1"
        {...mount(0.1)}
        className="mt-4 max-w-[24ch] font-heading text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-[46px] lg:text-[52px]"
      >
        {title}
      </Reveal>
      <Reveal as="p" {...mount(0.2)} className="mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-white/80 lg:text-[18px]">
        {intro}
      </Reveal>
      {children ? (
        <Reveal {...mount(0.3)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          {children}
        </Reveal>
      ) : null}
    </>
  );
}

/** Text hero, or text with a photo beside it when `image` (a photo name) is given. */
export function PageHero({ image, children, ...text }) {
  return (
    <section className="relative overflow-hidden bg-night pb-14 pt-[120px] md:pb-20 md:pt-[156px]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-20 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-[380px] w-[380px] rounded-full bg-neon-blue/10 blur-[130px]" />
      <div className={`relative mx-auto max-w-[1240px] px-4 sm:px-6 ${image ? 'grid items-center gap-10 lg:grid-cols-2 lg:gap-12' : ''}`}>
        <div>
          <HeroText {...text}>{children}</HeroText>
        </div>
        {image ? (
          <Reveal {...mount(0.25, 24)}>
            <Figure item={image} className="aspect-[4/3]" eager />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/** Full-width hero with a photo or video (`media`) behind the text. */
export function FullHero({ media, note = false, children, ...text }) {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-night pb-14 pt-[120px] md:pb-20 md:pt-[156px]">
      <div className="absolute inset-0">{media}</div>
      <div aria-hidden="true" className="photo-shade pointer-events-none absolute inset-0" />
      <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        <HeroText {...text}>{children}</HeroText>
        {note ? <ExampleNote className="mt-6" /> : null}
      </div>
    </section>
  );
}

/** Framed photo. Manufacturer photos get a small caption underneath. */
export function Figure({ item, className = '', eager = false, sizes }) {
  const p = photo(item);
  return (
    <figure>
      <div className={`overflow-hidden rounded-3xl border border-white/10 ${className}`}>
        <Photo item={p} eager={eager} sizes={sizes} className="h-full w-full object-cover" />
      </div>
      {p.isExample ? (
        <figcaption>
          <ExampleNote className="mt-2" />
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PageSection({ id, tone = 'night', className = '', children }) {
  return (
    <section id={id} className={`relative overflow-hidden ${tone === 'alt' ? 'bg-[#0D0D12]' : 'bg-night'} py-14 md:py-20 lg:py-24 ${className}`}>
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">{children}</div>
    </section>
  );
}

const COLUMNS = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' };

/** Heading and a grid of short text cards; cards with an `icon` show it above the title. */
export function CardsBlock({ title, lead, cards = [], columns = 2 }) {
  return (
    <div>
      <SectionHeading title={title} lead={lead} />
      <div className={`mt-10 grid gap-4 sm:gap-5 ${COLUMNS[columns]}`}>
        {cards.map((c, i) => (
          <Reveal key={c.title} initial={fromState({ y: 24 })} duration={0.5} delay={i * 0.06} margin="-60px" className="card-night p-6 sm:p-7">
            {c.icon ? <Icon name={c.icon} className="mb-4 h-6 w-6 text-gold" /> : null}
            <h3 className="font-heading text-[18px] font-bold leading-snug lg:text-[21px]">{c.title}</h3>
            <p className="mt-2.5 text-[15px] leading-[1.7] text-white/65">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/**
 * Photo tiles that open in the lightbox.
 * `photos` are short photo names. `grid` sets the layout, `tile` the shape of each tile (a string, or a function of the index).
 */
export function PhotoTiles({ photos, grid, tile = 'aspect-[4/3]', sizes, notes = false }) {
  const items = photos.map(photo);
  const [index, setIndex] = useState(null);
  const n = items.length;
  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i + n - 1) % n), [n]);
  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n]);
  return (
    <>
      <div className={grid}>
        {items.map((g, i) => (
          <div key={g.file} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View photo: ${g.caption}`}
              className={`group relative block w-full overflow-hidden rounded-3xl border border-white/10 ${typeof tile === 'function' ? tile(i) : tile}`}
            >
              <Photo item={g} sizes={sizes} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </button>
            {notes && g.isExample ? <ExampleNote className="mt-2" /> : null}
          </div>
        ))}
      </div>
      {index !== null ? <Lightbox items={items} index={index} onClose={close} onPrev={prev} onNext={next} /> : null}
    </>
  );
}

export function FaqSplit({ title, items, children }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <SectionHeading title={title} />
        {children}
      </div>
      <div className="lg:col-span-8">
        <Accordion items={items} />
      </div>
    </div>
  );
}

/** One related-service link per page, just above the CTA band. */
export function CrossSell({ text, label, to }) {
  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-14 sm:px-6 md:pb-20">
      <Link to={to} className="card-night card-lift group flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="max-w-[46ch] font-heading text-[18px] font-bold leading-snug lg:text-[22px]">{text}</p>
        <span className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-gold">
          {label}
          <Icon name="arrowRight" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </Link>
    </div>
  );
}

/** Slim call-to-action band. `service` (christmas | permanent | commercial | landscape) is pre-selected on the Contact form. */
export function CtaBand({ title, text, service, button = 'Get a Free Quote' }) {
  return (
    <section id="cta" className="border-t border-white/10 bg-[#0D0D12] py-10 md:py-14">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-heading text-[24px] font-extrabold leading-[1.15] tracking-[-0.015em] md:text-[30px]">{title}</h2>
          <p className="mt-2 text-[15px] leading-[1.7] text-white/70">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button to={service ? `/contact?service=${service}` : '/contact'} size="lg">
            {button}
          </Button>
          <Button href={PHONE_HREF} variant="ghost" size="lg">
            Call {PHONE}
          </Button>
        </div>
      </div>
    </section>
  );
}

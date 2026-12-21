import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import Accordion from '../../components/Accordion';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import Lightbox from '../../components/Lightbox';
import QuoteForm from '../../components/QuoteForm';
import Reveal, { fromState } from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { GalleryImg } from '../home/Gallery';
import { PHONE, PHONE_HREF, EMAIL } from '../../data/site';

const mount = (delay, y = 16) => ({ onMount: true, initial: fromState({ y }), duration: y === 10 ? 0.5 : 0.6, delay });

export function PageHero({ eyebrow, title, intro, primary, secondary, image }) {
  return (
    <section className="relative overflow-hidden bg-night px-4 pb-14 pt-[120px] sm:px-6 md:pb-20 md:pt-[156px]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-20 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-[380px] w-[380px] rounded-full bg-neon-blue/10 blur-[130px]" />
      <div className={`relative mx-auto max-w-[1240px] ${image ? 'grid items-center gap-10 lg:grid-cols-12 lg:gap-12' : ''}`}>
        <div className={image ? 'lg:col-span-7' : undefined}>
          <Reveal as="p" {...mount(0, 10)} className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[13px]">
            {eyebrow}
          </Reveal>
          <Reveal
            as="h1"
            {...mount(0.1)}
            className="mt-4 max-w-[22ch] font-heading text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[46px] lg:text-[56px]"
          >
            {title}
          </Reveal>
          <Reveal as="p" {...mount(0.2)} className="mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-white/75 lg:text-[18px]">
            {intro}
          </Reveal>
          <Reveal {...mount(0.3)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={primary.href} size="lg" className="w-full sm:w-auto">
              {primary.label}
            </Button>
            {secondary ? (
              <Button href={secondary.href} variant="ghost" size="lg" className="w-full sm:w-auto">
                {secondary.label}
              </Button>
            ) : null}
          </Reveal>
        </div>
        {image ? (
          <Reveal {...mount(0.25, 24)} className="lg:col-span-5">
            <Figure image={image} className="aspect-[4/3] lg:aspect-[4/5]" eager />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/** Photo with an optional "Example project" label (manufacturer example photos, not our own installs). */
export function Figure({ image, className = '', eager = false }) {
  return (
    <figure className={`relative overflow-hidden rounded-3xl border border-white/10 ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        width="1200"
        height="900"
        className="h-full w-full object-cover"
      />
      {image.example ? <ExampleBadge /> : null}
    </figure>
  );
}

export function ExampleBadge() {
  return (
    <span className="pointer-events-none absolute left-3 top-3 z-[2] rounded-full bg-black/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur">
      Example project
    </span>
  );
}

/** Text on one side, a photo on the other. */
export function IntroSplit({ eyebrow, title, body = [], image, flip = false }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-6 space-y-4">
          {body.map((t) => (
            <p key={t.slice(0, 40)} className="max-w-[62ch] text-[16px] leading-[1.75] text-white/75">
              {t}
            </p>
          ))}
        </div>
      </div>
      {image ? (
        <Reveal initial={fromState({ y: 24 })} duration={0.6} className={`lg:col-span-6 ${flip ? 'lg:order-1' : ''}`}>
          <Figure image={image} className="aspect-[4/3]" />
          {image.caption ? <p className="mt-3 text-[13px] leading-[1.6] text-white/45">{image.caption}</p> : null}
        </Reveal>
      ) : null}
    </div>
  );
}

/** Label / value specification list. */
export function SpecGrid({ eyebrow, title, lead, items = [], note }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      </div>
      <div className="lg:col-span-8">
        <dl className="divide-y divide-white/10 border-y border-white/10">
          {items.map((it) => (
            <div key={it.label} className="grid gap-1 py-4 sm:grid-cols-[190px_1fr] sm:gap-6">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">{it.label}</dt>
              <dd className="text-[15px] leading-[1.65] text-white/80">{it.value}</dd>
            </div>
          ))}
        </dl>
        {note ? <p className="mt-4 text-[13px] leading-[1.6] text-white/45">{note}</p> : null}
      </div>
    </div>
  );
}

/** Heading plus a list of short checkmarked lines. */
export function Checklist({ eyebrow, title, lead, items = [] }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      </div>
      <ul className="grid content-start gap-3 lg:col-span-7">
        {items.map((t) => (
          <li key={t} className="card-night flex items-start gap-3 p-4 sm:p-5">
            <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <span className="text-[15px] leading-[1.65] text-white/80">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Short highlighted note with an optional link. */
export function Callout({ title, text, link }) {
  return (
    <div className="card-night p-6 sm:p-10">
      <h2 className="max-w-[28ch] font-heading text-[24px] font-bold leading-snug lg:text-[32px]">{title}</h2>
      <p className="mt-4 max-w-[70ch] text-[16px] leading-[1.75] text-white/75">{text}</p>
      {link ? (
        <Link to={link.to} className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-gold transition-colors hover:text-white">
          {link.label}
          <Icon name="arrowRight" className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}

export function PageSection({ id, tone = 'night', className = '', children }) {
  return (
    <section id={id} className={`relative overflow-hidden ${tone === 'alt' ? 'bg-[#0D0D12]' : 'bg-night'} py-14 md:py-20 lg:py-24 ${className}`}>
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function CardsBlock({ eyebrow, title, lead, cards = [], columns = 2 }) {
  return (
    <div>
      <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      {cards.length ? (
        <div className={`mt-10 grid gap-4 sm:gap-5 ${columns === 2 ? 'sm:grid-cols-2' : columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
          {cards.map((c, i) => (
            <Reveal key={c.title} initial={fromState({ y: 24 })} duration={0.5} delay={i * 0.08} margin="-60px" className="card-night p-6 sm:p-7">
              <h3 className="font-heading text-[19px] font-bold leading-snug lg:text-[21px]">{c.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-white/65">{c.text}</p>
            </Reveal>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function GalleryGrid({ eyebrow, title, lead, items: allItems, columns = 3, limit }) {
  const items = limit ? allItems.slice(0, limit) : allItems;
  const [index, setIndex] = useState(null);
  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i === 0 ? items.length - 1 : i - 1)), [items.length]);
  const next = useCallback(() => setIndex((i) => (i === items.length - 1 ? 0 : i + 1)), [items.length]);
  return (
    <div>
      <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      <div className={`mt-8 grid gap-4 ${columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        {items.map((g, i) => (
          <Reveal
            as="button"
            type="button"
            key={g.src}
            onClick={() => setIndex(i)}
            aria-label={`View photo: ${g.alt}`}
            initial={fromState({ scale: 0.97 })}
            duration={0.45}
            delay={(i % 3) * 0.05}
            margin="-40px"
            className="group relative block overflow-hidden rounded-3xl border border-white/10"
          >
            <GalleryImg
              item={g}
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {g.example ? <ExampleBadge /> : null}
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-5 pb-5 text-left text-[13px] font-semibold uppercase tracking-[0.16em] text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              View
            </span>
          </Reveal>
        ))}
      </div>
      {limit && allItems.length > limit ? (
        <div className="mt-8">
          <Button to="/gallery" variant="outline" size="md">
            View full gallery
            <Icon name="arrowRight" className="h-4 w-4" />
          </Button>
        </div>
      ) : null}
      {index !== null ? <Lightbox items={items} index={index} onClose={close} onPrev={prev} onNext={next} /> : null}
    </div>
  );
}

export function FaqSplit({ eyebrow, title, items }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <SectionHeading eyebrow={eyebrow} title={title} />
      </div>
      <div className="lg:col-span-8">
        <Accordion items={items} />
      </div>
    </div>
  );
}

export function ContactSection({ eyebrow, title, lead, interest, setInterest }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#0D0D12] py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-gold/12 blur-[150px]"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
            <div className="mt-8 space-y-5">
              <a href={PHONE_HREF} className="group block">
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  <Icon name="phone" className="h-3.5 w-3.5 text-gold" />
                  Call or text
                </span>
                <span className="mt-1.5 block font-heading text-[30px] font-extrabold leading-none text-gold transition-colors group-hover:text-white sm:text-[38px]">
                  {PHONE}
                </span>
              </a>
              <a href={`mailto:${EMAIL}`} className="group flex items-start gap-3">
                <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">Email</span>
                  <span className="mt-0.5 block break-all text-[15px] text-white/80 transition-colors group-hover:text-white">{EMAIL}</span>
                </span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <QuoteForm interest={interest} setInterest={setInterest} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CrossLink({ text, label, to }) {
  return (
    <Link
      to={to}
      className="card-night card-lift group flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
    >
      <p className="font-heading text-[20px] font-bold leading-snug lg:text-[26px]">{text}</p>
      <span className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-gold">
        {label}
        <Icon name="arrowRight" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

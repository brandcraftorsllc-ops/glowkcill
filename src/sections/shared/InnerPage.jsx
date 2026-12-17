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

export function PageHero({ eyebrow, title, intro, primary, secondary }) {
  return (
    <section className="relative overflow-hidden bg-night px-4 pb-14 pt-[120px] sm:px-6 md:pb-20 md:pt-[156px]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-20 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-[380px] w-[380px] rounded-full bg-neon-blue/10 blur-[130px]" />
      <div className="relative mx-auto max-w-[1240px]">
        <Reveal as="p" {...mount(0, 10)} className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[13px]">
          {eyebrow}
        </Reveal>
        <Reveal
          as="h1"
          {...mount(0.1)}
          className="mt-4 max-w-[22ch] font-heading text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[46px] lg:text-[60px]"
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
    </section>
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
        <div className={`mt-10 grid gap-4 sm:gap-5 ${columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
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

export function GalleryGrid({ eyebrow, title, items: allItems, columns = 3, limit }) {
  const items = limit ? allItems.slice(0, limit) : allItems;
  const [index, setIndex] = useState(null);
  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i === 0 ? items.length - 1 : i - 1)), [items.length]);
  const next = useCallback(() => setIndex((i) => (i === items.length - 1 ? 0 : i + 1)), [items.length]);
  return (
    <div>
      <SectionHeading eyebrow={eyebrow} title={title} />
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

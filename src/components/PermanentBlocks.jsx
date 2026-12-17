import { useEffect, useState } from 'react';
import Icon from './Icons';
import Collapse from './Collapse';
import Reveal, { fromState } from './Reveal';
import { permanent } from '../data/site';

/** Wide card with the color swatches and photo. */
export function ColorsBlock({ block }) {
  return (
    <Reveal initial={fromState({ y: 32 })} duration={0.6} delay={0.2} className="card-night card-lift p-5 sm:col-span-2 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2 sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold text-night shadow-[0_0_24px_-4px_rgba(247,182,58,0.7)]">
              <Icon name="palette" className="h-5 w-5" />
            </span>
            <h3 className="font-heading text-[17px] font-bold leading-snug lg:text-[18px]">{block.title}</h3>
          </div>
          <p className="mt-4 text-[14px] leading-[1.7] text-white/65 lg:text-[15px]">{block.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {permanent.colors.map((c) => (
              <li key={c.name} className="flex items-center gap-2 rounded-full border border-white/10 bg-surface2 px-3 py-1.5">
                <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ backgroundColor: c.hex, boxShadow: `0 0 10px ${c.hex}` }} />
                <span className="text-[11px] uppercase tracking-[0.1em] text-white/60">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <img
          src={permanent.colorsImage.src}
          alt={permanent.colorsImage.alt}
          loading="lazy"
          width="1200"
          height="900"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </div>
    </Reveal>
  );
}

/** Expandable info card: always open on md+, tap to expand on phones. */
export function InfoBlock({ block }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setOpen(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (!block.text?.trim()) return null;
  return (
    <div className={`card-night card-lift h-full p-5 sm:p-6 ${open ? 'border-gold/40' : ''}`}>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-start gap-4 text-left">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
            open ? 'bg-gold text-night shadow-[0_0_24px_-4px_rgba(247,182,58,0.7)]' : 'bg-gold/10 text-gold'
          }`}
        >
          <Icon name={block.icon} className="h-5 w-5" />
        </span>
        <span className="flex-1 font-heading text-[17px] font-bold leading-snug lg:text-[18px]">{block.title}</span>
        <Icon name="plus" className={`mt-1 h-4 w-4 shrink-0 text-gold transition-transform duration-300 md:hidden ${open ? 'rotate-45' : ''}`} />
      </button>
      <Collapse open={open}>
        <p className="pt-4 text-[14px] leading-[1.7] text-white/65 lg:text-[15px]">{block.text}</p>
      </Collapse>
    </div>
  );
}

import Button from '../../components/Button';
import Icon from '../../components/Icons';
import Photo from '../../components/Photo';
import Reveal, { fromState, EASE } from '../../components/Reveal';
import { hero } from '../../data/site';

const GOLD = '#F7B63A';
const GLOW = 'drop-shadow(0 0 4px rgba(247,182,58,0.95)) drop-shadow(0 0 14px rgba(247,182,58,0.6)) drop-shadow(0 0 34px rgba(247,182,58,0.35))';

const DOTS = [
  { left: '7%', top: '20%', color: '#2147FF', size: 3, dur: 4.6, delay: 0 },
  { left: '14%', top: '34%', color: '#A31FE0', size: 2, dur: 5.4, delay: 1.2 },
  { left: '21%', top: '15%', color: '#FFD21F', size: 2, dur: 4.2, delay: 2.1 },
  { left: '28%', top: '46%', color: '#FFFFFF', size: 2, dur: 6, delay: 0.6 },
  { left: '36%', top: '12%', color: '#FF2B2B', size: 3, dur: 5, delay: 1.8 },
  { left: '45%', top: '30%', color: '#2147FF', size: 2, dur: 4.8, delay: 3 },
  { left: '56%', top: '14%', color: '#FFD21F', size: 2, dur: 5.6, delay: 0.9 },
  { left: '64%', top: '38%', color: '#A31FE0', size: 3, dur: 4.4, delay: 2.4 },
  { left: '72%', top: '19%', color: '#FFFFFF', size: 2, dur: 5.2, delay: 1.5 },
  { left: '81%', top: '32%', color: '#FF2B2B', size: 2, dur: 4.9, delay: 0.3 },
  { left: '89%', top: '16%', color: '#2147FF', size: 3, dur: 5.8, delay: 2.7 },
  { left: '93%', top: '44%', color: '#FFD21F', size: 2, dur: 4.5, delay: 1.1 },
];

const TRUST_ICONS = ['check', 'sun', 'mapPin'];

function RoofLine() {
  const path = (d, delay, dur, stroke = GOLD) => (
    <path
      className="draw"
      pathLength="1"
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
    />
  );
  return (
    <svg aria-hidden="true" viewBox="-20 -20 360 220" className="w-[210px] sm:w-[290px] lg:w-[350px] roof-neon" style={{ filter: GLOW }}>
      <defs>
        <linearGradient id="roof-neon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2147FF">
            <animate attributeName="stop-color" values="#2147FF;#A31FE0;#FF2B2B;#F7B63A;#2147FF" dur="6s" repeatCount="indefinite" begin="2s" />
          </stop>
          <stop offset="50%" stopColor="#F7B63A">
            <animate attributeName="stop-color" values="#F7B63A;#2147FF;#A31FE0;#FF2B2B;#F7B63A" dur="6s" repeatCount="indefinite" begin="2s" />
          </stop>
          <stop offset="100%" stopColor="#A31FE0">
            <animate attributeName="stop-color" values="#A31FE0;#FF2B2B;#F7B63A;#2147FF;#A31FE0" dur="6s" repeatCount="indefinite" begin="2s" />
          </stop>
        </linearGradient>
      </defs>
      <g className="roof-breathe">
        {path('M24 150 L160 36 L296 150', 0.15, 1.6, 'url(#roof-neon-grad)')}
        {path('M210 78 L210 48 L246 48 L246 108', 1.1, 0.8, 'url(#roof-neon-grad)')}
      </g>
    </svg>
  );
}

function Dots() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {DOTS.map((d, i) => (
        <span
          key={`${d.left}-${d.top}`}
          className="absolute"
          style={{ left: d.left, top: d.top, animation: `dot-drift ${14 + (i % 4) * 3}s ease-in-out ${d.delay}s infinite` }}
        >
          <span
            className="block rounded-full"
            style={{
              width: d.size,
              height: d.size,
              backgroundColor: d.color,
              boxShadow: `0 0 8px ${d.color}, 0 0 16px ${d.color}`,
              animation: `twinkle ${d.dur}s ease-in-out ${d.delay}s infinite`,
            }}
          />
        </span>
      ))}
    </div>
  );
}

const enter = (delay) => ({ onMount: true, initial: fromState({ y: 16 }), duration: 0.6, delay, ease: EASE.out });

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-night px-4 pb-20 pt-28 text-center sm:px-6">
      <Photo item={hero.photo} alt="" eager sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <div aria-hidden="true" className="hero-shade pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 48% at 50% 44%, rgba(33,71,255,0.22) 0%, rgba(33,71,255,0.07) 42%, rgba(8,8,10,0) 72%)',
        }}
      />
      <Dots />
      <div className="relative z-10 flex w-full max-w-[820px] flex-col items-center">
        <RoofLine />
        <Reveal
          as="h1"
          {...enter(0.5)}
          className="mt-7 font-heading text-[42px] font-extrabold leading-[1.04] tracking-[-0.02em] sm:text-[58px] lg:text-[82px]"
        >
          {hero.headline} <span className="glow-flicker neon-glow-word">{hero.glowWord}</span>
        </Reveal>
        <Reveal as="p" {...enter(0.62)} className="mt-2 font-script text-[30px] leading-none text-white/90 md:text-[38px]">
          {hero.kicker}
        </Reveal>
        <Reveal as="p" {...enter(0.78)} className="mt-6 max-w-[52ch] text-[16px] leading-[1.65] text-white/85 lg:text-[18px]">
          {hero.subline}
        </Reveal>
        <Reveal {...enter(0.9)} className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Button href={hero.primary.href} size="lg" className="w-full sm:w-auto">
            {hero.primary.label}
          </Button>
          <Button href={hero.secondary.href} variant="ghost" size="lg" className="w-full sm:w-auto">
            {hero.secondary.label}
          </Button>
        </Reveal>
        <Reveal
          as="ul"
          {...enter(1.02)}
          className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[13px] text-white/75 sm:text-[14px]"
        >
          {hero.trust.map((t, i) => (
            <li key={t} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden="true" className="mr-3 hidden h-3 w-px bg-white/20 sm:block" /> : null}
              <Icon name={TRUST_ICONS[i] || 'check'} className="h-4 w-4 text-gold" />
              {t}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

import Reveal, { EASE } from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';

const GRID = {
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
  5: 'md:grid-cols-2 lg:grid-cols-5',
};

/** Numbered process with the drawn neon line and outlined digits that fill with gold. */
export default function StepsBlock({ eyebrow, title, steps }) {
  const cols = GRID[steps.length] || GRID[3];
  return (
    <div>
      {title ? <SectionHeading eyebrow={eyebrow} title={title} /> : null}
      <div className={`relative ${title ? 'mt-12' : ''}`}>
        {steps.length <= 3 ? (
          <div aria-hidden="true" className="absolute left-0 right-0 top-[46px] hidden md:block">
            <Reveal
              className="h-px origin-left bg-gradient-to-r from-neon-blue via-neon-purple to-gold"
              initial={{ transform: 'scaleX(0)' }}
              animate={{ transform: 'scaleX(1)' }}
              duration={1.2}
              ease={EASE.inOut}
              style={{ boxShadow: '0 0 12px rgba(163,31,224,0.5)' }}
            />
          </div>
        ) : null}
        <div className={`grid gap-10 ${cols} md:gap-8`}>
          {steps.map((s, i) => (
            <div key={s.title} className="relative pl-14 md:pl-0">
              <span aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-gold/50 to-transparent md:hidden" />
              <Reveal
                as="span"
                aria-hidden="true"
                className="block font-heading text-[64px] font-extrabold leading-none lg:text-[96px]"
                style={{ WebkitTextStroke: '1.5px #F7B63A' }}
                initial={{ color: 'rgba(247,182,58,0)', textShadow: '0 0 0 rgba(247,182,58,0)' }}
                animate={{ color: '#F7B63A', textShadow: '0 0 26px rgba(247,182,58,0.45)' }}
                duration={0.6}
                delay={0.3 + i * 0.25}
              >
                {String(i + 1).padStart(2, '0')}
              </Reveal>
              <h3 className="mt-4 font-heading text-[19px] font-bold leading-snug lg:text-[22px]">{s.title}</h3>
              <p className="mt-2 max-w-[34ch] text-[15px] leading-[1.7] text-white/65">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

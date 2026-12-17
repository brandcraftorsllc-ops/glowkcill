import { useInView } from '../hooks/useInView';
import { EASE } from './Reveal';

/** Eyebrow + H2 whose words rise in one by one (0.06s stagger) + optional lead. */
export default function SectionHeading({ eyebrow, title, lead, align = 'left', className = '', as: H = 'h2' }) {
  const [ref, inView] = useInView({ margin: '-80px' });
  const words = title.split(' ');
  return (
    <div className={`flex flex-col ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} ${className}`}>
      {eyebrow ? (
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[13px]">{eyebrow}</p>
      ) : null}
      <H
        ref={ref}
        aria-label={title}
        className="max-w-[20ch] font-heading text-[32px] font-extrabold leading-[1.08] tracking-[-0.015em] md:text-[44px] lg:text-[56px]"
      >
        {words.map((w, i) => (
          <span
            key={`${w}-${i}`}
            aria-hidden="true"
            className="inline-block reveal"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(16px)',
              transition: `opacity 0.5s ${EASE.out} ${i * 0.06}s, transform 0.5s ${EASE.out} ${i * 0.06}s`,
            }}
          >
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </H>
      {lead ? <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.65] text-white/75 lg:text-[18px]">{lead}</p> : null}
    </div>
  );
}

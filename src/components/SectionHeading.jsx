import { useInView } from '../hooks/useInView';
import { EASE } from './Reveal';

/** `sentence` is a smaller size for headings written as full sentences or questions. */
const SIZES = {
  display: 'max-w-[20ch] text-[32px] md:text-[44px] lg:text-[56px]',
  sentence: 'max-w-[28ch] text-[27px] md:text-[34px] lg:text-[40px]',
};

/** Eyebrow + H2 whose words rise in one by one (0.06s stagger) + optional lead. */
export default function SectionHeading({ eyebrow, title, lead, align = 'left', className = '', as: H = 'h2', size = 'sentence' }) {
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
        className={`font-heading font-extrabold leading-[1.12] tracking-[-0.015em] ${SIZES[size]}`}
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

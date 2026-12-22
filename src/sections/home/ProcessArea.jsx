import { Link } from 'react-router-dom';
import Icon from '../../components/Icons';
import SectionHeading from '../../components/SectionHeading';
import { useInView } from '../../hooks/useInView';
import { homeSteps, serviceArea } from '../../data/site';

/** Three one-line steps. The full numbered process is only on /process. */
export function HomeProcess() {
  return (
    <section id="process" className="bg-night py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading title={homeSteps.title} />
        <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
          {homeSteps.steps.map((s) => (
            <li key={s.title} className="border-t border-gold/40 pt-5">
              <h3 className="font-heading text-[18px] font-bold leading-snug lg:text-[21px]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-white/65">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold text-gold">
          <Link to="/process" className="inline-flex items-center gap-2 transition-colors hover:text-white">
            {homeSteps.link}
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
          <Link to="/faq" className="inline-flex items-center gap-2 transition-colors hover:text-white">
            Common questions
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}

export function ServiceArea({ note = false }) {
  const [ref, inView] = useInView({ margin: '-60px' });
  return (
    <section className="relative overflow-hidden bg-surface py-16 md:py-24 lg:py-32">
      <div aria-hidden="true" className="dots-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading eyebrow={serviceArea.eyebrow} title={serviceArea.title} />
        <ul ref={ref} className="mt-9 flex flex-wrap gap-2.5">
          {serviceArea.cities.map((c, i) => (
            <li
              key={c}
              className="reveal rounded-full border border-white/12 bg-night/60 px-4 py-2.5 text-[13px] font-medium text-white/80 transition-colors hover:border-gold hover:text-white sm:text-[14px]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'scale(0.9)',
                transition: `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s, color .15s, border-color .15s`,
              }}
            >
              {c}
            </li>
          ))}
        </ul>
        {note ? <p className="mt-5 text-[14px] text-white/50">{serviceArea.note}</p> : null}
      </div>
    </section>
  );
}

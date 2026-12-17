import Accordion from '../../components/Accordion';
import SectionHeading from '../../components/SectionHeading';
import StepsBlock from '../shared/StepsBlock';
import { useInView } from '../../hooks/useInView';
import { steps, serviceArea, faqIntro, homeFaq } from '../../data/site';

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-night py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <StepsBlock {...steps} />
      </div>
    </section>
  );
}

export function ServiceArea() {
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
        <p className="mt-5 text-[14px] text-white/50">{serviceArea.note}</p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-night py-16 md:py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <SectionHeading eyebrow={faqIntro.eyebrow} title={faqIntro.title} />
            <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.7] text-white/60">{faqIntro.text}</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Accordion items={homeFaq} bordered />
        </div>
      </div>
    </section>
  );
}

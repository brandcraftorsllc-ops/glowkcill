import { Link } from 'react-router-dom';
import Icon from '../../components/Icons';
import Photo, { ExampleNote } from '../../components/Photo';
import Reveal, { fromState, EASE } from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { photo } from '../../data/media';
import { services } from '../../data/site';

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-night py-16 md:py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-neon-blue/12 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-neon-red/10 blur-[130px]" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading eyebrow={services.eyebrow} title={services.title} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:gap-8">
          {services.cards.map((c, i) => (
            <Reveal
              as="article"
              key={c.id}
              initial={fromState({ y: 28 })}
              duration={0.7}
              delay={i * 0.1}
              ease={EASE.expo}
              className="card-night card-lift group relative overflow-hidden"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r ${
                  c.accent === 'blue' ? 'from-neon-blue to-neon-purple' : 'from-gold to-neon-yellow'
                }`}
              />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Photo
                  item={c.photo}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 sm:p-8">
                {photo(c.photo).isExample ? <ExampleNote className="mb-3" /> : null}
                <h3 className="font-heading text-[21px] font-bold leading-[1.2] lg:text-[26px]">{c.title}</h3>
                <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.65] text-white/70">{c.text}</p>
                <Link
                  to={c.to}
                  className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-gold transition-colors hover:text-white"
                >
                  {c.cta}
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

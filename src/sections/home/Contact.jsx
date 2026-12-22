import Button from '../../components/Button';
import Icon from '../../components/Icons';
import QuoteForm from '../../components/QuoteForm';
import Reveal, { fromState } from '../../components/Reveal';
import { contact, PHONE, PHONE_HREF, EMAIL, FACEBOOK, HOURS, SERVICE_AREA } from '../../data/site';

export default function Contact({ initialService = '' }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#0D0D12] pb-16 pt-[120px] md:pb-24 md:pt-[156px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[180px]">
        <svg viewBox="0 0 1200 180" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0 150 L300 40 L470 150 L560 110 L560 50 L640 50 L640 88 L700 118 L1200 150"
            fill="none"
            stroke="#F7B63A"
            strokeOpacity="0.2"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-gold/12 blur-[150px]"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="max-w-[720px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[13px]">{contact.eyebrow}</p>
          <p className="mt-4 font-script text-[36px] leading-none text-white text-glow-white lg:text-[56px]">{contact.script}</p>
          <Reveal
            as="h1"
            initial={fromState({ y: 20 })}
            duration={0.7}
            className="mt-3 font-heading text-[32px] font-extrabold leading-[1.08] tracking-[-0.015em] md:text-[44px] lg:text-[56px]"
          >
            {contact.title}
          </Reveal>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal initial={fromState({ y: 28 })} duration={0.7} className="order-2 lg:order-1 lg:col-span-7">
            <QuoteForm initialService={initialService} />
          </Reveal>
          <div className="order-1 flex flex-col gap-5 lg:order-2 lg:col-span-5">
            <a href={PHONE_HREF} className="group block">
              <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                <Icon name="phone" className="h-3.5 w-3.5 text-gold" />
                Call or text
              </span>
              <span className="mt-1.5 block font-heading text-[32px] font-extrabold leading-none text-gold transition-colors group-hover:text-white sm:text-[40px]">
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
            <Button href={FACEBOOK} target="_blank" rel="noreferrer" size="md" className="w-full sm:w-auto">
              <Icon name="facebook" className="h-4 w-4" />
              Message us on Facebook
            </Button>
            <div className="flex items-start gap-3 border-t border-white/10 pt-5">
              <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <p className="text-[14px] leading-[1.7] text-white/60">
                GlowOKC Illuminations serves the {SERVICE_AREA}.
              </p>
            </div>
            {HOURS ? (
              <div className="flex items-start gap-3">
                <Icon name="sun" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <p className="text-[14px] leading-[1.7] text-white/60">Hours: {HOURS}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

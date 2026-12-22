import QuoteForm from '../../components/QuoteForm';
import SectionHeading from '../../components/SectionHeading';
import { homeQuote, PHONE, PHONE_HREF } from '../../data/site';

/** Short quote form for the home page: name, phone and service. */
export default function ShortQuote() {
  return (
    <section id="contact" className="bg-[#0D0D12] py-16 md:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading title={homeQuote.title} lead={homeQuote.text} />
          <p className="mt-6 text-[15px] text-white/70">
            Rather talk now?{' '}
            <a href={PHONE_HREF} className="font-semibold text-gold transition-colors hover:text-white">
              {PHONE}
            </a>
          </p>
        </div>
        <div className="lg:col-span-7">
          <QuoteForm short />
        </div>
      </div>
    </section>
  );
}

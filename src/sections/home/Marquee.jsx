import { marquee } from '../../data/site';

function Row({ hidden }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marquee.map((item) => (
        <span key={item} className="flex items-center whitespace-nowrap">
          <span className="px-5 text-[11px] font-medium uppercase tracking-[0.24em] text-white/45 sm:text-[12px]">{item}</span>
          <span aria-hidden="true" className="text-[11px] text-gold">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="group relative overflow-hidden border-y border-white/5 bg-[#0b0b0e] py-3.5">
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

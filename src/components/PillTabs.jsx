import { useLayoutEffect, useRef, useState } from 'react';

/** Filter pills with a gold indicator that slides to the active tab. `tabs`: [{ id, label }] */
export default function PillTabs({ tabs, value, onChange, label }) {
  const wrapRef = useRef(null);
  const [pill, setPill] = useState(null);

  useLayoutEffect(() => {
    const measure = () => {
      const btn = wrapRef.current?.querySelector(`[data-id="${value}"]`);
      if (btn) setPill({ left: btn.offsetLeft, top: btn.offsetTop, width: btn.offsetWidth, height: btn.offsetHeight });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [value]);

  return (
    <div ref={wrapRef} className="relative flex flex-wrap gap-2" role="group" aria-label={label}>
      {pill ? (
        <span aria-hidden="true" className="gold-btn absolute rounded-full" style={{ ...pill, transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)' }} />
      ) : null}
      {tabs.map((t) => {
        const active = value === t.id;
        return (
          <button
            key={t.id}
            data-id={t.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(t.id)}
            className={`relative rounded-full px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] transition-colors ${
              active ? 'text-night' : 'text-white/60 hover:text-white'
            }`}
          >
            {!active ? <span className="absolute inset-0 rounded-full border border-white/12" /> : null}
            <span className="relative">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

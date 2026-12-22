import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from './Icons';
import { PHONE_HREF } from '../data/site';

/** Floating "Call" pill on phones; hides while the quote form or the CTA band is visible. */
export default function MobileCallButton() {
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const el = document.querySelector('#contact, #cta');
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div
      className={`fixed bottom-0 right-0 z-40 p-4 transition-all duration-300 sm:hidden ${
        hidden ? 'pointer-events-none translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
      }`}
      style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
    >
      <a
        href={PHONE_HREF}
        tabIndex={hidden ? -1 : undefined}
        className="gold-btn call-pulse flex h-14 items-center gap-2 rounded-full pl-5 pr-6 text-[15px] font-semibold text-night shadow-[0_10px_30px_-8px_rgba(247,182,58,0.7)]"
      >
        <Icon name="phone" className="h-5 w-5" />
        Call
      </a>
    </div>
  );
}

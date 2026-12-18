import { Link, useLocation } from 'react-router-dom';
import Icon from './Icons';
import { NAV_PAGES, SERVICE_PAGES, PHONE, PHONE_HREF, EMAIL, FACEBOOK, SERVICE_AREA, footer } from '../data/site';

const LINK = 'text-[14px] text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline';
const HEAD = 'text-[11px] font-semibold uppercase tracking-[0.24em] text-gold';

export function NeonStrip({ className = '' }) {
  return <div aria-hidden="true" className={`neon-strip h-[2px] w-full ${className}`} />;
}

export default function Footer() {
  const { pathname } = useLocation();
  const href = (h) => (pathname === '/' ? h : `/${h}`);
  const links = [{ label: 'Services', href: '#services' }, ...SERVICE_PAGES, ...NAV_PAGES];

  return (
    <footer className="bg-night">
      <NeonStrip />
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src="/images/logo.png"
              alt="Glow OKC Illuminations logo"
              className="h-[120px] w-auto drop-shadow-[0_0_25px_rgba(247,182,58,0.25)]"
              width="1254"
              height="1254"
              loading="lazy"
            />
            <p className="mt-4 max-w-[40ch] text-[14px] leading-[1.65] text-white/60">{footer.blurb}</p>
          </div>
          <div className="lg:col-span-2">
            <h2 className={HEAD}>Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {links.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} className={LINK}>
                      {l.label}
                    </Link>
                  ) : (
                    <a href={href(l.href)} className={LINK}>
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h2 className={HEAD}>Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={PHONE_HREF} className="flex items-center gap-2.5 text-[15px] font-semibold text-white transition-colors hover:text-gold">
                  <Icon name="phone" className="h-4 w-4 text-gold" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-2.5 break-all text-[14px] text-white/70 transition-colors hover:text-white"
                >
                  <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-[14px] text-white/70 transition-colors hover:text-white"
                >
                  <Icon name="facebook" className="h-4 w-4 text-gold" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h2 className={HEAD}>Service area</h2>
            <p className="mt-4 text-[14px] leading-[1.65] text-white/70">{SERVICE_AREA}</p>
            <p className="mt-2 text-[13px] leading-[1.65] text-white/45">
              Christmas, permanent, commercial and landscape lighting for homes and businesses across the metro.
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-[12px] text-white/45">© 2026 Glow OKC Illuminations.</p>
        </div>
      </div>
    </footer>
  );
}

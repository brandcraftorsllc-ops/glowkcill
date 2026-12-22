import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icons';
import { NAV_PAGES, SERVICE_PAGES, PHONE, PHONE_HREF } from '../data/site';

/** Where "Free Quote" goes: the form on this page if there is one, otherwise Contact with this page's service selected. */
function quoteLink(pathname) {
  if (pathname === '/' || pathname === '/contact') return '#contact';
  const service = pathname.match(/^\/(christmas|permanent|commercial|landscape)-lighting$/)?.[1];
  return service ? `/contact?service=${service}` : '/contact';
}

const NAV_LINK =
  'group relative py-2 text-[12px] font-medium uppercase tracking-[0.1em] text-white/70 transition-colors hover:text-white';
const UNDERLINE = 'absolute -bottom-0.5 left-1/2 h-[1.5px] -translate-x-1/2 bg-gold transition-all duration-200';

function ServicesDropdown() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        onFocus={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 ${NAV_LINK}`}
      >
        Services
        <Icon name="chevronDown" className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180 text-gold' : ''}`} />
        <span className={`${UNDERLINE} ${open ? 'w-full' : 'w-0 group-hover:w-full'}`} />
      </button>
      <div
        className={`absolute left-1/2 top-full z-50 w-[240px] -translate-x-1/2 pt-3 transition-all duration-200 ${
          open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
        }`}
      >
        <div className="card-night p-2">
          {SERVICE_PAGES.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              onClick={() => setOpen(false)}
              onBlur={(e) => !e.currentTarget.parentElement.contains(e.relatedTarget) && setOpen(false)}
              className="block rounded-xl px-4 py-3 font-heading text-[14px] font-semibold text-white/85 transition-colors hover:bg-gold/10 hover:text-gold"
            >
              {p.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileServices({ onNavigate }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 font-heading text-[28px] font-bold leading-tight text-white transition-colors hover:text-gold"
      >
        Services
        <Icon name="chevronDown" className={`h-6 w-6 text-gold transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? (
        <div className="space-y-1 pb-3 pl-1">
          {SERVICE_PAGES.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              onClick={onNavigate}
              className="block rounded-xl px-4 py-3 font-heading text-[18px] font-semibold text-white/85 transition-colors hover:bg-gold/10 hover:text-gold"
            >
              {p.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const quote = quoteLink(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`header-enter fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? 'border-b border-white/10 bg-[rgba(8,8,10,0.85)] backdrop-blur-[14px]' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6">
          {isHome ? (
            <a href="#top" className="flex shrink-0 items-center" aria-label="GlowOKC Illuminations home">
              <img src="/images/lockup.png" alt="GlowOKC Illuminations" className="h-9 w-auto sm:h-11" width="1175" height="705" />
            </a>
          ) : (
            <Link to="/" className="flex shrink-0 items-center" aria-label="GlowOKC Illuminations home">
              <img src="/images/lockup.png" alt="GlowOKC Illuminations" className="h-9 w-auto sm:h-11" width="1175" height="705" />
            </Link>
          )}

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
            <ServicesDropdown />
            {NAV_PAGES.map((s) => (
              <Link key={s.to} to={s.to} className={NAV_LINK} aria-current={pathname === s.to ? 'page' : undefined}>
                {s.label}
                <span className={`${UNDERLINE} ${pathname === s.to ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to={quote}
              className="gold-btn hidden items-center rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-[0.04em] text-night shadow-[0_10px_30px_-12px_rgba(247,182,58,0.7)] transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
            >
              Free Quote
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <Icon name="menu" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] flex flex-col bg-night transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <div className="flex h-[72px] items-center justify-between px-4 sm:px-6">
          <img src="/images/lockup.png" alt="GlowOKC Illuminations" className="h-9 w-auto" width="1175" height="705" />
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white"
          >
            <Icon name="x" className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 pt-6" aria-label="Mobile">
          <MobileServices onNavigate={close} />
          {NAV_PAGES.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              onClick={close}
              aria-current={pathname === s.to ? 'page' : undefined}
              className={`border-b border-white/5 py-4 font-heading text-[28px] font-bold leading-tight transition-colors hover:text-gold ${
                pathname === s.to ? 'text-gold' : 'text-white'
              }`}
            >
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-3 px-6 pb-8 pt-6">
          <a href={PHONE_HREF} className="flex items-center gap-3 text-[18px] font-semibold text-white">
            <Icon name="phone" className="h-5 w-5 text-gold" />
            {PHONE}
          </a>
          <Link
            to={quote}
            onClick={close}
            className="gold-btn flex w-full items-center justify-center rounded-full px-6 py-4 text-[15px] font-semibold tracking-[0.04em] text-night"
          >
            Free Quote
          </Link>
        </div>
      </div>
    </>
  );
}

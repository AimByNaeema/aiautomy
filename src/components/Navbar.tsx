import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES, serviceHref } from '../data/services';
import { SITE } from '../data/site';

export const Logo: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <span className="flex items-center gap-2.5">
    <span className="relative grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-[#2a3246] to-[#0b0f18] border border-white/10 overflow-hidden">
      <span className="absolute h-3.5 w-3.5 rounded-full bg-orange-500 shadow-[0_0_18px_rgba(255,107,31,0.9)]" />
      <span className="absolute inset-[5px] rounded-full border border-orange-400/40" />
    </span>
    <span className="leading-none">
      <span className="font-display text-[1.15rem] font-semibold tracking-tight text-[var(--color-ivory)]">
        AI<span className="text-orange-400">AUTOMY</span>
      </span>
      {!compact && (
        <span className="hidden sm:block text-[9.5px] font-mono uppercase tracking-[0.22em] text-[var(--color-ivory-dim)] mt-1">
          AI · Web &amp; 3D Studio
        </span>
      )}
    </span>
  </span>
);

const NAV = [
  { name: 'Services', href: '/services', mega: true },
  { name: 'AI Agents', href: '/ai-agents' },
  { name: 'Web & 3D', href: '/web-development' },
  { name: 'Industries', href: '/industries' },
  { name: 'Projects', href: '/projects' },
  { name: 'Process', href: '/how-it-works' },
  { name: 'About', href: '/about' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact', href: '/contact' },
];

interface NavbarProps {
  onOpenGetStarted?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const location = useLocation();

  const progressRef = React.useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty('--p', String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
  }, [location.pathname, location.search]);

  // Lock scroll and support Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) => location.pathname === href || location.pathname.startsWith(`${href}/`);

  return (
    <header
      id="main-navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-[rgba(5,7,12,0.82)] backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
        <div ref={progressRef} className="scroll-progress h-full w-full bg-gradient-to-r from-orange-500 via-orange-300 to-blue-400 opacity-80" />
      </div>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] btn-primary">
        Skip to content
      </a>
      <div className="container-x flex items-center justify-between h-[72px] gap-6">
        <Link to="/" id="brand-logo-link" aria-label="AIAUTOMY home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
          {NAV.map((item) =>
            item.mega ? (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <div className="flex items-center">
                  <NavLink
                    to={item.href}
                    className={`px-3 py-2 text-[13.5px] font-medium rounded-full transition-colors ${
                      isActive(item.href) ? 'text-white' : 'text-[var(--color-ivory-dim)] hover:text-white'
                    }`}
                  >
                    {item.name}
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Show all services"
                    aria-expanded={megaOpen}
                    aria-controls="services-mega"
                    onClick={() => setMegaOpen((v) => !v)}
                    className="-ml-1.5 p-1.5 text-[var(--color-ivory-dim)] hover:text-white rounded-full"
                  >
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <div
                  id="services-mega"
                  className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-200 ${
                    megaOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
                  }`}
                >
                  <div className="w-[720px] rounded-3xl surface backdrop-blur-xl p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] grid grid-cols-2 gap-1">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        to={serviceHref(s)}
                        className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-white/[0.04] focus:bg-white/[0.05]"
                        onFocus={() => setMegaOpen(true)}
                      >
                        <span className="font-mono text-[11px] text-orange-400 pt-0.5">{s.number}</span>
                        <span>
                          <span className="block text-sm font-semibold text-[var(--color-ivory)] group-hover:text-white">{s.title}</span>
                          <span className="block text-xs text-[var(--color-ivory-dim)] mt-0.5 line-clamp-1">{s.tagline}</span>
                        </span>
                      </Link>
                    ))}
                    <Link to="/services" className="col-span-2 mt-1 flex items-center justify-between rounded-2xl px-4 py-3 bg-orange-500/10 border border-orange-400/20 text-sm text-orange-200 hover:bg-orange-500/15">
                      Explore the full services ecosystem <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.name}
                to={item.href}
                className={`px-3 py-2 text-[13.5px] font-medium rounded-full transition-colors ${
                  isActive(item.href) ? 'text-white' : 'text-[var(--color-ivory-dim)] hover:text-white'
                }`}
              >
                {item.name}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact" id="btn-nav-start-project" className="hidden sm:inline-flex btn-primary !py-2.5 !px-5 !text-sm">
            Start a Project <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            id="btn-mobile-menu-toggle"
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden grid place-items-center h-11 w-11 rounded-full border border-white/10 text-[var(--color-ivory)] hover:bg-white/5"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-drawer"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-drawer"
        className={`xl:hidden fixed inset-x-0 top-[72px] h-[calc(100dvh-72px)] bg-[var(--color-ink)] overflow-y-auto transition-[opacity,visibility] duration-200 ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation" className="container-x py-8 flex flex-col min-h-full">
          <ul className="space-y-1">
            {[{ name: 'Home', href: '/' }, ...NAV].map((item, i) => (
              <li key={item.name}>
                <Link
                  to={item.href}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center justify-between py-3.5 border-b border-white/[0.06] font-display text-[1.9rem] leading-none ${
                    (item.href === '/' ? location.pathname === '/' : isActive(item.href)) ? 'text-orange-400' : 'text-[var(--color-ivory)]'
                  }`}
                >
                  <span>
                    <span className="font-mono text-[11px] text-[var(--color-ivory-dim)] mr-3 align-middle">{String(i + 1).padStart(2, '0')}</span>
                    {item.name}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[var(--color-ivory-dim)]" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-10 space-y-4">
            <Link to="/contact" tabIndex={open ? 0 : -1} className="btn-primary w-full">
              Start a Project <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`mailto:${SITE.email}`} tabIndex={open ? 0 : -1} className="block text-center text-sm text-[var(--color-ivory-dim)] font-mono">
              {SITE.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { useCanRun3D } from '../../hooks/useCanRun3D';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Globe2, Workflow, TrendingUp, Database, Megaphone } from 'lucide-react';

const IntelligenceCore = lazy(() => import('../three/IntelligenceCore'));

/** Splits text into words that rise in one after another (CSS: .word-rise). */
const Words: React.FC<{ text: string; start?: number }> = ({ text, start = 0 }) => (
  <>
    {text.split(' ').map((w, i) => (
      <React.Fragment key={i}>
        <span className="wr">
          <span className="wr-i" style={{ '--i': start + i } as React.CSSProperties}>{w}</span>
        </span>{' '}
      </React.Fragment>
    ))}
  </>
);

/**
 * Pointer + scroll parallax for the hero. Writes CSS variables on the section
 * (no React re-renders): --px/--py in [-1, 1] from the pointer, --mx/--my as
 * the pointer's position inside the hero (for the cursor spotlight) and --sy
 * in [0, 1] from scroll progress through the hero.
 */
function useHeroParallax(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let px = 0, py = 0, tx = 0, ty = 0;
    // Cursor spotlight position, in px inside the hero.
    let mx = 0, my = 0, mtx = 0, mty = 0, spotStarted = false;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (fine) el.dataset.pointer = 'fine';
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      const r = el.getBoundingClientRect();
      mtx = e.clientX - r.left;
      mty = e.clientY - r.top;
      if (!spotStarted) { mx = mtx; my = mty; spotStarted = true; }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const tick = () => {
      raf = 0;
      px += (tx - px) * 0.2; py += (ty - py) * 0.2;
      mx += (mtx - mx) * 0.25; my += (mty - my) * 0.25;
      const sy = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight || 1)));
      el.style.setProperty('--px', px.toFixed(4));
      el.style.setProperty('--py', py.toFixed(4));
      el.style.setProperty('--sy', sy.toFixed(4));
      if (spotStarted) {
        el.style.setProperty('--mx', `${mx.toFixed(1)}px`);
        el.style.setProperty('--my', `${my.toFixed(1)}px`);
      }
      if (Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002 || Math.abs(mtx - mx) > 0.5 || Math.abs(mty - my) > 0.5) raf = requestAnimationFrame(tick);
    };
    if (fine) window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    tick();
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

const StaticCore: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
    <div className="relative w-[58%] aspect-square">
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-[12%] rounded-full border border-orange-400/30 rotate-12" />
      <div className="absolute inset-[24%] rounded-full border border-blue-400/25 -rotate-6" />
      <div className="absolute inset-[34%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#3a4460,#121827_60%,#05070c)] shadow-[0_0_80px_-10px_rgba(255,107,31,0.55)]" />
      <div className="absolute inset-[45%] rounded-full bg-orange-500 blur-md opacity-80" />
    </div>
  </div>
);

// Each panel sits in its own vertical band (alternating left/right), so
// neighbours never overlap however narrow the column gets.
const PANELS = [
  { label: 'AI Agents', detail: 'Support · Sales · Research', icon: Bot, pos: 'top-[2%] left-[4%]', delay: '0s', depth: 26 },
  { label: 'Websites', detail: '3D · Web apps · Ecommerce', icon: Globe2, pos: 'top-[18%] right-[0%]', delay: '1.2s', depth: 14 },
  { label: 'Automation', detail: 'Workflows · CRM · Docs', icon: Workflow, pos: 'top-[34%] left-[0%]', delay: '2.1s', depth: 34 },
  { label: 'Growth', detail: 'Leads · Sales systems', icon: TrendingUp, pos: 'top-[50%] right-[2%]', delay: '0.6s', depth: 22 },
  { label: 'Data', detail: 'Dashboards · KPIs', icon: Database, pos: 'top-[66%] left-[6%]', delay: '1.7s', depth: 18 },
  { label: 'Marketing', detail: 'Video · SEO · Content', icon: Megaphone, pos: 'top-[82%] right-[6%]', delay: '2.6s', depth: 30 },
];

export const HeroSection: React.FC = () => {
  const canRun3D = useCanRun3D();
  const heroRef = useRef<HTMLElement | null>(null);
  useHeroParallax(heroRef);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden min-h-[100svh] flex items-center pt-28 pb-16 lg:pt-24"
    >
      {/* Ambient lighting */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-glow-a absolute -top-40 right-[-10%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(61,123,255,0.18),transparent_65%)]" />
        <div className="hero-glow-b absolute bottom-[-20%] left-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(40,80,190,0.14),transparent_65%)]" />
        <div className="hero-grid absolute inset-0 grid-backdrop opacity-60" />
        <div className="hero-spot absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--color-ink)]" />
      </div>

      <div className="container-x relative grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-6 relative z-10">
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
            </span>
            AI Agency · Web &amp; 3D Studio
          </p>
          <h1
            id="hero-title"
            className="word-rise font-display font-semibold text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[0.98] text-[var(--color-ivory)]"
            aria-label="AI chatbots, agents and websites for online stores"
          >
            <Words text="AI chatbots, agents and websites for" />
            <span className="serif-accent text-orange-400"><Words text="online stores" start={6} /></span>
          </h1>
          <p className="mt-5 font-display text-2xl md:text-3xl leading-tight text-[var(--color-ivory)]">
            We build what your business <span className="serif-accent text-orange-400">needs next.</span>
          </p>
          <p className="mt-5 max-w-xl text-lg md:text-xl leading-relaxed text-[var(--color-ivory-dim)]">
            For Shopify and Etsy store owners: AI chatbots that answer your shoppers 24/7 and product SEO that helps your listings get found. We also build premium websites and automation for any business.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link to="/contact" className="btn-primary" id="hero-cta-start">
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="btn-ghost" id="hero-cta-explore">
              Explore Our Capabilities
            </Link>
          </div>
          <dl className="mt-12 grid grid-cols-3 max-w-lg gap-6 border-t hairline pt-6">
            {[
              ['Stores', 'Shopify & Etsy focus'],
              ['Worldwide', 'Remote-first delivery'],
              ['Human', 'Oversight on every AI system'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-xl md:text-2xl text-[var(--color-ivory)]">{v}</dd>
                <dd className="text-xs text-[var(--color-ivory-dim)] mt-1 leading-snug">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual centrepiece */}
        <div className="lg:col-span-6 relative">
          <div className="hero-visual relative mx-auto aspect-square w-full max-w-[640px]">
            <div className="absolute inset-0">
              {canRun3D ? (
                <Suspense fallback={<StaticCore />}>
                  <IntelligenceCore className="absolute inset-0" />
                </Suspense>
              ) : (
                <StaticCore />
              )}
            </div>

            {/* Floating glass panels */}
            <ul className="absolute inset-0" aria-label="What the AIAUTOMY system covers">
              {PANELS.map(({ label, detail, icon: Icon, pos, delay, depth }) => (
                <li key={label} className={`hero-panel absolute ${pos}`} style={{ '--d': depth } as React.CSSProperties}>
                <div
                  className="glass rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-3 animate-float shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] transition-[border-color,background-color] duration-300 hover:border-orange-400/40 hover:bg-white/[0.07]"
                  style={{ animationDelay: delay }}
                >
                  <span className="grid place-items-center h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-orange-500/15 text-orange-300 border border-orange-400/20">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[13px] sm:text-sm font-semibold text-[var(--color-ivory)]">{label}</span>
                    <span className="hidden sm:block text-[11px] text-[var(--color-ivory-dim)] font-mono">{detail}</span>
                  </span>
                </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#capabilities"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.3em] text-[var(--color-ivory-dim)] hover:text-white"
        aria-label="Scroll to capabilities"
      >
        <span className="h-9 w-5 rounded-full border border-white/25 flex justify-center pt-1.5">
          <span className="h-1.5 w-1 rounded-full bg-orange-400 animate-scroll-dot" />
        </span>
        Scroll
      </a>
    </section>
  );
};

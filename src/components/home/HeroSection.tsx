import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Globe2, Workflow, TrendingUp, Database, Megaphone } from 'lucide-react';

const IntelligenceCore = lazy(() => import('../three/IntelligenceCore'));

/** Decide whether to run the live WebGL scene or the static fallback. */
function useCanRun3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
      const saveData = Boolean(nav.connection?.saveData);
      const lowCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency < 4;
      const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4;
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!reduced && !saveData && !lowCpu && !lowMem && gl) {
        // Defer until the browser is idle so text and CTAs paint first.
        const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
        if (w.requestIdleCallback) w.requestIdleCallback(() => setOk(true), { timeout: 1200 });
        else setTimeout(() => setOk(true), 300);
      }
    } catch {
      setOk(false);
    }
  }, []);
  return ok;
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

const PANELS = [
  { label: 'AI Agents', detail: 'Support · Sales · Research', icon: Bot, pos: 'top-[8%] left-[2%]', delay: '0s' },
  { label: 'Websites', detail: '3D · Web apps · Ecommerce', icon: Globe2, pos: 'top-[4%] right-[4%]', delay: '1.2s' },
  { label: 'Automation', detail: 'Workflows · CRM · Docs', icon: Workflow, pos: 'top-[44%] -left-[2%]', delay: '2.1s' },
  { label: 'Growth', detail: 'Leads · Sales systems', icon: TrendingUp, pos: 'top-[40%] right-[-1%]', delay: '0.6s' },
  { label: 'Data', detail: 'Dashboards · KPIs', icon: Database, pos: 'bottom-[8%] left-[8%]', delay: '1.7s' },
  { label: 'Marketing', detail: 'Video · SEO · Content', icon: Megaphone, pos: 'bottom-[4%] right-[10%]', delay: '2.6s' },
];

export const HeroSection: React.FC = () => {
  const canRun3D = useCanRun3D();

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden min-h-[100svh] flex items-center pt-28 pb-16 lg:pt-24"
    >
      {/* Ambient lighting */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(61,123,255,0.18),transparent_65%)]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(255,107,31,0.12),transparent_65%)]" />
        <div className="absolute inset-0 grid-backdrop opacity-60" />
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
            className="font-display font-semibold text-[clamp(2.75rem,7vw,6.2rem)] leading-[0.95] text-[var(--color-ivory)]"
          >
            We build what your business <span className="serif-accent text-orange-400">needs next.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg md:text-xl leading-relaxed text-[var(--color-ivory-dim)]">
            We engineer intelligent AI solutions, premium websites, automation systems and digital experiences that help businesses operate smarter and grow faster.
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
              ['10', 'Service disciplines'],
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
          <div className="relative mx-auto aspect-square w-full max-w-[640px]">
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
              {PANELS.map(({ label, detail, icon: Icon, pos, delay }) => (
                <li
                  key={label}
                  className={`absolute ${pos} glass rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-3 animate-float shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]`}
                  style={{ animationDelay: delay }}
                >
                  <span className="grid place-items-center h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-orange-500/15 text-orange-300 border border-orange-400/20">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[13px] sm:text-sm font-semibold text-[var(--color-ivory)]">{label}</span>
                    <span className="hidden sm:block text-[11px] text-[var(--color-ivory-dim)] font-mono">{detail}</span>
                  </span>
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

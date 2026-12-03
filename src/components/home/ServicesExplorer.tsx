import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Play } from 'lucide-react';
import { SERVICES, SERVICE_GROUPS, serviceHref } from '../../data/services';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { CardVideo } from '../ui/CardVideo';
import { SERVICE_VIDEO } from './ServicesGrid';

const R = 150; // node orbit radius in the 400x400 diagram
const CYCLE_MS = 6500;

export const ServicesExplorer: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState(SERVICES[1].slug);
  const active = SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];
  const activeIndex = SERVICES.indexOf(active);
  const clip = SERVICE_VIDEO[active.slug];

  // Gentle auto-tour through the services while the section is on screen.
  // Stops for good once the visitor picks a service; skipped for reduced motion.
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [touched, setTouched] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
    if (typeof IntersectionObserver === 'undefined' || !sectionRef.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);
  const touring = inView && !touched && !hovering && !reduced;
  useEffect(() => {
    if (!touring) return;
    const t = window.setTimeout(() => setActiveSlug(SERVICES[(activeIndex + 1) % SERVICES.length].slug), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [touring, activeIndex]);

  const pick = (slug: string) => { setTouched(true); setActiveSlug(slug); };

  const nodePos = (i: number) => {
    const a = (i / SERVICES.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 200 + Math.cos(a) * R, y: 200 + Math.sin(a) * R, a };
  };

  return (
    <section ref={sectionRef} id="explorer" aria-labelledby="explorer-title" className="relative py-24 md:py-32 border-y border-white/[0.06] bg-gradient-to-b from-[var(--color-midnight)]/40 via-transparent to-transparent">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services explorer"
          align="center"
          title={<span id="explorer-title">Explore how the pieces <span className="serif-accent text-orange-400">connect.</span></span>}
          intro="Select any service to see what it covers. Every capability can stand alone — or plug into the rest of your system."
          className="mb-12"
        />

        {/* Service tabs, grouped */}
        <Reveal>
          <div className="flex items-center gap-2 overflow-x-auto pb-3 -mx-1 px-1 snap-x lg:flex-wrap lg:justify-center lg:overflow-visible" role="tablist" aria-label="Services">
            {SERVICE_GROUPS.map((g, gi) => (
              <React.Fragment key={g.id}>
                {gi > 0 && <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-white/10" />}
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-ivory-dim)] mr-1">{g.label}</span>
                {SERVICES.filter((s) => s.group === g.id).map((s) => {
                  const selected = s.slug === activeSlug;
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      role="tab"
                      id={`tab-${s.slug}`}
                      aria-selected={selected}
                      aria-controls="explorer-panel"
                      onClick={() => pick(s.slug)}
                      className={`relative snap-start shrink-0 overflow-hidden inline-flex items-center gap-2 rounded-full px-4 py-2 border text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70 ${
                        selected
                          ? 'border-orange-400/60 bg-orange-500/15 text-white shadow-[0_8px_24px_-12px_rgba(255,107,31,0.9)]'
                          : 'border-white/[0.08] bg-white/[0.03] text-[var(--color-ivory-dim)] hover:text-white hover:border-white/20'
                      }`}
                    >
                      <span className={`font-mono text-[11px] ${selected ? 'text-orange-300' : ''}`}>{s.number}</span>
                      <span className="whitespace-nowrap font-medium">{s.shortTitle}</span>
                      {selected && touring && (
                        <span key={active.slug} aria-hidden className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-orange-400" style={{ animation: `tour-progress ${CYCLE_MS}ms linear both` }} />
                      )}
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </Reveal>

        {/* One balanced stage: diagram + detail */}
        <Reveal delay={80}>
          <div
            className="relative mt-8 overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-br from-[var(--color-graphite)]/70 via-[var(--color-ink)]/80 to-[var(--color-midnight)]/70 backdrop-blur-sm"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <div aria-hidden className="pointer-events-none absolute -left-32 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,31,0.14),transparent_65%)] animate-aurora" />
            <div className="relative grid lg:grid-cols-12 items-center">
              {/* System diagram */}
              <div className="hidden md:block lg:col-span-5 p-8 lg:p-10">
                <div className="relative aspect-square max-w-[440px] mx-auto">
                  <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden>
                    <defs>
                      <radialGradient id="ex-core" cx="40%" cy="35%" r="70%">
                        <stop offset="0%" stopColor="#4a3020" />
                        <stop offset="55%" stopColor="#1a1410" />
                        <stop offset="100%" stopColor="#05070c" />
                      </radialGradient>
                      <radialGradient id="ex-halo">
                        <stop offset="0%" stopColor="rgba(255,107,31,0.35)" />
                        <stop offset="100%" stopColor="rgba(255,107,31,0)" />
                      </radialGradient>
                    </defs>
                    <circle cx="200" cy="200" r="120" fill="url(#ex-halo)" />
                    <g className="origin-center animate-[spin_60s_linear_infinite] motion-reduce:animate-none" style={{ transformOrigin: '200px 200px' }}>
                      <circle cx="200" cy="200" r={R + 22} fill="none" stroke="rgba(255,138,61,0.18)" strokeDasharray="1 9" strokeLinecap="round" strokeWidth="2" />
                    </g>
                    <circle cx="200" cy="200" r={R} fill="none" stroke="rgba(243,238,228,0.10)" />
                    <circle cx="200" cy="200" r={R - 50} fill="none" stroke="rgba(61,123,255,0.16)" strokeDasharray="2 6" />
                    {SERVICES.map((s, i) => {
                      const p = nodePos(i);
                      const on = i === activeIndex;
                      return (
                        <line key={`l-${s.slug}`} x1="200" y1="200" x2={p.x} y2={p.y}
                          stroke={on ? '#ff6b1f' : 'rgba(243,238,228,0.08)'} strokeWidth={on ? 2 : 1} className={on ? 'animate-dash' : ''} />
                      );
                    })}
                    {/* pulse travelling to the active node */}
                    {(() => {
                      const p = nodePos(activeIndex);
                      return (
                        <circle key={active.slug} r="4" fill="#ffb27a" className="motion-reduce:hidden">
                          <animate attributeName="cx" values={`200;${p.x}`} dur="1.6s" repeatCount="indefinite" />
                          <animate attributeName="cy" values={`200;${p.y}`} dur="1.6s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite" />
                        </circle>
                      );
                    })()}
                    <circle cx="200" cy="200" r="58" fill="url(#ex-core)" stroke="rgba(255,107,31,0.55)" />
                    <circle cx="200" cy="200" r="58" fill="none" stroke="rgba(255,107,31,0.35)" className="motion-reduce:hidden">
                      <animate attributeName="r" values="58;78" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.8;0" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                  </svg>
                  {/* core label */}
                  <div key={active.slug} className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center animate-panel-in">
                    <p className="font-mono text-[10px] tracking-[0.2em] text-orange-300">{active.number}</p>
                    <p className="mt-0.5 max-w-[96px] text-[12px] font-semibold leading-tight text-white">{active.shortTitle}</p>
                  </div>
                  {SERVICES.map((s, i) => {
                    const p = nodePos(i);
                    const on = i === activeIndex;
                    const right = Math.cos(p.a) > 0.15;
                    const left = Math.cos(p.a) < -0.15;
                    return (
                      <button
                        key={s.slug}
                        type="button"
                        onClick={() => pick(s.slug)}
                        aria-label={`Select ${s.title}`}
                        tabIndex={-1}
                        className="group/node absolute -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%` }}
                      >
                        <span className={`grid place-items-center rounded-full font-mono text-[11px] transition-all duration-300 ${
                          on
                            ? 'h-12 w-12 bg-orange-500 text-[#0b0d12] shadow-[0_0_34px_rgba(255,107,31,0.7)]'
                            : 'h-10 w-10 bg-[var(--color-graphite)] border border-white/10 text-[var(--color-ivory-dim)] group-hover/node:border-orange-400/60 group-hover/node:text-white'
                        }`}>
                          {s.number}
                        </span>
                        <span className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-[11px] text-white backdrop-blur transition-opacity duration-300 ${
                          right ? 'left-full ml-2' : left ? 'right-full mr-2' : 'left-1/2 -translate-x-1/2 top-full mt-2 translate-y-0'
                        } ${on ? 'opacity-0' : 'opacity-0 group-hover/node:opacity-100'}`}>
                          {s.shortTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail panel */}
              <div className="min-w-0 lg:col-span-7 p-4 md:p-6 lg:p-6 lg:pl-0" id="explorer-panel" role="tabpanel" aria-labelledby={`tab-${active.slug}`} aria-live="polite">
                <div className="rounded-[26px] border border-white/[0.08] bg-[#0b0f18]/80 p-3 md:p-4 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
                  {clip && (
                    <div className="relative overflow-hidden rounded-[20px]">
                      <CardVideo key={active.slug} {...clip} className="aspect-[16/7]" />
                      <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">
                        {active.number} · {active.group}
                      </span>
                      {touring && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur-md">
                          <Play className="h-3 w-3" /> Auto tour
                        </span>
                      )}
                    </div>
                  )}
                  <div key={active.slug} className="p-3 pt-5 md:p-4 md:pt-6 animate-panel-in">
                    <h3 className="font-display text-3xl leading-tight text-[var(--color-ivory)]">{active.title}</h3>
                    <p className="mt-1.5 serif-accent text-xl text-orange-200/90">{active.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ivory-dim)] line-clamp-3">{active.intro}</p>
                    <ul className="mt-5 grid sm:grid-cols-2 gap-x-4 gap-y-2">
                      {active.capabilities.slice(0, 6).map((c) => (
                        <li key={c} className="flex items-start gap-2 text-sm text-[var(--color-ivory)]">
                          <Check className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <Link to={`/contact?services=${active.slug}`} className="btn-primary !py-3">
                        Discuss this service <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link to={serviceHref(active)} className="btn-ghost !py-3">
                        Full details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

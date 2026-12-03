import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Play } from 'lucide-react';
import { SERVICES, SERVICE_GROUPS, serviceHref } from '../../data/services';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { CardVideo } from '../ui/CardVideo';

const CYCLE_MS = 6500;

export const ServicesExplorer: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState(SERVICES[1].slug);
  const active = SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];
  const activeIndex = SERVICES.indexOf(active);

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

        {/* One balanced stage: a single studio montage + the selected service */}
        <Reveal delay={80}>
          <div
            className="relative mt-8 overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-br from-[var(--color-graphite)]/70 via-[var(--color-ink)]/80 to-[var(--color-midnight)]/70 p-3 md:p-4"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <div aria-hidden className="pointer-events-none absolute -left-32 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,31,0.14),transparent_65%)] animate-aurora" />
            <div className="relative grid gap-4 lg:grid-cols-12 lg:items-stretch">
              <div className="relative overflow-hidden rounded-[24px] ring-1 ring-white/10 lg:col-span-7 min-h-[240px]">
                <CardVideo
                  src="/videos/explorer-montage.mp4"
                  poster="/videos/explorer-montage.webp"
                  label="Montage of the studio at work: a busy office, support agents, social media content, a video shoot, ecommerce packing, engineering, a data presentation and code"
                  className="absolute inset-0 h-full w-full"
                />
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/90 backdrop-blur-md">One studio · every discipline</span>
                  {touring && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur-md">
                      <Play className="h-3 w-3" /> Auto tour
                    </span>
                  )}
                </div>
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
                  {SERVICE_GROUPS.map((g) => (
                    <span key={g.id} className={`rounded-full border px-3 py-1.5 text-xs backdrop-blur-md transition-colors duration-500 ${g.id === active.group ? 'border-orange-400/70 bg-orange-500/80 text-white' : 'border-white/15 bg-black/45 text-white/80'}`}>
                      {g.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5" id="explorer-panel" role="tabpanel" aria-labelledby={`tab-${active.slug}`} aria-live="polite">
                <div key={active.slug} className="flex h-full flex-col rounded-[24px] border border-white/[0.08] bg-[#0b0f18]/85 p-6 md:p-7 animate-panel-in">
                  <p className="font-mono text-xs text-orange-300">{active.number} · {active.group}</p>
                  <h3 className="mt-2 font-display text-3xl leading-tight text-[var(--color-ivory)]">{active.title}</h3>
                  <p className="mt-1.5 serif-accent text-xl text-orange-200/90">{active.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-ivory-dim)] line-clamp-4">{active.intro}</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-x-4 gap-y-2">
                    {active.capabilities.slice(0, 6).map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm text-[var(--color-ivory)]">
                        <Check className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-7">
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
        </Reveal>
      </div>
    </section>
  );
};

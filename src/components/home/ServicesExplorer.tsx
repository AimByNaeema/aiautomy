import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, SERVICE_GROUPS, serviceHref } from '../../data/services';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { RenderImage, type RenderKey } from '../ui/RenderImage';

const R = 150; // node orbit radius in the 400x400 diagram

export const ServicesExplorer: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState(SERVICES[1].slug);
  const active = SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];
  const activeIndex = SERVICES.indexOf(active);

  const nodePos = (i: number) => {
    const a = (i / SERVICES.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 200 + Math.cos(a) * R, y: 200 + Math.sin(a) * R };
  };

  return (
    <section id="explorer" aria-labelledby="explorer-title" className="relative py-24 md:py-32 border-y border-white/[0.06] bg-gradient-to-b from-[var(--color-midnight)]/40 via-transparent to-transparent">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services explorer"
          align="center"
          title={<span id="explorer-title">Explore how the pieces <span className="serif-accent text-orange-400">connect.</span></span>}
          intro="Select any service to see what it covers. Every capability can stand alone — or plug into the rest of your system."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Service selector */}
          <Reveal className="min-w-0 md:col-span-2 lg:col-span-3">
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-1 px-1 snap-x" role="tablist" aria-label="Services">
              {SERVICE_GROUPS.map((g) => (
                <div key={g.id} className="contents lg:block lg:mb-4">
                  <p className="hidden lg:block font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-ivory-dim)] mb-2 mt-1">{g.label}</p>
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
                        onClick={() => setActiveSlug(s.slug)}
                        className={`snap-start shrink-0 lg:w-full text-left flex items-center gap-3 rounded-2xl px-4 py-3 lg:mb-1.5 border transition-all ${
                          selected
                            ? 'border-orange-400/40 bg-orange-500/10 text-white'
                            : 'border-white/[0.06] bg-white/[0.02] text-[var(--color-ivory-dim)] hover:text-white hover:border-white/15'
                        }`}
                      >
                        <span className={`font-mono text-[11px] ${selected ? 'text-orange-300' : 'text-[var(--color-ivory-dim)]'}`}>{s.number}</span>
                        <span className="text-sm font-medium whitespace-nowrap lg:whitespace-normal">{s.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </Reveal>

          {/* System diagram */}
          <Reveal className="hidden md:block lg:col-span-4" delay={80}>
            <div className="relative aspect-square max-w-[460px] mx-auto">
              <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden>
                <defs>
                  <radialGradient id="ex-core" cx="40%" cy="35%" r="70%">
                    <stop offset="0%" stopColor="#3a4460" />
                    <stop offset="60%" stopColor="#121827" />
                    <stop offset="100%" stopColor="#05070c" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="200" r={R} fill="none" stroke="rgba(243,238,228,0.08)" />
                <circle cx="200" cy="200" r={R - 50} fill="none" stroke="rgba(61,123,255,0.12)" strokeDasharray="2 6" />
                {SERVICES.map((s, i) => {
                  const p = nodePos(i);
                  const on = i === activeIndex;
                  return (
                    <line
                      key={`l-${s.slug}`}
                      x1="200"
                      y1="200"
                      x2={p.x}
                      y2={p.y}
                      stroke={on ? '#ff6b1f' : 'rgba(243,238,228,0.1)'}
                      strokeWidth={on ? 1.6 : 1}
                      className={on ? 'animate-dash' : ''}
                    />
                  );
                })}
                <circle cx="200" cy="200" r="44" fill="url(#ex-core)" stroke="rgba(255,107,31,0.5)" />
                <circle cx="200" cy="200" r="12" fill="#ff6b1f" />
                <text x="200" y="262" textAnchor="middle" fill="#bfc3cc" fontSize="9" fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace" letterSpacing="2">AIAUTOMY CORE</text>
              </svg>
              {SERVICES.map((s, i) => {
                const p = nodePos(i);
                const on = i === activeIndex;
                return (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => setActiveSlug(s.slug)}
                    aria-label={`Select ${s.title}`}
                    tabIndex={-1}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full font-mono text-[11px] transition-all duration-300 ${
                      on
                        ? 'h-12 w-12 bg-orange-500 text-[#0b0d12] shadow-[0_0_30px_rgba(255,107,31,0.6)]'
                        : 'h-10 w-10 bg-[var(--color-graphite)] border border-white/10 text-[var(--color-ivory-dim)] hover:border-orange-400/50 hover:text-white'
                    }`}
                    style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%` }}
                  >
                    {s.number}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <div className="min-w-0 md:col-span-1 lg:col-span-5" id="explorer-panel" role="tabpanel" aria-labelledby={`tab-${active.slug}`} aria-live="polite">
              <div key={active.slug} className="rounded-[28px] surface p-7 md:p-8 animate-panel-in overflow-hidden">
                <RenderImage
                  name={active.slug as RenderKey}
                  alt={`3D illustration for ${active.title}`}
                  className="-mx-7 -mt-7 md:-mx-8 md:-mt-8 mb-6 aspect-[16/8]"
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                />
                <p className="font-mono text-xs text-orange-300 mb-3">{active.number} · {active.group}</p>
                <h3 className="font-display text-3xl leading-tight text-[var(--color-ivory)]">{active.title}</h3>
                <p className="mt-2 serif-accent text-xl text-orange-200/90">{active.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-ivory-dim)]">{active.intro}</p>
                <ul className="mt-6 grid sm:grid-cols-2 gap-x-4 gap-y-2">
                  {active.capabilities.slice(0, 10).map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-[var(--color-ivory)]">
                      <Check className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link to={serviceHref(active)} className="btn-ghost !py-3">
                    Full details
                  </Link>
                  <Link to={`/contact?services=${active.slug}`} className="btn-primary !py-3">
                    Discuss this service <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
};

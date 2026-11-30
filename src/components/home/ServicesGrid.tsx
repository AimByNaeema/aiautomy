import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type Service, serviceHref } from '../../data/services';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { ServiceVisual } from '../ui/ServiceVisual';

const tintBg: Record<Service['tint'], string> = {
  orange: 'from-orange-500/[0.07]',
  blue: 'from-blue-500/[0.08]',
  ivory: 'from-white/[0.05]',
};

export const ServiceCard: React.FC<{ service: Service; large?: boolean; index?: number }> = ({ service, large, index = 0 }) => (
  <Reveal delay={(index % 3) * 80} className={`h-full ${large ? 'md:col-span-2 lg:col-span-3' : 'lg:col-span-2'}`}>
    <Link
      to={serviceHref(service)}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] surface bg-gradient-to-b ${tintBg[service.tint]} to-transparent p-6 md:p-7 transition-all duration-500 hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_40px_80px_-40px_rgba(255,107,31,0.35)]`}
      aria-label={`${service.title} — view service details`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-orange-300">{service.number}</span>
        <span className="chip !text-[10px] font-mono uppercase tracking-wider">{service.group}</span>
      </div>
      <div className={`relative my-5 rounded-2xl border border-white/[0.05] bg-black/20 ${large ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
        <ServiceVisual kind={service.visual} label={`${service.title} illustration`} className="absolute inset-0" />
      </div>
      <h3 className="font-display text-2xl leading-tight text-[var(--color-ivory)]">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-ivory-dim)]">{service.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Key capabilities">
        {service.capabilities.slice(0, large ? 6 : 4).map((c) => (
          <li key={c} className="chip !text-[11px]">{c}</li>
        ))}
      </ul>
      <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 group-hover:text-orange-200">
        Explore service
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  </Reveal>
);

export const ServicesGrid: React.FC<{ showHeading?: boolean }> = ({ showHeading = true }) => (
  <section id="capabilities" aria-labelledby="capabilities-title" className="relative py-24 md:py-32">
    <div className="container-x">
      {showHeading && (
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Capabilities"
              title={
                <span id="capabilities-title">
                  One studio. Ten disciplines. <span className="serif-accent text-orange-400">One connected system.</span>
                </span>
              }
            />
          </div>
          <Reveal className="lg:col-span-4 text-[var(--color-ivory-dim)] leading-relaxed">
            From the website your customers see to the agents and automations working behind it — we design, build and connect every layer so it performs as one.
          </Reveal>
        </div>
      )}
      <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-5">
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.slug} service={s} large={i < 2 || i >= 8} index={i} />
        ))}
      </div>
    </div>
  </section>
);

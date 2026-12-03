import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { FinalCta } from '../components/home/HomeSections';
import { INDUSTRIES, type Industry } from '../data/site';
import { RenderImage, type RenderKey } from '../components/ui/RenderImage';
import { useTilt, TiltLayers } from '../components/ui/TiltCard';
import { getServiceBySlug, serviceHref } from '../data/services';

const IndustryCard: React.FC<{ ind: Industry; index: number }> = ({ ind, index }) => {
  const tilt = useTilt<HTMLElement>(4);
  return (
    <article {...tilt} className="tilt-card group relative h-full overflow-hidden rounded-[28px] surface p-7 md:p-9 flex flex-col hover:border-white/20">
      <TiltLayers />
      <RenderImage
        name={ind.slug as RenderKey}
        variant="render"
        alt={`3D illustration for ${ind.name}`}
        className="relative z-[2] -mx-7 -mt-7 md:-mx-9 md:-mt-9 mb-7 aspect-[16/8]"
        sizes="(min-width: 768px) 50vw, 100vw"
      />
      <div className="relative z-[2] flex items-baseline justify-between gap-4">
        <h2 className="font-display text-3xl text-[var(--color-ivory)]">{ind.name}</h2>
        <span className="font-mono text-xs text-orange-300">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <p className="relative z-[2] mt-3 text-[var(--color-ivory-dim)]">{ind.summary}</p>
      <p className="relative z-[2] mt-7 eyebrow">Example solutions</p>
      <ul className="relative z-[2] mt-3 mb-8 space-y-2.5">
        {ind.examples.map((ex) => (
          <li key={ex} className="flex gap-3 text-[var(--color-ivory)]"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />{ex}</li>
        ))}
      </ul>
      <div className="relative z-[2] mt-auto pt-6 border-t border-white/[0.06] flex flex-wrap gap-2">
        {ind.services.map((slug) => {
          const s = getServiceBySlug(slug);
          return s ? <Link key={slug} to={serviceHref(s)} className="chip hover:text-white hover:border-white/25">{s.shortTitle} <ArrowUpRight className="w-3 h-3" /></Link> : null;
        })}
        <Link to={`/contact?industry=${encodeURIComponent(ind.name)}`} className="chip !border-orange-400/30 !text-orange-200 hover:!bg-orange-500/10">Discuss your project <ArrowRight className="w-3 h-3" /></Link>
      </div>
    </article>
  );
};

export const IndustriesPage: React.FC = () => {
  usePageMetadata({
    title: 'Industries We Serve — AI & Digital Solutions by Sector | AIAUTOMY',
    description:
      'AI agents, websites and automation designed for ecommerce, real estate, hospitality, healthcare administration, professional services, education, SaaS, finance operations, startups and local businesses.',
  });

  return (
    <>
      <PageHero
        video={{ name: 'page-industries', label: 'An architect walking a site with business clients' }}
        eyebrow="Industries"
        crumbs={[{ label: 'Industries' }]}
        title={<>Solutions shaped by <span className="serif-accent text-orange-400">how your sector works.</span></>}
        intro="Below are examples of the AI and digital solutions we can design for each industry. They are solution concepts, not claims of past deployments — every project is scoped to your business."
      />
      <section className="pb-24">
        <div className="container-x grid md:grid-cols-2 gap-4">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 2) * 80} id={ind.slug} className="scroll-mt-28">
              <IndustryCard ind={ind} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCta title={<>Don’t see your industry? <span className="serif-accent text-orange-400">Let’s talk.</span></>} text="Most of what we build adapts to any business with customers, data and repeatable work." />
    </>
  );
};

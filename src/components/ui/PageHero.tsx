import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { PageVideo } from './PageVideo';

export const PageHero: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
  video?: { name: string; label: string };
}> = ({ eyebrow, title, intro, crumbs = [], children, aside, video }) => (
  <section className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24">
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -top-48 right-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(61,123,255,0.14),transparent_65%)]" />
      <div className="absolute top-10 left-[-15%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,107,31,0.09),transparent_65%)]" />
      <div className="absolute inset-0 grid-backdrop opacity-50" />
    </div>
    <div className="container-x relative">
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[var(--color-ivory-dim)]">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 opacity-50" />
                {c.href ? <Link to={c.href} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-[var(--color-ivory)]">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      {/* The page video comes first, then the heading and text. */}
      {video && <PageVideo name={video.name} label={video.label} className="mb-12 md:mb-14" />}
      <div className={`grid gap-12 items-end ${aside ? 'lg:grid-cols-12' : ''}`}>
        <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
          <p className="eyebrow mb-6 flex items-center gap-3"><span className="h-px w-8 bg-orange-400/60" aria-hidden />{eyebrow}</p>
          <h1 className="font-display font-semibold text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.96] text-[var(--color-ivory)]">{title}</h1>
          {intro && <p className="mt-7 max-w-2xl text-lg md:text-xl leading-relaxed text-[var(--color-ivory-dim)]">{intro}</p>}
          {children && <div className="mt-10">{children}</div>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </div>
  </section>
);

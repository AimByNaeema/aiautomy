import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ProjectCard, ProjectModal } from '../components/home/PortfolioShowcase';
import { FinalCta } from '../components/home/HomeSections';
import { PORTFOLIO, STATUS_LABEL, type PortfolioItem } from '../data/portfolio';

const FILTERS: { id: 'all' | PortfolioItem['filter']; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'ai', label: 'AI agents' },
  { id: 'web', label: 'Web & 3D' },
  { id: 'ecommerce', label: 'Ecommerce' },
  { id: 'automation', label: 'Automation & data' },
  { id: 'creative', label: 'Video & creative' },
];

export const ProjectsPage: React.FC = () => {
  usePageMetadata({
    title: 'Projects & Studio Concepts | AIAUTOMY',
    description:
      'AI agents, ecommerce systems, 3D web experiences, automation and AI video — projects in development and clearly labelled studio concepts from AIAUTOMY.',
  });
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all');
  const [open, setOpen] = useState<PortfolioItem | null>(null);
  const location = useLocation();

  useEffect(() => {
    const slug = location.hash.replace('#', '');
    const found = PORTFOLIO.find((p) => p.slug === slug);
    if (found) setOpen(found);
  }, [location.hash]);

  const items = PORTFOLIO.filter((p) => filter === 'all' || p.filter === filter);

  return (
    <>
      <PageHero
        video={{ name: 'page-projects', label: 'Three moments from an AIAUTOMY demo reel for a clinic: a call on hold, the AI assistant booking a patient, and every call answered' }}
        eyebrow="Projects"
        crumbs={[{ label: 'Projects' }]}
        title={<>Real work, <span className="serif-accent text-orange-400">honestly labelled.</span></>}
        intro="Our own live store and the AI tools we run in our business, projects we are building now, and studio concepts that show what we can build. We never present concepts as client work."
      >
        <ul className="flex flex-wrap gap-3 text-xs text-[var(--color-ivory-dim)]">
          {(['in_development', 'concept'] as const).map((s) => (
            <li key={s} className="chip"><span className={`h-1.5 w-1.5 rounded-full ${s === 'in_development' ? 'bg-amber-300' : 'bg-white/50'}`} />{STATUS_LABEL[s]} — {s === 'in_development' ? 'actively being built' : 'capability demonstration, not client work'}</li>
          ))}
        </ul>
      </PageHero>
      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div role="toolbar" aria-label="Filter projects" className="flex gap-2 overflow-x-auto pb-2 mb-8">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className={`shrink-0 rounded-full px-4 py-2 text-sm border transition ${filter === f.id ? 'bg-[var(--color-ivory)] text-[#0b0d12] border-transparent font-semibold' : 'border-white/12 text-[var(--color-ivory-dim)] hover:text-white hover:border-white/25'}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5" aria-live="polite">
            {items.map((p, i) => (
              <div key={p.slug} id={p.slug} className={`scroll-mt-28 ${i === items.length - 1 && items.length % 2 === 1 ? 'md:col-span-2' : ''}`}><ProjectCard item={p} onOpen={setOpen} index={i} wide={i === items.length - 1 && items.length % 2 === 1} /></div>
            ))}
          </div>
          {items.length === 0 && <p className="text-[var(--color-ivory-dim)]">No projects in this category yet.</p>}
        </div>
      </section>
      <ProjectModal item={open} onClose={() => setOpen(null)} />
      <FinalCta title={<>Your project could be <span className="serif-accent text-orange-400">next.</span></>} />
    </>
  );
};

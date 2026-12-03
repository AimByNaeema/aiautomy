import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO, STATUS_LABEL, type PortfolioItem } from '../../data/portfolio';
import { getServiceBySlug, serviceHref } from '../../data/services';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { ServiceVisual } from '../ui/ServiceVisual';
import { RenderImage, type CardImageKey } from '../ui/RenderImage';
import { useTilt, TiltLayers } from '../ui/TiltCard';
import { CardVideo } from '../ui/CardVideo';

/** Each project has its own photo, used nowhere else on the site. */
const PROJECT_IMAGE: Record<string, CardImageKey> = {
  'ecommerce-growth-ai': 'project-ecommerce-growth-ai',
  cafebot: 'project-cafebot',
  'reel-lab': 'project-reel-lab',
  'orbit-3d-launch': 'project-orbit-3d-launch',
  'flowline-automation': 'project-flowline-automation',
  'pulse-dashboard': 'project-pulse-dashboard',
};
/** The home page uses a second, different photo per project so nothing repeats. */
const HOME_IMAGE: Record<string, CardImageKey> = {
  'ecommerce-growth-ai': 'home-ecommerce-growth-ai',
  cafebot: 'home-cafebot',
  'orbit-3d-launch': 'home-orbit-3d-launch',
  'flowline-automation': 'home-flowline-automation',
};
type ProjectImageSet = 'projects' | 'home';
type CardClip = { src: string; poster: string; label: string };
/**
 * Short looping clips of real people (Mixkit Stock Video Free License,
 * commercial use, no attribution required), trimmed and compressed by
 * scripts/videos/build-card-videos.sh. Each clip is used on one page only.
 */
const clip = (name: string, label: string): CardClip => ({ src: `/videos/${name}.mp4`, poster: `/videos/${name}.webp`, label });
const CARD_VIDEO: Record<ProjectImageSet, Record<string, CardClip>> = {
  home: {
    'ecommerce-growth-ai': clip('home-ecommerce', 'A woman browsing a product listing on her phone'),
    cafebot: clip('home-cafe', 'Two friends chatting over coffee at a café counter'),
    'orbit-3d-launch': clip('home-orbit', 'A woman picking up white headphones and listening to music'),
    'flowline-automation': clip('home-flowline', 'A support agent with a headset smiling as she helps a customer'),
  },
  projects: {
    'ecommerce-growth-ai': clip('projects-ecommerce', 'A courier delivering a parcel from an online order'),
    cafebot: clip('projects-cafe', 'A barista preparing coffee at an espresso machine'),
    'reel-lab': clip('projects-social', 'A creator recording a vlog on a phone gimbal in the street'),
    'orbit-3d-launch': clip('projects-orbit', 'A young man in headphones listening to music on his phone'),
    'flowline-automation': clip('projects-flowline', 'Two call-centre colleagues with headsets handling enquiries'),
    'pulse-dashboard': clip('projects-pulse', 'Colleagues reviewing charts and reports together at a desk'),
  },
};
const projectRender = (item: PortfolioItem, set: ProjectImageSet = 'projects'): CardImageKey =>
  (set === 'home' ? HOME_IMAGE[item.slug] : undefined) ?? PROJECT_IMAGE[item.slug] ?? 'custom-engineering';

const statusStyle: Record<PortfolioItem['status'], string> = {
  live: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  in_development: 'bg-amber-500/15 text-amber-200 border-amber-400/30',
  prototype: 'bg-blue-500/15 text-blue-200 border-blue-400/30',
  concept: 'bg-white/[0.06] text-[var(--color-ivory-dim)] border-white/15',
};

export const StatusBadge: React.FC<{ status: PortfolioItem['status'] }> = ({ status }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider ${statusStyle[status]}`}>
    {status === 'in_development' && <span className="h-1.5 w-1.5 rounded-full bg-amber-300 animate-pulse" />}
    {STATUS_LABEL[status]}
  </span>
);

/** Desktop + mobile device composition used for project previews. */
export const DevicePreview: React.FC<{ item: PortfolioItem; media?: 'photo' | 'mock'; imageSet?: ProjectImageSet }> = ({ item, media = 'photo', imageSet = 'projects' }) => (
  <div className="relative aspect-[16/11]">
    <div className="absolute left-0 top-[6%] w-[82%] rounded-xl border border-white/10 bg-[#0a0e18] overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-[1.01]">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.06]">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-orange-400/70" />
        <span className="ml-3 h-3.5 flex-1 max-w-[50%] rounded bg-white/[0.05]" />
      </div>
      {media === 'photo' && CARD_VIDEO[imageSet as ProjectImageSet]?.[item.slug] ? (
        <CardVideo {...CARD_VIDEO[imageSet as ProjectImageSet][item.slug]} className="aspect-[16/10]" />
      ) : media === 'photo' ? (
        <RenderImage name={projectRender(item, imageSet as ProjectImageSet)} alt={`${item.name} preview`} className="aspect-[16/10]" sizes="(min-width: 768px) 40vw, 90vw" />
      ) : (
        <div className="aspect-[16/10]">
          <ServiceVisual kind={item.visual} label={`${item.name} desktop preview`} className="h-full w-full" />
        </div>
      )}
    </div>
    <div className="absolute right-0 bottom-0 w-[26%] rounded-[18px] border border-white/10 bg-[#0a0e18] p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover:-translate-y-2">
      <div className="rounded-[13px] overflow-hidden bg-black/30 aspect-[9/17] flex items-center">
        <ServiceVisual kind={item.visual} label={`${item.name} mobile preview`} className="w-[260%] -ml-[80%]" />
      </div>
    </div>
  </div>
);

export const ProjectModal: React.FC<{ item: PortfolioItem | null; onClose: () => void; media?: 'photo' | 'mock'; imageSet?: ProjectImageSet }> = ({ item, onClose, media = 'photo', imageSet = 'projects' }) => {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!item) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <button type="button" aria-label="Close project details" className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} tabIndex={-1} />
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] surface !bg-[#0b0f18] p-6 md:p-9">
        <button ref={closeRef} type="button" onClick={onClose} className="absolute right-4 top-4 grid place-items-center h-10 w-10 rounded-full border border-white/10 hover:bg-white/5" aria-label="Close">
          <X className="w-4 h-4" />
        </button>
        <div className="flex flex-wrap items-center gap-2 mb-4 pr-12">
          <StatusBadge status={item.status} />
          <span className="chip !text-[11px]">{item.category}</span>
        </div>
        <h3 id="project-modal-title" className="font-display text-3xl md:text-4xl text-[var(--color-ivory)]">{item.name}</h3>
        <div className="group my-7">
          <DevicePreview item={item} media={media} imageSet={imageSet} />
        </div>
        <p className="text-[var(--color-ivory-dim)] leading-relaxed">{item.description}</p>
        {item.status === 'concept' && (
          <p className="mt-4 text-xs text-[var(--color-ivory-dim)] border-l-2 border-orange-400/50 pl-3">
            This is a studio concept created to demonstrate capabilities. It is not a client project.
          </p>
        )}
        <div className="grid sm:grid-cols-2 gap-6 mt-8">
          <div>
            <p className="eyebrow mb-3">Highlights</p>
            <ul className="space-y-2 text-sm text-[var(--color-ivory)]">
              {item.highlights.map((h) => (
                <li key={h} className="flex gap-2"><span className="text-orange-400">—</span>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">Technology</p>
            <ul className="flex flex-wrap gap-1.5">
              {item.tech.map((t) => <li key={t} className="chip !text-[11px] font-mono">{t}</li>)}
            </ul>
            <p className="eyebrow mt-6 mb-3">Services</p>
            <ul className="flex flex-wrap gap-1.5">
              {item.services.map((s) => {
                const svc = getServiceBySlug(s);
                return svc ? (
                  <li key={s}><Link to={serviceHref(svc)} className="chip !text-[11px] hover:text-white hover:border-white/25" onClick={onClose}>{svc.shortTitle}</Link></li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
        <div className="mt-9 flex flex-col sm:flex-row gap-3">
          {item.link && (
            <Link to={item.link.href} onClick={onClose} className="btn-ghost !py-3">{item.link.label} <ArrowUpRight className="w-4 h-4" /></Link>
          )}
          <Link to={`/contact?services=${item.services[0]}`} onClick={onClose} className="btn-primary !py-3">Build something similar <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </div>
  );
};

export const ProjectCard: React.FC<{ item: PortfolioItem; onOpen: (i: PortfolioItem) => void; index: number; media?: 'photo' | 'mock'; imageSet?: ProjectImageSet }> = ({ item, onOpen, index, media = 'photo', imageSet = 'projects' }) => {
  const tilt = useTilt<HTMLButtonElement>(4);
  return (
  <Reveal delay={(index % 2) * 100} className="h-full">
    <button
      type="button"
      onClick={() => onOpen(item)}
      {...tilt}
      className="tilt-card group relative overflow-hidden text-left w-full h-full flex flex-col rounded-[28px] surface p-5 md:p-6 hover:border-white/20 hover:shadow-[0_40px_80px_-40px_rgba(255,107,31,0.4)]"
      aria-label={`Open project details: ${item.name}`}
    >
      <TiltLayers />
      <div className="relative z-[2] rounded-2xl bg-gradient-to-br from-[var(--color-midnight)] to-[var(--color-ink)] border border-white/[0.05] p-5 md:p-7 overflow-hidden">
        <div aria-hidden className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,107,31,0.22),transparent_65%)]" />
        <DevicePreview item={item} media={media} imageSet={imageSet} />
      </div>
      <div className="relative z-[2] mt-6 flex flex-wrap items-center gap-2">
        <StatusBadge status={item.status} />
        <span className="text-xs text-[var(--color-ivory-dim)] font-mono">{item.category}</span>
      </div>
      <h3 className="relative z-[2] mt-3 font-display text-2xl text-[var(--color-ivory)] flex items-center justify-between gap-4">
        {item.name}
        <ArrowUpRight className="w-5 h-5 shrink-0 text-[var(--color-ivory-dim)] transition-all group-hover:text-orange-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </h3>
      <p className="relative z-[2] mt-2 text-sm text-[var(--color-ivory-dim)] leading-relaxed">{item.summary}</p>
      <ul className="relative z-[2] mt-4 flex flex-wrap gap-1.5">
        {item.tech.slice(0, 4).map((t) => <li key={t} className="chip !text-[10.5px] font-mono">{t}</li>)}
      </ul>
    </button>
  </Reveal>
  );
};

export const PortfolioShowcase: React.FC<{ limit?: number }> = ({ limit = 4 }) => {
  const [open, setOpen] = useState<PortfolioItem | null>(null);
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Selected work"
            title={<span id="work-title">Projects, prototypes <span className="serif-accent text-orange-400">&amp; studio concepts.</span></span>}
            intro="Every item is labelled honestly — what we are building now, and concepts that show what we can build for you."
          />
          <Reveal>
            <Link to="/projects" className="btn-ghost whitespace-nowrap">View all projects <ArrowRight className="w-4 h-4" /></Link>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {PORTFOLIO.slice(0, limit).map((p, i) => (
            <ProjectCard key={p.slug} item={p} onOpen={setOpen} index={i} imageSet="home" />
          ))}
        </div>
      </div>
      <ProjectModal item={open} onClose={() => setOpen(null)} imageSet="home" />
    </section>
  );
};

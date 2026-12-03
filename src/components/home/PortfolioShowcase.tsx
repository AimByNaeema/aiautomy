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
  'relay-social-agent': 'project-reel-lab',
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
    'digital-studio-by-naeema': clip('home-digitalstudio', 'A mother and daughter making paper crafts together at home'),
    'relay-social-agent': clip('home-relay', 'A person at a laptop checking social media posts on a phone'),
    'ecommerce-growth-ai': clip('home-ecommerce', 'A woman browsing a product listing on her phone'),
    cafebot: clip('home-cafe', 'Two friends chatting over coffee at a café counter'),
    'orbit-3d-launch': clip('home-orbit', 'A woman picking up white headphones and listening to music'),
    'flowline-automation': clip('home-flowline', 'A support agent with a headset smiling as she helps a customer'),
  },
  projects: {
    'digital-studio-by-naeema': clip('projects-digitalstudio', 'A hand decorating a hand-made Santa greeting card'),
    'ecommerce-growth-ai': clip('projects-ecommerce', 'A courier delivering a parcel from an online order'),
    cafebot: clip('projects-cafe', 'A barista preparing coffee at an espresso machine'),
    'relay-social-agent': clip('projects-social', 'A creator recording a vlog on a phone gimbal in the street'),
    'orbit-3d-launch': clip('projects-orbit', 'A young man in headphones listening to music on his phone'),
    'flowline-automation': clip('projects-flowline', 'Two call-centre colleagues with headsets handling enquiries'),
    'pulse-dashboard': clip('projects-pulse', 'Colleagues reviewing charts and reports together at a desk'),
  },
};
const projectRender = (item: PortfolioItem, set: ProjectImageSet = 'projects'): CardImageKey =>
  (set === 'home' ? HOME_IMAGE[item.slug] : undefined) ?? PROJECT_IMAGE[item.slug] ?? 'custom-engineering';

const statusStyle: Record<PortfolioItem['status'], string> = {
  live: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  in_use: 'bg-teal-500/15 text-teal-200 border-teal-400/30',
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

/** Full-bleed project preview: looping clip (or still) with glass labels and a hover call-to-action. */
export const DevicePreview: React.FC<{ item: PortfolioItem; media?: 'photo' | 'mock'; imageSet?: ProjectImageSet; index?: number; minimal?: boolean }> = ({ item, media = 'photo', imageSet = 'projects', index, minimal = false }) => {
  const clip = media === 'photo' ? CARD_VIDEO[imageSet as ProjectImageSet]?.[item.slug] : undefined;
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#0a0e18] ring-1 ring-white/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
      <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]">
        {clip ? (
          <CardVideo {...clip} className="h-full w-full" />
        ) : media === 'photo' ? (
          <RenderImage name={projectRender(item, imageSet as ProjectImageSet)} alt={`${item.name} preview`} className="h-full w-full" sizes="(min-width: 768px) 45vw, 90vw" />
        ) : (
          <ServiceVisual kind={item.visual} label={`${item.name} preview`} className="h-full w-full" />
        )}
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070c]/80 via-transparent to-[#05070c]/25" />
      <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(90%_70%_at_100%_0%,rgba(255,107,31,0.22),transparent_60%)]" />
      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
        {typeof index === 'number' && !minimal ? (
          <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">{String(index + 1).padStart(2, '0')}</span>
        ) : <span />}
        <span className="rounded-full bg-black/40 backdrop-blur-md"><StatusBadge status={item.status} /></span>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
        {minimal ? <span /> : (
        <span className="max-w-[78%] rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-[12px] leading-snug text-white/90 backdrop-blur-md">
          <span className="mr-1.5 text-orange-300">✦</span>{item.highlights[0]}
        </span>
        )}
        <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-500 text-white shadow-[0_12px_30px_-8px_rgba(255,107,31,0.9)] translate-y-2 scale-90 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
};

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
            item.link.href.startsWith('http') ? (
              <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-3">{item.link.label} <ArrowUpRight className="w-4 h-4" /><span className="sr-only"> (opens in a new tab)</span></a>
            ) : (
              <Link to={item.link.href} onClick={onClose} className="btn-ghost !py-3">{item.link.label} <ArrowUpRight className="w-4 h-4" /></Link>
            )
          )}
          <Link to={`/contact?services=${item.services[0]}`} onClick={onClose} className="btn-primary !py-3">Build something similar <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </div>
  );
};

/** `wide`: a lone last card in a 2-column grid — spans both columns with the
 *  video on the left and the details on the right, so no gap is left. */
/** `minimal`: just the clip, its honest status label and the project name (home page). */
export const ProjectCard: React.FC<{ item: PortfolioItem; onOpen: (i: PortfolioItem) => void; index: number; media?: 'photo' | 'mock'; imageSet?: ProjectImageSet; wide?: boolean; minimal?: boolean }> = ({ item, onOpen, index, media = 'photo', imageSet = 'projects', wide = false, minimal = false }) => {
  const tilt = useTilt<HTMLButtonElement>(4);
  return (
  <Reveal delay={(index % 2) * 100} className="h-full">
    <button
      type="button"
      onClick={() => onOpen(item)}
      {...tilt}
      className={`tilt-card hover-glow group relative overflow-hidden text-left w-full h-full flex flex-col rounded-[28px] surface p-3 md:p-3.5 hover:border-white/20 hover:shadow-[0_40px_80px_-40px_rgba(255,107,31,0.45)] ${wide ? 'md:flex-row md:items-center md:gap-4' : ''}`}
      aria-label={`Open project details: ${item.name}`}
    >
      <TiltLayers />
      <div className={`relative z-[2] ${wide ? 'md:w-[56%] md:shrink-0' : ''}`}>
        <DevicePreview item={item} media={media} imageSet={imageSet} index={index} minimal={minimal} />
      </div>
      <div className={`relative z-[2] flex flex-1 flex-col px-3 pb-3 pt-5 md:px-4 md:pb-4 ${wide ? 'md:self-stretch md:justify-center md:px-6 md:py-6' : ''}`}>
        {!minimal && <span className="text-[11px] font-mono uppercase tracking-wider text-orange-300/90">{item.category}</span>}
        <h3 className={`${minimal ? '' : 'mt-2 '}font-display text-2xl text-[var(--color-ivory)]`}>{item.name}</h3>
        {!minimal && (<>
        <p className="mt-2 text-sm text-[var(--color-ivory-dim)] leading-relaxed">{item.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <ul className="flex flex-wrap gap-1.5">
            {item.tech.slice(0, 3).map((t) => <li key={t} className="chip !text-[10.5px] font-mono">{t}</li>)}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-300 transition-colors group-hover:text-orange-200">
            View project <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
        </>)}
      </div>
    </button>
  </Reveal>
  );
};

export const PortfolioShowcase: React.FC<{ limit?: number; minimal?: boolean }> = ({ limit = 4, minimal = false }) => {
  const [open, setOpen] = useState<PortfolioItem | null>(null);
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Selected work"
            title={<span id="work-title">Projects, prototypes <span className="serif-accent text-orange-400">&amp; studio concepts.</span></span>}
            intro="Every item is labelled honestly — our own live store and tools, what we are building now, and concepts that show what we can build for you."
          />
          <Reveal>
            <Link to="/projects" className="btn-ghost whitespace-nowrap">View all projects <ArrowRight className="w-4 h-4" /></Link>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {PORTFOLIO.slice(0, limit).map((p, i) => (
            <ProjectCard key={p.slug} item={p} onOpen={setOpen} index={i} imageSet="home" minimal={minimal} />
          ))}
        </div>
      </div>
      <ProjectModal item={open} onClose={() => setOpen(null)} imageSet="home" />
    </section>
  );
};

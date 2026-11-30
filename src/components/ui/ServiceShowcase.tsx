import React from 'react';
import { Bot, Database, FileText, Mail, Play, ShoppingCart, Users } from 'lucide-react';
import type { Service } from '../../data/services';
import { ServiceVisual } from './ServiceVisual';

/** Floating desktop + tablet + mobile screens for Web & 3D. */
const WebShowcase: React.FC = () => (
  <div className="relative aspect-[16/10] max-w-5xl mx-auto [perspective:1600px]">
    <div className="absolute inset-x-[8%] top-[4%] bottom-[10%] rounded-2xl border border-white/10 bg-[#0a0e18] overflow-hidden shadow-[0_60px_120px_-40px_rgba(0,0,0,0.95)] [transform:rotateX(8deg)] animate-float" style={{ animationDuration: '9s' }}>
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/[0.06]">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-orange-400/70" />
        <span className="ml-4 h-4 w-60 max-w-[40%] rounded bg-white/[0.05]" />
      </div>
      <div className="grid grid-cols-12 h-full p-6 md:p-10 gap-6">
        <div className="col-span-7 space-y-4 pt-4">
          <div className="h-3 w-24 rounded bg-orange-400/60" />
          <div className="h-7 md:h-10 w-[90%] rounded bg-white/80" />
          <div className="h-7 md:h-10 w-[70%] rounded bg-white/80" />
          <div className="h-3 w-[80%] rounded bg-white/20" />
          <div className="h-3 w-[60%] rounded bg-white/20" />
          <div className="flex gap-3 pt-3"><div className="h-9 w-28 rounded-full bg-orange-500" /><div className="h-9 w-28 rounded-full border border-white/20" /></div>
        </div>
        <div className="col-span-5 relative">
          <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#3a4460,#121827_60%,transparent)] shadow-[0_0_80px_-10px_rgba(255,107,31,0.6)]" />
          <div className="absolute inset-[34%] rounded-full bg-orange-500/80 blur-md" />
          <div className="absolute inset-0 rounded-full border border-orange-400/30 animate-[spin_24s_linear_infinite]" />
        </div>
      </div>
    </div>
    <div className="absolute right-[2%] bottom-0 w-[18%] min-w-[90px] rounded-[22px] border border-white/10 bg-[#0a0e18] p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)] animate-float" style={{ animationDelay: '1.4s' }}>
      <div className="rounded-[16px] bg-gradient-to-b from-[var(--color-midnight)] to-black/40 aspect-[9/18] p-3 space-y-2">
        <div className="h-2 w-8 rounded bg-orange-400/70" />
        <div className="h-4 w-full rounded bg-white/80" />
        <div className="h-4 w-3/4 rounded bg-white/80" />
        <div className="mt-4 aspect-square rounded-full bg-[radial-gradient(circle,#3a4460,#0b0f18)] border border-orange-400/30" />
        <div className="h-6 w-full rounded-full bg-orange-500 mt-4" />
      </div>
    </div>
    <div className="absolute left-0 bottom-[6%] w-[26%] min-w-[120px] rounded-2xl glass p-4 animate-float" style={{ animationDelay: '2.4s' }}>
      <p className="text-[10px] font-mono text-[var(--color-ivory-dim)] uppercase">Performance</p>
      <div className="mt-2 flex items-end gap-1 h-10">{[40, 65, 50, 85, 72, 95].map((h, i) => <span key={i} className="flex-1 rounded-sm bg-orange-400/70" style={{ height: `${h}%` }} />)}</div>
    </div>
  </div>
);

/** Animated workflow connecting apps, AI, data and processes. */
const AutomationShowcase: React.FC = () => {
  const nodes = [
    { x: 80, y: 70, label: 'Website form', icon: FileText },
    { x: 80, y: 190, label: 'Inbox', icon: Mail },
    { x: 80, y: 310, label: 'Store orders', icon: ShoppingCart },
    { x: 400, y: 190, label: 'AI layer', icon: Bot, core: true },
    { x: 720, y: 70, label: 'CRM', icon: Users },
    { x: 720, y: 190, label: 'Database', icon: Database },
    { x: 720, y: 310, label: 'Team approval', icon: Users },
  ];
  return (
    <>
    <ol className="md:hidden space-y-2" aria-label="Automation flow">
      {['Website form · Inbox · Store orders', 'AI layer classifies, extracts and routes', 'CRM and database updated', 'Team approves anything customer-facing'].map((t, i) => (
        <li key={t} className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${i === 1 ? 'bg-orange-500 text-[#0b0d12]' : 'glass text-[var(--color-ivory)]'}`}>
          <span className="font-mono text-xs">{String(i + 1).padStart(2, '0')}</span><span className="text-sm font-semibold">{t}</span>
        </li>
      ))}
    </ol>
    <div className="hidden md:block relative max-w-5xl mx-auto aspect-[800/380]">
      <svg viewBox="0 0 800 380" className="absolute inset-0 w-full h-full" aria-hidden>
        {nodes.filter((n) => !n.core).map((n, i) => {
          const left = n.x < 400;
          const d = left ? `M${n.x + 70} ${n.y} C ${250} ${n.y}, ${270} 190, ${340} 190` : `M460 190 C ${530} 190, ${550} ${n.y}, ${n.x - 70} ${n.y}`;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="rgba(243,238,228,0.1)" strokeWidth="1.5" />
              <path d={d} fill="none" stroke={left ? '#3d7bff' : '#ff6b1f'} strokeOpacity="0.8" strokeWidth="1.5" className="animate-dash" />
              <circle r="4" fill={left ? '#3d7bff' : '#ff8a4c'}>
                <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          );
        })}
      </svg>
      {nodes.map(({ x, y, label, icon: Icon, core }) => (
        <div key={label} className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 rounded-2xl px-3 py-2.5 md:px-4 md:py-3 ${core ? 'bg-orange-500 text-[#0b0d12] shadow-[0_0_60px_rgba(255,107,31,0.55)]' : 'glass text-[var(--color-ivory)]'}`} style={{ left: `${(x / 800) * 100}%`, top: `${(y / 380) * 100}%` }}>
          <Icon className="w-4 h-4 shrink-0" />
          <span className="text-[11px] md:text-sm font-semibold whitespace-nowrap">{label}</span>
        </div>
      ))}
    </div>
    </>
  );
};

/** Video production preview area (CSS-only, no heavy media). */
const VideoShowcase: React.FC = () => (
  <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-4 items-end">
    <div className="md:col-span-8 rounded-2xl border border-white/10 bg-black overflow-hidden">
      <div className="relative aspect-video bg-[radial-gradient(ellipse_at_30%_40%,#2a3246,#0b0f18_60%,#05070c)]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-[12%] top-[20%] h-[55%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffb38a,#ff6b1f_45%,#5a1f05)] animate-float shadow-[0_0_120px_rgba(255,107,31,0.45)]" />
          <div className="absolute right-[10%] top-[24%] w-[38%] space-y-3">
            <div className="h-3 w-24 rounded bg-orange-300/80" />
            <div className="h-7 w-full rounded bg-white/85" />
            <div className="h-7 w-3/4 rounded bg-white/85" />
            <div className="h-3 w-2/3 rounded bg-white/25" />
          </div>
          <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent animate-[sheen_5s_ease-in-out_infinite]" />
        </div>
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid place-items-center h-16 w-16 rounded-full bg-white/10 backdrop-blur border border-white/20"><Play className="w-6 h-6 text-white ml-1" /></span>
        </span>
        <span className="absolute left-4 top-4 text-[10px] font-mono uppercase tracking-wider rounded-full bg-black/50 px-2.5 py-1 text-[var(--color-ivory-dim)]">Preview · illustrative</span>
      </div>
      <div className="px-4 py-3 flex items-center gap-3 border-t border-white/[0.06]">
        <span className="text-[11px] font-mono text-[var(--color-ivory-dim)]">00:12</span>
        <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden"><div className="h-full w-[38%] bg-orange-500" /></div>
        <span className="text-[11px] font-mono text-[var(--color-ivory-dim)]">00:30</span>
      </div>
    </div>
    <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-3">
      {[
        ['9:16', 'Reels · TikTok · Shorts'],
        ['1:1', 'Feed posts'],
        ['16:9', 'YouTube · Website'],
      ].map(([r, l]) => (
        <div key={r} className="rounded-2xl surface p-4 flex items-center gap-4">
          <span className={`shrink-0 rounded-md border border-orange-400/40 bg-orange-500/10 ${r === '9:16' ? 'h-12 w-7' : r === '1:1' ? 'h-10 w-10' : 'h-8 w-14'}`} />
          <span className="min-w-0"><span className="block font-display text-lg text-[var(--color-ivory)]">{r}</span><span className="block text-[11px] text-[var(--color-ivory-dim)]">{l}</span></span>
        </div>
      ))}
    </div>
  </div>
);

export const ServiceShowcase: React.FC<{ service: Service }> = ({ service }) => {
  if (service.visual === 'web') return <WebShowcase />;
  if (service.visual === 'automation') return <AutomationShowcase />;
  if (service.visual === 'video') return <VideoShowcase />;
  return (
    <div className="max-w-4xl mx-auto aspect-[16/10] rounded-[28px] surface overflow-hidden group">
      <ServiceVisual kind={service.visual} label={`${service.title} illustration`} className="w-full h-full" />
    </div>
  );
};

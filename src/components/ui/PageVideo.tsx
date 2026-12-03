import React from 'react';
import { CardVideo } from './CardVideo';

/**
 * Wide looping banner video shown under an inner page's header. Each page has
 * its own clip in /public/videos/page-*.mp4 (Mixkit Stock Video Free License),
 * built by scripts/videos/build-card-videos.sh. Lazy-loaded like every card
 * video: requested near the viewport, paused off-screen, and replaced by its
 * poster for reduced-motion or Save-Data visitors.
 */
export const PageVideo: React.FC<{ name: string; label: string; caption?: string; className?: string }> = ({ name, label, caption, className = '' }) => (
  <figure className={`relative overflow-hidden rounded-[28px] ring-1 ring-white/10 shadow-[0_50px_100px_-50px_rgba(255,107,31,0.45)] aspect-[16/9] sm:aspect-[16/7] ${className}`}>
    <CardVideo key={name} src={`/videos/${name}.mp4`} poster={`/videos/${name}.webp`} label={label} className="absolute inset-0 h-full w-full" />
    {caption && (
      <figcaption className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto rounded-full border border-white/15 bg-black/45 px-4 py-2 text-xs sm:text-sm text-white/90 backdrop-blur-md w-fit">
        {caption}
      </figcaption>
    )}
  </figure>
);

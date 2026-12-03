import React, { useEffect, useRef, useState } from 'react';

type Props = {
  /** MP4 (H.264) loop served from /public. */
  src: string;
  /** Still frame shown before playback and to reduced-motion / data-saver visitors. */
  poster: string;
  /** Describes what the clip shows. */
  label: string;
  className?: string;
};

/**
 * Silent, looping card video. The file is only requested once the card comes
 * near the viewport, plays while visible and pauses when scrolled away or the
 * tab is hidden. Visitors who prefer reduced motion or have Save-Data on keep
 * the poster frame and never download the video. The poster image itself is
 * also only requested once the card is within a screen or so of the viewport,
 * so a long page does not download every still frame up front.
 */
/** Bump when clips are re-encoded so browsers drop cached copies. */
const VIDEO_VERSION = '5';
const bust = (u: string) => `${u}${u.includes('?') ? '&' : '?'}v=${VIDEO_VERSION}`;

export const CardVideo: React.FC<Props> = ({ src, poster, label, className = '' }) => {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || near) return;
    if (typeof IntersectionObserver === 'undefined') { setNear(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); io.disconnect(); }
    }, { rootMargin: '1000px 0px' });
    io.observe(v);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData || typeof IntersectionObserver === 'undefined') return;

    v.muted = true;
    // Same <video> element reused for a different clip (e.g. moving between
    // service pages): drop the old source so the new one is loaded.
    if (v.getAttribute('src') && v.getAttribute('src') !== bust(src)) {
      v.pause();
      v.removeAttribute('src');
      v.load();
    }
    let visible = false;
    const play = () => {
      if (!visible || document.hidden) return;
      if (!v.getAttribute('src')) v.setAttribute('src', bust(src));
      v.play().catch(() => { /* autoplay refused: the poster stays */ });
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else v.pause();
    }, { rootMargin: '150px 0px' });
    const onVisibility = () => (document.hidden ? v.pause() : play());
    io.observe(v);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      v.pause();
    };
  }, [src]);

  return (
    <div className={`render-frame relative overflow-hidden bg-[#05070c] ${className}`}>
      <video
        ref={ref}
        poster={near ? bust(poster) : undefined}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        role="img"
        aria-label={label}
        width={960}
        height={600}
        className="h-full w-full object-cover"
      />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a12]/80 via-transparent to-transparent opacity-40" />
      <span aria-hidden className="render-sheen" />
    </div>
  );
};

import React, { useCallback, useRef } from 'react';

/**
 * Pointer-driven 3D tilt with a moving spotlight and glare.
 *
 * Returns handlers to spread onto any element that has the `tilt-card` class.
 * The element's CSS variables (--rx, --ry, --mx, --my) drive the effect, so
 * there is no React re-render per mouse move. The effect is skipped for touch
 * input and for visitors who prefer reduced motion.
 */
export function useTilt<T extends HTMLElement>(maxDeg = 7) {
  const frame = useRef<number | null>(null);

  const allowed = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      if (e.pointerType !== 'mouse' || !allowed()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.setProperty('--ry', `${(px - 0.5) * maxDeg * 2}deg`);
        el.style.setProperty('--rx', `${(0.5 - py) * maxDeg * 2}deg`);
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
        el.dataset.tilting = 'true';
      });
    },
    [maxDeg]
  );

  const onPointerLeave = useCallback((e: React.PointerEvent<T>) => {
    const el = e.currentTarget;
    if (frame.current) cancelAnimationFrame(frame.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    delete el.dataset.tilting;
  }, []);

  return { onPointerMove, onPointerLeave };
}

/** Decorative layers that sit inside a `tilt-card`: cursor spotlight + glare. */
export const TiltLayers: React.FC = () => (
  <>
    <span aria-hidden className="tilt-spotlight" />
    <span aria-hidden className="tilt-glare" />
  </>
);

import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const INTERACTIVE = 'a, button, [role="button"], summary, label, select, [data-cursor="link"]';
const TEXT = 'input, textarea, [contenteditable="true"]';

/**
 * Custom mouse cursor: a small dot that sits exactly on the pointer and a thin
 * ring that follows it with a soft delay. Over links and buttons the ring
 * grows and turns orange; over text fields the normal text cursor returns.
 *
 * Used on every public page (mounted once in App; off in the admin console).
 * Mouse and trackpad only. Touch screens and visitors who prefer reduced
 * motion keep the normal cursor. Positions are written straight to the DOM
 * (no React re-renders), and the animation frame stops once the ring has
 * caught up, so an idle page does no work.
 */
export const CustomCursor: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const admin = useLocation().pathname.startsWith('/admin');

  useEffect(() => {
    const root = rootRef.current;
    if (!root || admin) return;
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mouse || reduced) return;

    const ring = root.querySelector<HTMLElement>('.cc-ring');
    const dot = root.querySelector<HTMLElement>('.cc-dot');
    if (!ring || !dot) return;

    const html = document.documentElement;
    let mx = 0, my = 0, rx = 0, ry = 0;
    let raf = 0;
    let shown = false;

    const tick = () => {
      raf = 0;
      rx += (mx - rx) * 0.3;
      ry += (my - ry) * 0.3;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      if (Math.abs(mx - rx) > 0.15 || Math.abs(my - ry) > 0.15) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!shown) {
        // First move (or coming back into the window): start the ring on the pointer.
        rx = mx;
        ry = my;
        shown = true;
        html.classList.add('has-custom-cursor');
        root.dataset.visible = 'true';
      }
      const target = e.target as Element | null;
      const state = target?.closest?.(TEXT) ? 'text' : target?.closest?.(INTERACTIVE) ? 'link' : '';
      if (root.dataset.state !== state) root.dataset.state = state;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      shown = false;
      root.dataset.visible = 'false';
    };
    const onDown = () => { root.dataset.down = 'true'; };
    const onUp = () => { root.dataset.down = 'false'; };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseout', onOut);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      html.classList.remove('has-custom-cursor');
      root.dataset.visible = 'false';
    };
  }, [admin]);

  if (admin) return null;
  return (
    <div ref={rootRef} aria-hidden className="custom-cursor" data-visible="false">
      <span className="cc-ring"><span className="cc-ring-shape" /></span>
      <span className="cc-dot"><span className="cc-dot-shape" /></span>
    </div>
  );
};

export default CustomCursor;

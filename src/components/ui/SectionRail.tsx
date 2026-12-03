import React, { useEffect, useRef, useState } from 'react';

export interface RailSection {
  id: string;
  label: string;
}

/**
 * Fixed progress rail on the right edge: one tick per section. The section in
 * view gets a longer orange tick and its number; hovering a tick shows the
 * section name, and clicking flies there (see travel below). Large screens only.
 */
export const SectionRail: React.FC<{ sections: RailSection[] }> = ({ sections }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const els = sections
      .map((s, i) => ({ el: document.getElementById(s.id), i }))
      .filter((x): x is { el: HTMLElement; i: number } => Boolean(x.el));
    // A section counts as current while it crosses the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const hit = els.find((x) => x.el === e.target);
          if (hit) setActive(hit.i);
        }
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    els.forEach((x) => io.observe(x.el));
    return () => io.disconnect();
  }, [sections]);

  const go = (id: string, index: number) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.querySelector<HTMLElement>('[data-travel-root]');
    if (reduced || !root || typeof root.animate !== 'function' || busy.current) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    void travel(root, el, index > active ? 1 : -1);
  };

  // Fly to a section: the current view rushes toward you (forward) or falls
  // away (back) under a white flash, the page jumps behind it, and the new
  // section arrives from the other side.
  const busy = useRef(false);
  const travel = async (root: HTMLElement, el: HTMLElement, dir: number) => {
    busy.current = true;
    // Measure before any transform is applied.
    const targetTop = el.getBoundingClientRect().top + window.scrollY;
    const centre = () => `50% ${window.scrollY + window.innerHeight / 2}px`;
    window.dispatchEvent(new CustomEvent('aiautomy:travel', { detail: { dir } }));
    document
      .querySelector<HTMLElement>('.travel-flash')
      ?.animate(
        [{ opacity: 0 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }],
        { duration: 1000, easing: 'ease-out' },
      );
    try {
      root.style.transformOrigin = centre();
      await root.animate(
        [
          { transform: 'scale(1)', opacity: 1 },
          { transform: `scale(${dir > 0 ? 1.14 : 0.86})`, opacity: 0 },
        ],
        { duration: 420, easing: 'cubic-bezier(0.55, 0, 0.85, 0.35)', fill: 'forwards' },
      ).finished;
      root.style.opacity = '0';
      root.getAnimations().forEach((a) => a.cancel());
      window.scrollTo({ top: targetTop, behavior: 'instant' as ScrollBehavior });
      root.style.transformOrigin = centre();
      await root.animate(
        [
          { transform: `scale(${dir > 0 ? 0.86 : 1.14})`, opacity: 0 },
          { transform: 'scale(1)', opacity: 1 },
        ],
        { duration: 680, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      ).finished;
    } catch {
      el.scrollIntoView({ block: 'start' });
    } finally {
      root.getAnimations().forEach((a) => a.cancel());
      root.style.transformOrigin = '';
      root.style.opacity = '';
      busy.current = false;
    }
  };

  return (
    <nav aria-label="Page sections" className="section-rail hidden lg:flex">
      <ol>
        {sections.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(s.id, i)}
                aria-label={`Go to ${s.label}`}
                aria-current={on ? 'true' : undefined}
                className={`rail-item${on ? ' is-active' : ''}`}
              >
                <span className="rail-num" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <span className="rail-name" aria-hidden>{s.label}</span>
                <span className="rail-tick" aria-hidden />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default SectionRail;

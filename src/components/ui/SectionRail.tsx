import React, { useEffect, useState } from 'react';

export interface RailSection {
  id: string;
  label: string;
}

/**
 * Fixed progress rail on the right edge: one tick per section. The section in
 * view gets a longer orange tick and its number; hovering a tick shows the
 * section name, and clicking scrolls there. Large screens only.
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

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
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
                onClick={() => go(s.id)}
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

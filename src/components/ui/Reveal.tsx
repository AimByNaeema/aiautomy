import React, { useEffect, useRef } from 'react';

type RevealProps = {
  as?: keyof React.JSX.IntrinsicElements;
  delay?: number;
  className?: string;
  children: React.ReactNode;
  id?: string;
};

/**
 * Lightweight scroll reveal (IntersectionObserver + CSS). Content is visible
 * by default; the hidden starting state only applies once JS has added the
 * `js-reveal` class, and is disabled for prefers-reduced-motion.
 */
export const Reveal: React.FC<RevealProps> = ({ as = 'div', delay = 0, className = '', children, id }) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal ${className}`}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
};

export const SectionHeading: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
  as?: 'h1' | 'h2';
}> = ({ eyebrow, title, intro, align = 'left', className = '', as = 'h2' }) => {
  const H = as;
  return (
    <Reveal className={`${align === 'center' ? 'text-center mx-auto' : ''} max-w-3xl ${className}`}>
      <p className="eyebrow mb-5 flex items-center gap-3 justify-start">
        {align === 'left' && <span className="h-px w-8 bg-orange-400/60" aria-hidden />}
        <span className={align === 'center' ? 'mx-auto' : ''}>{eyebrow}</span>
      </p>
      <H className="heading-wipe font-display text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02] font-semibold text-[var(--color-ivory)]">
        {title}
      </H>
      {intro && <p className={`mt-6 text-base md:text-lg leading-relaxed text-[var(--color-ivory-dim)] max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>{intro}</p>}
    </Reveal>
  );
};

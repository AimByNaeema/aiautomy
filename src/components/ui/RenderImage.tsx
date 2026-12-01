import React from 'react';
import { CARD_PHOTOS, cardPhotoUrl } from '../../data/cardPhotos';

/**
 * Card imagery. Uses real photography from data/cardPhotos.ts when a photo is
 * listed for the key; otherwise falls back to the original AIAUTOMY 3D render
 * (public/images/renders/<key>-{640,1200}.webp, made by scripts/render-studio).
 * Loaded lazily with a responsive srcset.
 */
export type RenderKey =
  | 'web-3d-development' | 'ai-agents' | 'business-automation' | 'ai-marketing' | 'ai-video'
  | 'ai-seo' | 'lead-generation' | 'ecommerce-ai' | 'data-intelligence' | 'custom-engineering'
  | 'ecommerce-retail' | 'real-estate' | 'restaurants-hospitality' | 'healthcare-admin'
  | 'professional-services' | 'marketing-advertising' | 'education' | 'saas-technology'
  | 'finance-operations' | 'startups' | 'local-businesses';

/** Photo-only keys (no 3D render exists for these). */
export type PhotoKey =
  | 'project-ecommerce-growth-ai' | 'project-cafebot' | 'project-reel-lab'
  | 'project-orbit-3d-launch' | 'project-flowline-automation' | 'project-pulse-dashboard'
  | 'home-ecommerce-growth-ai' | 'home-cafebot' | 'home-orbit-3d-launch' | 'home-flowline-automation';
export type CardImageKey = RenderKey | PhotoKey;

export const renderSrc = (key: RenderKey, w: 640 | 1200 = 1200) => `/images/renders/${key}-${w}.webp`;

/** Best image URL for a card key at a given width (photo first, render fallback). */
export const cardImageSrc = (key: CardImageKey, w: 640 | 1200 = 1200) => {
  const photo = CARD_PHOTOS[key];
  return photo ? cardPhotoUrl(photo.id, w) : renderSrc(key as RenderKey, w);
};

type Props = {
  name: CardImageKey;
  /** Fallback alt text; a listed photo uses its own, more specific description. */
  alt: string;
  className?: string;
  imgClassName?: string;
  /** CSS sizes attribute; defaults suit a card in a 2–3 column grid. */
  sizes?: string;
  priority?: boolean;
  /** 'render' forces the 3D studio render even when a photo exists. */
  variant?: 'photo' | 'render';
};

export const RenderImage: React.FC<Props> = ({ name, alt, className = '', imgClassName = '', sizes = '(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw', priority, variant = 'photo' }) => {
  const photo = variant === 'render' ? undefined : CARD_PHOTOS[name];
  const src = (w: 640 | 1200) => (photo ? cardPhotoUrl(photo.id, w) : renderSrc(name as RenderKey, w));
  return (
    <div className={`render-frame relative overflow-hidden bg-[#0b1020] ${className}`}>
      <img
        src={src(1200)}
        srcSet={`${src(640)} 640w, ${src(1200)} 1200w`}
        sizes={sizes}
        alt={photo?.alt ?? alt}
        width={1200}
        height={750}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`render-img h-full w-full object-cover ${photo ? 'photo-grade' : ''} ${imgClassName}`}
      />
      {/* soft fade into the card surface + slow light sweep on hover */}
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a12] via-transparent to-transparent opacity-80" />
      {photo && <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-blue-600/15 mix-blend-soft-light" />}
      <span aria-hidden className="render-sheen" />
    </div>
  );
};

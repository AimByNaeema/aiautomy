import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { usePageMetadata } from '../hooks/usePageMetadata';

/**
 * Shown for any URL that is not a real page. The server answers these with a
 * 404 status (see serve-static.js), and the page itself is marked noindex so
 * a mistyped or old link never ends up in search results as a copy of home.
 */
export const NotFoundPage: React.FC = () => {
  usePageMetadata({
    title: 'Page not found | AIAUTOMY',
    description: 'This page does not exist. Explore AIAUTOMY services or start a project.',
    noIndex: true,
  });

  return (
    <PageHero
      eyebrow="404 · Page not found"
      title="This page doesn’t exist."
      intro="The link may be old or mistyped. These are the best places to continue:"
    >
      <div className="flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">
          Go to the homepage <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
        <Link to="/services" className="btn-ghost">Explore services</Link>
        <Link to="/contact" className="btn-ghost">Start a project</Link>
      </div>
    </PageHero>
  );
};

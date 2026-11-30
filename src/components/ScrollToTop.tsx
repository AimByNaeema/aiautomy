import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to the top on route change, or to the element matching the URL hash
 * (e.g. /industries#real-estate) once a lazily loaded page has rendered it.
 */
export function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let timer = 0;
    const attempt = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tries++ < 30) {
        timer = window.setTimeout(attempt, 60);
      }
    };
    timer = window.setTimeout(attempt, 80);
    return () => clearTimeout(timer);
  }, [pathname, search, hash]);

  return null;
}

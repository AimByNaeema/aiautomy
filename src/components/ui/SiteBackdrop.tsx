import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useCanRun3D } from '../../hooks/useCanRun3D';

const LightFieldBackground = lazy(() => import('../three/LightFieldBackground'));

/**
 * Site-wide 3D light backdrop behind every public page (not the admin
 * console). Mounted once for the whole app, so the WebGL scene keeps running
 * across page changes instead of restarting. It starts after the first paint
 * when the browser is idle; devices without a real GPU, or visitors who prefer
 * reduced motion, get the same soft lights as a still, CSS-only layer.
 */
export const SiteBackdrop: React.FC = () => {
  const { pathname } = useLocation();
  const canRun3D = useCanRun3D();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!canRun3D) return;
    const t = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(t);
  }, [canRun3D]);

  if (pathname.startsWith('/admin')) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 home-starfield" />
      <div className="travel-flash absolute inset-0 opacity-0" />
      {ready && (
        <Suspense fallback={null}>
          <LightFieldBackground className="absolute inset-0 animate-backdrop-in" />
        </Suspense>
      )}
      {/* keeps the centre column calm so text always reads clearly */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,7,12,0.35)_0%,rgba(5,7,12,0.08)_55%,transparent_80%)]" />
    </div>
  );
};

export default SiteBackdrop;

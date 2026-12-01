import { useEffect, useState } from 'react';

/** Decide whether to run the live WebGL scene or the static fallback. */
export function useCanRun3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
      const saveData = Boolean(nav.connection?.saveData);
      const lowCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency < 4;
      const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4;
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!reduced && !saveData && !lowCpu && !lowMem && gl) {
        // Defer until the browser is idle so text and CTAs paint first.
        const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
        if (w.requestIdleCallback) w.requestIdleCallback(() => setOk(true), { timeout: 1200 });
        else setTimeout(() => setOk(true), 300);
      }
    } catch {
      setOk(false);
    }
  }, []);
  return ok;
}


import { useEffect, useState } from 'react';

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;

/**
 * True only when WebGL runs on a real GPU. Without one the browser draws every
 * 3D frame on the CPU, which keeps the page busy and slow to respond, so those
 * devices get the static design instead.
 */
function hardwareWebGL(): boolean {
  const canvas = document.createElement('canvas');
  const opts = { failIfMajorPerformanceCaveat: true };
  const gl = (canvas.getContext('webgl2', opts) || canvas.getContext('webgl', opts)) as WebGLRenderingContext | null;
  if (!gl) return false;
  let renderer = '';
  try {
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
  } catch {
    renderer = '';
  }
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return !SOFTWARE_RENDERER.test(renderer);
}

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
      const gl = hardwareWebGL();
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


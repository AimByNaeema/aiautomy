import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Abstract rotating "network globe" for the closing call-to-action.
 * A dotted sphere with animated orange arcs: it suggests remote, worldwide
 * delivery without plotting any real office or client location.
 *
 * Performance: lazy-loaded, pixel ratio capped, fewer points on small screens,
 * render loop paused while off-screen or when the tab is hidden, and every
 * GPU resource disposed on unmount.
 */
const NetworkGlobe: React.FC<{ className?: string }> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const small = window.innerWidth < 768;
    let width = mount.clientWidth || 800;
    let height = mount.clientHeight || 800;

    const renderer = new THREE.WebGLRenderer({ antialias: !small, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.6));
    renderer.setSize(width, height);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.4);

    const R = 2;
    const globe = new THREE.Group();
    globe.rotation.x = 0.35;
    scene.add(globe);

    // Occluding core so the far side of the dot sphere stays hidden
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x070a12 });
    const core = new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 64, 32), coreMat);
    globe.add(core);

    // Fibonacci dot sphere
    const N = small ? 1100 : 2200;
    const pos = new Float32Array(N * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pos[i * 3] = Math.cos(t) * r * R;
      pos[i * 3 + 1] = y * R;
      pos[i * 3 + 2] = Math.sin(t) * r * R;
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dotMat = new THREE.PointsMaterial({ color: 0xd9d4ca, size: small ? 0.026 : 0.022, transparent: true, opacity: 0.75, depthWrite: false });
    globe.add(new THREE.Points(dotGeo, dotMat));

    // Soft halo behind the globe: a ring-shaped radial gradient sprite
    const hc = document.createElement('canvas');
    hc.width = hc.height = 256;
    const hx = hc.getContext('2d')!;
    const hg = hx.createRadialGradient(128, 128, 0, 128, 128, 128);
    hg.addColorStop(0, 'rgba(255,107,31,0)');
    hg.addColorStop(0.71, 'rgba(255,107,31,0)');
    hg.addColorStop(0.76, 'rgba(255,128,60,0.5)');
    hg.addColorStop(0.82, 'rgba(255,107,31,0.08)');
    hg.addColorStop(0.9, 'rgba(255,107,31,0)');
    hx.fillStyle = hg;
    hx.fillRect(0, 0, 256, 256);
    const haloTex = new THREE.CanvasTexture(hc);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, opacity: 0.7 }));
    halo.scale.setScalar(R * 2.75);
    halo.position.z = -0.5;
    scene.add(halo);

    // Animated arcs between seeded points on the surface
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const onSphere = () => {
      const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      return new THREE.Vector3(Math.cos(th) * s, u, Math.sin(th) * s).multiplyScalar(R);
    };
    type Arc = { line: THREE.Line; head: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; count: number; offset: number; speed: number };
    const arcs: Arc[] = [];
    const ARC_SEG = 64;
    const headGeo = new THREE.SphereGeometry(0.03, 12, 8);
    const endGeo = new THREE.SphereGeometry(0.018, 10, 6);
    const arcCount = small ? 7 : 12;
    for (let i = 0; i < arcCount; i++) {
      const a = onSphere();
      let b = onSphere();
      let guard = 0;
      while (a.angleTo(b) < 0.6 && guard++ < 10) b = onSphere();
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R * (1.25 + a.angleTo(b) * 0.22));
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(ARC_SEG));
      const m = new THREE.LineBasicMaterial({ color: i % 4 === 0 ? 0x8fb0ff : 0xff8a3d, transparent: true, opacity: 0.85 });
      const line = new THREE.Line(g, m);
      line.geometry.setDrawRange(0, 0);
      globe.add(line);
      const head = new THREE.Mesh(headGeo, new THREE.MeshBasicMaterial({ color: 0xffe2c8 }));
      globe.add(head);
      // endpoint markers
      [a, b].forEach((p) => {
        const dot = new THREE.Mesh(endGeo, new THREE.MeshBasicMaterial({ color: 0xff6b1f }));
        dot.position.copy(p);
        globe.add(dot);
      });
      arcs.push({ line, head, curve, count: ARC_SEG + 1, offset: rnd() * 4, speed: 0.22 + rnd() * 0.18 });
    }

    // Pointer tilt
    let tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.5;
      ty = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      width = mount.clientWidth || width;
      height = mount.clientHeight || height;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '100px' });
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      globe.rotation.y = t * 0.07 + tx;
      globe.rotation.x += (0.35 + ty - globe.rotation.x) * 0.04;
      for (const a of arcs) {
        // 0→1 draw, hold, then erase from the start
        const cycle = ((t * a.speed + a.offset) % 1.6) / 1.6;
        const grow = Math.min(1, cycle / 0.55);
        const fade = cycle > 0.75 ? (cycle - 0.75) / 0.25 : 0;
        const start = Math.floor(fade * a.count);
        const end = Math.floor(grow * a.count);
        a.line.geometry.setDrawRange(start, Math.max(0, end - start));
        a.head.visible = grow < 1;
        a.head.position.copy(a.curve.getPoint(Math.min(1, grow)));
      }
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose?.();
      });
      haloTex.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={className} />;
};

export default NetworkGlobe;

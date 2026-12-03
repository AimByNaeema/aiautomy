import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * "Neural Flow" — the full-page 3D backdrop for the home page.
 *
 * One fixed WebGL canvas behind all content. A single point cloud morphs
 * between four formations as the visitor scrolls the page:
 *   0. a slowly turning galaxy disc        (hero)
 *   1. a rolling data landscape            (services)
 *   2. a double helix — "business DNA"     (work, demos, industries)
 *   3. a glowing ring portal               (process → final call to action)
 * Every formation is stored as a vertex attribute and blended on the GPU, so
 * scrolling costs nothing on the CPU. Particles also drift with animated
 * noise and lean toward the pointer.
 *
 * Performance: one draw call; fewer particles on small screens; pixel ratio
 * capped; rendering paused while the tab is hidden; everything disposed on
 * unmount. The parent only mounts this when useCanRun3D() allows it.
 */
const NeuralFlowBackground: React.FC<{ className?: string }> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const small = window.innerWidth < 768;
    let W = window.innerWidth;
    let H = window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.set(0, 0, 14);

    // ---------------------------------------------------------------- shapes
    const N = small ? 4200 : 9000;
    let seed = 1337;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const gauss = () => {
      let u = 0, v = 0;
      while (u === 0) u = rnd();
      while (v === 0) v = rnd();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };

    const A = new Float32Array(N * 3); // galaxy
    const B = new Float32Array(N * 3); // landscape
    const C = new Float32Array(N * 3); // helix
    const D = new Float32Array(N * 3); // ring portal
    const seeds = new Float32Array(N);
    const tones = new Float32Array(N);

    const cols = Math.ceil(Math.sqrt(N * 2.2));
    const rows = Math.ceil(N / cols);

    for (let i = 0; i < N; i++) {
      const t = i / N;
      // A — 3-arm spiral galaxy, tilted
      const arm = i % 3;
      const r = Math.pow(rnd(), 0.65) * 9 + 0.3;
      const ang = arm * ((Math.PI * 2) / 3) + r * 0.55 + gauss() * 0.22;
      const ax = Math.cos(ang) * r + gauss() * 0.25;
      const az = Math.sin(ang) * r + gauss() * 0.25;
      const ay = gauss() * 0.18 * (1.2 - r / 10);
      // tilt the disc toward the camera
      A[i * 3] = ax;
      A[i * 3 + 1] = ay * Math.cos(1.05) - az * Math.sin(1.05) + 0.5;
      A[i * 3 + 2] = ay * Math.sin(1.05) + az * Math.cos(1.05) - 2;

      // B — rolling landscape grid seen from above
      const gx = (i % cols) / (cols - 1) - 0.5;
      const gz = Math.floor(i / cols) / (rows - 1) - 0.5;
      const bx = gx * 30;
      const bz = gz * 22 - 4;
      B[i * 3] = bx;
      B[i * 3 + 1] = Math.sin(bx * 0.35) * 0.9 + Math.cos(bz * 0.45 + bx * 0.12) * 0.8 - 3.2;
      B[i * 3 + 2] = bz;

      // C — double helix lying across the screen, with rungs
      const strand = i % 5; // 0,1 strands; 2..4 rungs/haze
      const u = t * Math.PI * 2 * 4.5;
      const hx = (t - 0.5) * 26;
      if (strand < 2) {
        const ph = u + strand * Math.PI;
        C[i * 3] = hx + gauss() * 0.06;
        C[i * 3 + 1] = Math.cos(ph) * 2.3 + gauss() * 0.08;
        C[i * 3 + 2] = Math.sin(ph) * 2.3 + gauss() * 0.08;
      } else if (strand === 2) {
        const k = rnd() * 2 - 1;
        C[i * 3] = hx;
        C[i * 3 + 1] = Math.cos(u) * 2.3 * k;
        C[i * 3 + 2] = Math.sin(u) * 2.3 * k;
      } else {
        const rr = 3 + Math.abs(gauss()) * 2.5;
        const aa = rnd() * Math.PI * 2;
        C[i * 3] = hx + gauss() * 0.6;
        C[i * 3 + 1] = Math.cos(aa) * rr;
        C[i * 3 + 2] = Math.sin(aa) * rr - 1;
      }

      // D — ring portal (torus) with a soft inner vortex
      const ring = rnd() < 0.78;
      const ta = rnd() * Math.PI * 2;
      if (ring) {
        const tb = rnd() * Math.PI * 2;
        const R = 5.2, rr = 0.35 + Math.abs(gauss()) * 0.35;
        D[i * 3] = (R + Math.cos(tb) * rr) * Math.cos(ta);
        D[i * 3 + 1] = (R + Math.cos(tb) * rr) * Math.sin(ta);
        D[i * 3 + 2] = Math.sin(tb) * rr - 1;
      } else {
        const rr = Math.pow(rnd(), 0.5) * 4.6;
        D[i * 3] = Math.cos(ta + rr * 0.6) * rr;
        D[i * 3 + 1] = Math.sin(ta + rr * 0.6) * rr;
        D[i * 3 + 2] = -1.5 - rr * 0.3 + gauss() * 0.2;
      }

      seeds[i] = rnd();
      // 0 = ivory, 1 = orange, 2 = blue
      const c = rnd();
      tones[i] = c < 0.5 ? 0 : c < 0.82 ? 1 : 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(A, 3));
    geo.setAttribute('aB', new THREE.BufferAttribute(B, 3));
    geo.setAttribute('aC', new THREE.BufferAttribute(C, 3));
    geo.setAttribute('aD', new THREE.BufferAttribute(D, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geo.setAttribute('aTone', new THREE.BufferAttribute(tones, 1));

    const uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uSize: { value: (small ? 120 : 105) * renderer.getPixelRatio() },
      uOrange: { value: new THREE.Color(0xff7a2e) },
      uBlue: { value: new THREE.Color(0x5b8cff) },
      uIvory: { value: new THREE.Color(0xf3eee4) },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aB; attribute vec3 aC; attribute vec3 aD;
        attribute float aSeed; attribute float aTone;
        uniform float uTime; uniform float uMorph; uniform vec2 uPointer; uniform float uSize;
        uniform vec3 uOrange; uniform vec3 uBlue; uniform vec3 uIvory;
        varying vec3 vColor; varying float vAlpha;

        vec3 morph(float m) {
          // each particle travels with a small personal delay for an organic hand-off
          float d = (aSeed - 0.5) * 0.12;
          float a = smoothstep(0.0, 1.0, clamp(m + d, 0.0, 1.0));
          float b = smoothstep(0.0, 1.0, clamp(m - 1.0 + d, 0.0, 1.0));
          float c = smoothstep(0.0, 1.0, clamp(m - 2.0 + d, 0.0, 1.0));
          vec3 p = mix(position, aB, a);
          p = mix(p, aC, b);
          p = mix(p, aD, c);
          return p;
        }

        void main() {
          vec3 p = morph(uMorph);
          float t = uTime;
          // slow formation-specific motion
          float galaxy = 1.0 - smoothstep(0.0, 0.8, uMorph);
          float helix = smoothstep(1.4, 2.0, uMorph) * (1.0 - smoothstep(2.4, 3.0, uMorph));
          float portal = smoothstep(2.4, 3.0, uMorph);
          float land = smoothstep(0.3, 1.0, uMorph) * (1.0 - smoothstep(1.2, 1.8, uMorph));
          // galaxy spin
          float ga = t * 0.04 * galaxy;
          p.xz = mat2(cos(ga), -sin(ga), sin(ga), cos(ga)) * p.xz;
          // landscape waves roll toward the viewer
          p.y += land * (sin(p.x * 0.35 + t * 0.6) * 0.45 + cos(p.z * 0.5 - t * 0.5) * 0.35);
          // helix twists around its axis
          float ha = t * 0.25 * helix;
          p.yz = mat2(cos(ha), -sin(ha), sin(ha), cos(ha)) * p.yz;
          // portal rotates in its plane
          float pa = t * 0.06 * portal;
          p.xy = mat2(cos(pa), -sin(pa), sin(pa), cos(pa)) * p.xy;
          // per-particle drift
          p += vec3(
            sin(t * 0.5 + aSeed * 40.0),
            cos(t * 0.4 + aSeed * 31.0),
            sin(t * 0.3 + aSeed * 17.0)
          ) * 0.06;
          // lean toward the pointer
          p.x += uPointer.x * 1.4 * (0.4 + aSeed);
          p.y += uPointer.y * 1.0 * (0.4 + aSeed);

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float twinkle = 0.65 + 0.35 * sin(t * (1.0 + aSeed * 2.0) + aSeed * 60.0);
          gl_PointSize = uSize * (0.35 + aSeed * 0.75) / -mv.z;

          vColor = aTone < 0.5 ? uIvory : (aTone < 1.5 ? uOrange : uBlue);
          // fade with depth so near/far particles never overpower the content
          float depth = smoothstep(30.0, 4.0, -mv.z);
          vAlpha = twinkle * depth * (aTone < 0.5 ? 0.7 : 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor; varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          if (d > 0.5) discard;
          float core = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vColor, vAlpha * core * core);
        }
      `,
    });

    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);

    // ---------------------------------------------------------------- input
    let targetMorph = 0;
    const readScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      // Hold each formation for most of its stretch of page, then hand off
      // quickly, so every shape is clearly readable while you scroll.
      const st = Math.min(3, p * 3.3);
      const f = st - Math.floor(st);
      const k = Math.min(1, Math.max(0, (f - 0.55) / 0.45));
      targetMorph = st >= 3 ? 3 : Math.floor(st) + k * k * (3 - 2 * k);
    };
    readScroll();
    let morph = targetMorph;

    const pointer = new THREE.Vector2();
    const pointerTarget = new THREE.Vector2();
    const onMove = (e: PointerEvent) => {
      pointerTarget.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', readScroll);
    window.addEventListener('resize', onResize);
    if (window.matchMedia('(pointer: fine)').matches) window.addEventListener('pointermove', onMove, { passive: true });

    // ---------------------------------------------------------------- loop
    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const t = clock.getElapsedTime();
      morph += (targetMorph - morph) * 0.045;
      pointer.lerp(pointerTarget, 0.07);
      uniforms.uTime.value = t;
      uniforms.uMorph.value = morph;
      uniforms.uPointer.value.copy(pointer);
      // gentle camera drift that also follows the page
      camera.position.x = Math.sin(t * 0.05) * 0.6 + pointer.x * 1.4;
      camera.position.y = Math.cos(t * 0.04) * 0.4 + pointer.y * 0.9;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', readScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={className} />;
};

export default NeuralFlowBackground;

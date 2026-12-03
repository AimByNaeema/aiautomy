import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-page light field behind the home page: soft coloured lights floating
 * at different depths, an aurora band and faint light beams, all drawn in one
 * fragment shader on a single full-screen quad.
 *
 * The mouse moves the "camera": near lights shift more than far ones, which
 * gives the 3D depth, and the beams swing toward the pointer. Scrolling the
 * page slowly drifts the lights. Rendered at reduced resolution (it is all
 * soft light, so nothing is lost) and paused while the tab is hidden.
 */
const FRAGMENT = /* glsl */ `
  precision highp float;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  // A soft light at a 3D position: deeper lights move less with the pointer.
  vec3 glow(vec2 uv, vec3 pos, vec3 col, float size) {
    vec2 p = pos.xy / pos.z + uPointer * (0.42 / pos.z);
    float d = length(uv - p);
    float r = size / pos.z;
    float halo = exp(-(d * d) / (r * r));
    float core = (r * 0.018) / (d * d + r * 0.018);
    return col * (halo * 0.36 + core * 0.16);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
    float t = uTime;
    float s = uScroll;
    vec3 col = vec3(0.0);

    // Floating lights (brand orange and blue, with teal and violet accents)
    col += glow(uv, vec3(0.62 + 0.22 * sin(t * 0.11), 0.16 + 0.18 * cos(t * 0.13) + sin(s * 0.6) * 0.18, 1.25), vec3(1.0, 0.42, 0.12), 0.55);
    col += glow(uv, vec3(-0.75 + 0.2 * cos(t * 0.09), 0.38 + 0.15 * sin(t * 0.12) - sin(s * 0.5) * 0.2, 1.8), vec3(0.24, 0.46, 1.0), 0.7);
    col += glow(uv, vec3(-0.25 + 0.3 * sin(t * 0.07 + 1.0), -0.5 + 0.15 * cos(t * 0.1) + cos(s * 0.4) * 0.2, 2.4), vec3(0.08, 0.7, 0.62), 0.8);
    col += glow(uv, vec3(0.95 + 0.15 * cos(t * 0.08), -0.55 + 0.2 * sin(t * 0.11) - cos(s * 0.55) * 0.15, 1.55), vec3(0.62, 0.3, 1.0), 0.45);
    col += glow(uv, vec3(0.15 + 0.45 * sin(t * 0.17), 0.05 + 0.3 * sin(t * 0.21) + sin(s * 0.9) * 0.1, 0.85), vec3(1.0, 0.68, 0.38), 0.16);

    // Aurora band across the top, drifting with time and the pointer
    float wave = 0.32 + 0.07 * sin(uv.x * 1.6 + t * 0.15) - uPointer.y * 0.06;
    float y = uv.y - wave;
    float curtain = fbm(vec2(uv.x * 1.5 + t * 0.05 + uPointer.x * 0.25, t * 0.08 + s * 0.15));
    float streaks = 0.55 + 0.45 * noise(vec2(uv.x * 26.0 + uPointer.x * 2.0, t * 0.25));
    float band = exp(-y * y * 20.0) * smoothstep(0.3, 0.85, curtain) * streaks;
    vec3 aurora = mix(vec3(0.06, 0.6, 0.55), vec3(0.28, 0.42, 1.0), clamp(uv.x * 0.6 + 0.5, 0.0, 1.0));
    col += aurora * band * 0.26;

    // Faint light beams from above that swing toward the pointer
    vec2 src = vec2(0.45 + uPointer.x * 0.35, 0.95);
    vec2 dv = uv - src;
    float ang = atan(dv.x, -dv.y);
    float rays = fbm(vec2(ang * 7.0 + t * 0.04, t * 0.06));
    float beams = pow(rays, 3.0) * smoothstep(1.8, 0.0, length(dv)) * smoothstep(1.1, 0.0, abs(ang));
    col += vec3(1.0, 0.6, 0.32) * beams * 0.16;

    // Soft tone map, then a little grain so gradients never band
    col = 1.0 - exp(-col * 1.15);
    col += vec3(0.0196, 0.0275, 0.047) * (1.0 - col); // site background (#05070c) underneath
    col += (hash(gl_FragCoord.xy + fract(t)) - 0.5) / 255.0 * 2.0;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const VERTEX = /* glsl */ `
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const LightFieldBackground: React.FC<{ className?: string }> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const small = window.innerWidth < 768;
    const scale = small ? 0.4 : 0.5;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(1);
    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    mount.appendChild(canvas);

    const uniforms = {
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    };
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, depthWrite: false, depthTest: false });
    scene.add(new THREE.Mesh(geo, mat));

    const resize = () => {
      const w = Math.max(1, Math.round(window.innerWidth * scale));
      const h = Math.max(1, Math.round(window.innerHeight * scale));
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w, h);
    };
    resize();

    const pointer = new THREE.Vector2();
    const target = new THREE.Vector2();
    const onMove = (e: PointerEvent) => {
      target.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    if (window.matchMedia('(pointer: fine)').matches) window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    let scroll = window.scrollY / window.innerHeight;
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      pointer.lerp(target, 0.09);
      scroll += (window.scrollY / window.innerHeight - scroll) * 0.08;
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uPointer.value.copy(pointer);
      uniforms.uScroll.value = scroll;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      mount.removeChild(canvas);
    };
  }, []);

  return <div ref={mountRef} className={className} />;
};

export default LightFieldBackground;

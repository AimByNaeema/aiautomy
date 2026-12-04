import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-page light field behind the home page, drawn in one fragment shader on
 * a full-screen quad: dim navy-blue lighting placed at different depths, a few bright white lights with a small star flare that
 * flashes now and then, and a shooting star that crosses the page every few
 * seconds, flying in from the distance with a fading tail. The background colour stays the site's dark ink.
 *
 * The mouse moves the "camera": near lights shift more than far ones, which
 * gives the 3D depth. Scrolling flies the camera forward through the white
 * lights (they pass by and come back from the distance), and jumping between
 * sections from the side rail makes them rush past (forward or back). Rendered at reduced resolution (it is all
 * soft light, so nothing is lost) and paused while the tab is hidden.
 */
const FRAGMENT = /* glsl */ `
  precision highp float;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform float uWarp;   // -1..1 while travelling between sections (forward > 0)

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  // Project a light at depth z: near lights move more with the pointer, and
  // while travelling they rush outward (forward) or inward (back).
  vec2 project(vec3 pos) {
    vec2 p = pos.xy / pos.z + uPointer * (0.42 / pos.z);
    return p * (1.0 + uWarp * 0.9 / pos.z);
  }

  // Soft coloured glow, kept dim so the page stays the same dark colour.
  vec3 glow(vec2 uv, vec3 pos, vec3 col, float size) {
    float d = length(uv - project(pos));
    float r = size / pos.z;
    return col * exp(-(d * d) / (r * r));
  }

  // Bright white light with a small star flare that flashes now and then.
  vec3 flare(vec2 uv, vec3 pos, float phase) {
    vec2 d = uv - project(pos);
    float r = length(d);
    float tw = pow(max(0.0, sin(uTime * 0.55 + phase)), 24.0);    // occasional flash
    float pulse = 0.75 + 0.25 * sin(uTime * 2.1 + phase * 3.0);  // gentle shimmer
    float core = 0.00045 / (r * r + 0.00045);
    float halo = exp(-r * r * 28.0) * 0.35;
    float streak = exp(-abs(d.y) * 260.0) * exp(-abs(d.x) * 5.0) + exp(-abs(d.x) * 260.0) * exp(-abs(d.y) * 5.0);
    float s = (core + halo) * pulse + streak * (0.25 + 1.4 * tw) + halo * 2.2 * tw;
    return vec3(1.0, 0.97, 0.92) * s / pos.z;
  }

  // Scroll journey: as the page scrolls, the white lights travel toward the
  // viewer and pass by, then come back from the distance (wrapping depth).
  float travelZ(float z0) { return 0.75 + mod(z0 - 0.75 - uScroll * 0.8, 2.6); }
  float travelFade(float z) { return smoothstep(0.75, 0.95, z) * smoothstep(3.35, 2.9, z); }

  // A shooting star: every few seconds one light flies corner to corner
  // across the page, from far away toward the viewer, with a fading tail.
  // It takes the four diagonals in turn, so every corner gets one.
  vec3 comet(vec2 uv) {
    float period = 4.0;
    float cycle = floor(uTime / period);
    float sec = fract(uTime / period) * period;
    float dur = 1.15;
    if (sec > dur) return vec3(0.0);
    float k = sec / dur;
    float hw = 0.5 * uRes.x / uRes.y + 0.2;
    float hh = 0.68;
    float m = mod(cycle, 4.0);
    vec2 a = m < 0.5 ? vec2(-hw, hh) : m < 1.5 ? vec2(hw, hh) : m < 2.5 ? vec2(hw, -hh) : vec2(-hw, -hh);
    vec2 b = -a;
    float e = 1.0 - pow(1.0 - k, 1.4);
    float z = mix(2.3, 0.95, e);                       // comes closer as it travels
    vec2 head = mix(a, b, e) + uPointer * (0.42 / z);  // same 3D parallax as the lights
    vec2 dir = normalize(b - a);
    vec2 d = uv - head;
    float along = dot(d, -dir);                        // distance behind the head
    float perp = length(d + dir * along);
    float len = 0.9 / z;
    float width = 0.00012 + max(along, 0.0) * 0.0009;
    float tail = step(0.0, along) * exp(-along / len * 2.6) * exp(-(perp * perp) / width);
    float r = dot(d, d);
    float headGlow = 0.0008 / (r + 0.0008) + exp(-r * 55.0) * 0.5;
    float fade = smoothstep(0.0, 0.1, k) * smoothstep(1.0, 0.82, k);
    vec3 c = vec3(1.0, 0.96, 0.9) * (headGlow * 1.6 + tail * 1.7) + vec3(0.55, 0.7, 1.0) * tail * 0.35;
    return c * fade * (1.2 / z);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
    float t = uTime;
    float s = uScroll;
    vec3 col = vec3(0.0);

    // Navy-blue lighting only (one tone), placed at different depths
    col += glow(uv, vec3(0.95 + 0.12 * sin(t * 0.09), 0.55 + 0.1 * cos(t * 0.11) - sin(s * 0.5) * 0.12, 1.7), vec3(0.24, 0.46, 1.0) * 0.16, 1.1);
    col += glow(uv, vec3(-0.95 + 0.12 * cos(t * 0.08), -0.55 + 0.1 * sin(t * 0.1) + sin(s * 0.45) * 0.12, 1.7), vec3(0.12, 0.24, 0.62) * 0.13, 1.0);
    col += glow(uv, vec3(0.5 + 0.18 * sin(t * 0.13), 0.0 + 0.12 * cos(t * 0.17) + sin(s * 0.8) * 0.1, 1.1), vec3(0.25, 0.45, 1.0) * 0.06, 0.35);
    col += glow(uv, vec3(-0.35 + 0.2 * sin(t * 0.07), 0.35 + 0.1 * cos(t * 0.09), 2.4), vec3(0.3, 0.5, 1.0) * 0.06, 0.8);

    // White lights at different depths; scrolling flies you through them
    float z1 = travelZ(1.0), z2 = travelZ(1.9), z3 = travelZ(1.5);
    col += flare(uv, vec3(0.42 + 0.05 * sin(t * 0.2), 0.36 + 0.04 * cos(t * 0.23), z1), 0.0) * travelFade(z1);
    col += flare(uv, vec3(-0.9 + 0.06 * cos(t * 0.15), 0.42, z2), 2.1) * 0.6 * travelFade(z2);
    col += flare(uv, vec3(0.95, -0.42 + 0.05 * sin(t * 0.18), z3), 4.3) * 0.5 * travelFade(z3);

    // A few small blue-white lights that pass by while scrolling
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      float zi = travelZ(0.9 + fi * 0.52);
      vec2 xy = vec2(sin(fi * 2.4 + 0.7) * 0.85, cos(fi * 1.7 + 0.3) * 0.45);
      col += glow(uv, vec3(xy, zi), vec3(0.6, 0.75, 1.0) * 0.22 * travelFade(zi), 0.05);
    }

    col += comet(uv);

    col = 1.0 - exp(-col);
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
      uWarp: { value: 0 },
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

    // Section-to-section travel (see SectionRail): lights rush past for ~1 s.
    let travelStart = -10;
    let travelDir = 0;
    const onTravel = (e: Event) => {
      travelDir = (e as CustomEvent<{ dir: number }>).detail?.dir ?? 0;
      travelStart = clock.getElapsedTime();
    };
    window.addEventListener('aiautomy:travel', onTravel);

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
      const k = (clock.getElapsedTime() - travelStart) / 1.0;
      uniforms.uWarp.value = k >= 0 && k <= 1 ? travelDir * Math.sin(k * Math.PI) : 0;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      window.removeEventListener('aiautomy:travel', onTravel);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      mount.removeChild(canvas);
    };
  }, []);

  return <div ref={mountRef} className={className} />;
};

export default LightFieldBackground;

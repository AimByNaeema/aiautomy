// AIAUTOMY render studio: original, on-brand 3D illustrations for site cards.
// Each scene shares one stage (dark floor, warm key light, cool rim, bloom)
// so the whole set reads as one consistent art direction.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const W = 1600, H = 1000;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
document.body.appendChild(renderer.domElement);
const pmrem = new THREE.PMREMGenerator(renderer);
const ENV = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const ORANGE = 0xff6b1f, BLUE = 0x3d7bff;
const M = {
  graphite: () => new THREE.MeshPhysicalMaterial({ color: 0x23283a, metalness: 0.9, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
  chrome: () => new THREE.MeshPhysicalMaterial({ color: 0xdfe3ea, metalness: 1, roughness: 0.08 }),
  copper: () => new THREE.MeshPhysicalMaterial({ color: 0xff8a4a, metalness: 1, roughness: 0.22 }),
  ivory: () => new THREE.MeshPhysicalMaterial({ color: 0xc9c2b6, metalness: 0, roughness: 0.42, clearcoat: 0.4, envMapIntensity: 0.6 }),
  navy: () => new THREE.MeshPhysicalMaterial({ color: 0x141b2e, metalness: 0.5, roughness: 0.4, clearcoat: 0.4 }),
  glass: (tint = 0xbfd4ff) => new THREE.MeshPhysicalMaterial({ color: tint, metalness: 0, roughness: 0.06, transmission: 1, thickness: 0.6, ior: 1.45, transparent: true, envMapIntensity: 1.2 }),
  frost: (tint = 0x9fb4e0) => new THREE.MeshPhysicalMaterial({ color: tint, metalness: 0.1, roughness: 0.38, transmission: 0.9, thickness: 0.5, transparent: true, envMapIntensity: 0.7 }),
  glow: (c = ORANGE, i = 4) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i * 0.5, toneMapped: false }),
  screen: () => new THREE.MeshStandardMaterial({ color: 0x0b1020, roughness: 0.25, metalness: 0.2 }),
};
const rbox = (w, h, d, r = 0.08, m = M.graphite()) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)), m);
const sphere = (r, m, seg = 64) => new THREE.Mesh(new THREE.SphereGeometry(r, seg, seg / 2), m);
const cyl = (rt, rb, h, m, seg = 64) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
const torus = (R, r, m, arc = Math.PI * 2) => new THREE.Mesh(new THREE.TorusGeometry(R, r, 32, 128, arc), m);
const cone = (r, h, m, seg = 48) => new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), m);
const tube = (pts, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 200, r, 16, false), m);
const at = (o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(s); return o; };
const group = (...c) => { const g = new THREE.Group(); c.forEach((x) => g.add(x)); return g; };

// A screen drawn as geometry: header bar, text lines and a highlighted card.
function uiPanel(w, h, accent = ORANGE, rows = 4) {
  const g = new THREE.Group();
  g.add(rbox(w, h, 0.08, 0.06, M.screen()));
  const bar = (x, y, bw, c, i = 2.2) => g.add(at(rbox(bw, 0.06, 0.02, 0.02, M.glow(c, i)), x, y, 0.06));
  bar(-w / 2 + 0.2 + w * 0.18, h / 2 - 0.22, w * 0.36, accent, 3);
  for (let i = 0; i < rows; i++) bar(-w / 2 + 0.2 + w * (0.12 + (i % 2) * 0.05), h / 2 - 0.5 - i * 0.22, w * (0.24 + (i % 3) * 0.1), 0x8fa3c8, 0.6);
  g.add(at(rbox(w * 0.34, h * 0.42, 0.04, 0.05, M.glow(accent, 0.35)), w * 0.22, -h * 0.12, 0.06));
  return g;
}

let glowTex;
function stage() {
  const scene = new THREE.Scene();
  scene.environment = ENV;
  scene.background = new THREE.Color(0x05070c);
  scene.fog = new THREE.Fog(0x05070c, 13, 26);
  const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 100);
  cam.position.set(0, 1.4, 12.5); cam.lookAt(0, 0, 0);
  if (!glowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 256, 256); glowTex = new THREE.CanvasTexture(c);
  }
  const blob = (c, x, y, z, s, o) => scene.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex, color: c, transparent: true, opacity: o, depthWrite: false })), x, y, z, 0, 0, 0, s));
  blob(ORANGE, 2.8, 1.2, -8, 13, 0.07);
  blob(BLUE, -6, 3.5, -12, 14, 0.07);
  // Floor fades out radially so it melts into the background (no hard horizon).
  const fc = document.createElement('canvas'); fc.width = fc.height = 512; const fx = fc.getContext('2d');
  const fg = fx.createRadialGradient(256, 256, 0, 256, 256, 256); fg.addColorStop(0, '#fff'); fg.addColorStop(0.45, '#888'); fg.addColorStop(1, '#000');
  fx.fillStyle = fg; fx.fillRect(0, 0, 512, 512);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshPhysicalMaterial({ color: 0x0b1020, metalness: 0.7, roughness: 0.3, envMapIntensity: 0.08, alphaMap: new THREE.CanvasTexture(fc), transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -2.2, 0.5); scene.add(floor);
  scene.add(new THREE.AmbientLight(0x8fa3c8, 0.25));
  const key = new THREE.SpotLight(0xffc9a0, 110, 40, 0.45, 0.8); key.position.set(5, 7, 6); scene.add(key);
  const warm = new THREE.PointLight(ORANGE, 30, 14); warm.position.set(2.5, 0.5, 3); scene.add(warm);
  const rim = new THREE.PointLight(BLUE, 70, 24); rim.position.set(-6, 3, -4); scene.add(rim);
  const top = new THREE.DirectionalLight(0xf3eee4, 0.7); top.position.set(-2, 6, 5); scene.add(top);
  const n = 260, pos = new Float32Array(n * 3); let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - 0.5) * 22; pos[i * 3 + 1] = (rnd() - 0.3) * 10; pos[i * 3 + 2] = (rnd() - 0.7) * 14; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffc9a0, size: 0.035, transparent: true, opacity: 0.55 })));
  return { scene, cam };
}

const S = {};
// ---------------- services ----------------
S['web-3d-development'] = (sc) => {
  const lap = new THREE.Group();
  lap.add(at(uiPanel(4.2, 2.6, ORANGE, 5), 0, 1.35, 0));
  lap.add(at(rbox(4.4, 2.8, 0.1, 0.1, M.graphite()), 0, 1.35, -0.07));
  lap.add(at(rbox(4.6, 0.12, 2.8, 0.06, M.graphite()), 0, -0.06, 1.3));
  sc.add(at(lap, -0.9, -1.1, 0, 0, 0.32, 0));
  sc.add(at(group(rbox(1.15, 2.3, 0.12, 0.16, M.chrome()), at(uiPanel(1.0, 2.1, BLUE, 6), 0, 0, 0.05)), 2.7, 0.1, 1.6, -0.08, -0.45, 0.06));
  sc.add(at(rbox(1.6, 1.0, 0.06, 0.08, M.frost()), -3.4, 1.7, 1.2, 0, 0.5, 0.05));
  sc.add(at(sphere(0.32, M.glow(ORANGE, 3)), 1.6, 2.2, 0.8));
  sc.add(at(torus(0.55, 0.05, M.copper()), -3.2, -0.6, 2, 1.1, 0.3, 0));
};
S['ai-agents'] = (sc) => {
  sc.add(at(sphere(1.25, M.chrome()), 0, 0.1, 0));
  sc.add(at(sphere(0.55, M.glow(ORANGE, 5)), 0, 0.1, 0));
  sc.add(at(sphere(1.65, M.glass(0xffd2b0)), 0, 0.1, 0));
  [[2.6, 0.4, 0], [2.9, -0.2, 1.1], [3.2, 0.25, -0.9]].forEach(([R, tilt, rot], i) => sc.add(at(torus(R, 0.018, i === 0 ? M.glow(ORANGE, 2) : M.glow(0x8fb0ff, 1.2)), 0, 0.1, 0, Math.PI / 2 + tilt, rot, 0)));
  [[2.6, 0.6, 0.4], [-2.4, 1.2, 0.8], [-1.9, -1.3, 1.6], [2.2, -1.4, 1.2], [0.4, 2.3, -1]].forEach(([x, y, z], i) => {
    sc.add(at(sphere(0.34, i % 2 ? M.glass(0xbfd4ff) : M.ivory()), x, y, z));
    sc.add(at(sphere(0.1, M.glow(i % 2 ? BLUE : ORANGE, 4)), x, y, z + 0.36));
  });
};
S['business-automation'] = (sc) => {
  [[-4, -0.6, 0], [-1.4, 0.7, 0.6], [1.3, -0.4, 0.3], [3.9, 0.8, -0.3]].forEach(([x, y, z], i) => {
    sc.add(at(rbox(1.5, 1.5, 1.5, 0.28, i === 2 ? M.copper() : i === 1 ? M.frost(0xbfd4ff) : M.graphite()), x, y, z, 0.3, 0.6, 0));
    sc.add(at(rbox(0.5, 0.5, 0.1, 0.1, M.glow(i === 2 ? 0xffffff : ORANGE, i === 2 ? 1.5 : 3)), x + 0.15, y + 0.1, z + 0.85, 0.3, 0.6, 0));
  });
  sc.add(tube([[-4, -0.6, 0], [-2.8, 0.6, 0.4], [-1.4, 0.7, 0.6], [0, 0.2, 0.6], [1.3, -0.4, 0.3], [2.6, 0.3, 0], [3.9, 0.8, -0.3]], 0.05, M.glow(ORANGE, 3)));
  [[-2.7, 0.55, 0.45], [0.1, 0.15, 0.6], [2.6, 0.3, 0]].forEach((p) => sc.add(at(sphere(0.14, M.glow(0xffe0c8, 6)), ...p)));
  sc.add(tube([[-4.5, -1.8, 1], [-1, -1.6, 1.4], [2, -1.9, 1.2], [4.5, -1.6, 0.6]], 0.025, M.glow(BLUE, 2)));
};
S['ai-marketing'] = (sc) => {
  const mega = new THREE.Group();
  mega.add(at(cyl(1.25, 0.35, 2.6, M.copper()), 0, 0, 0, 0, 0, Math.PI / 2));
  mega.add(at(cyl(0.38, 0.38, 0.9, M.graphite()), -1.7, 0, 0, 0, 0, Math.PI / 2));
  mega.add(at(cyl(1.18, 1.18, 0.05, M.glow(ORANGE, 2.5)), 1.32, 0, 0, 0, 0, Math.PI / 2));
  mega.add(at(rbox(0.3, 1.2, 0.3, 0.1, M.graphite()), -1.1, -0.8, 0, 0, 0, 0.2));
  sc.add(at(mega, -1.4, 0.2, 0, 0, -0.5, 0.18));
  [1.6, 2.3, 3.0].forEach((r, i) => sc.add(at(torus(r, 0.03, M.glow(i === 0 ? ORANGE : 0xffb27f, 3 - i * 0.7), Math.PI * 0.7), 0.3, 0.55, 0.6, 0, Math.PI / 2 - 0.5, -Math.PI * 0.35)));
  [[3.4, 1.6, 0.8, ORANGE], [3.0, -0.8, 1.6, BLUE], [2.2, 2.4, -0.5, 0xffffff]].forEach(([x, y, z, c]) => {
    sc.add(at(rbox(0.9, 0.9, 0.12, 0.2, M.frost()), x, y, z, 0.1, -0.4, 0.1));
    sc.add(at(sphere(0.16, M.glow(c, 3)), x, y, z + 0.15));
  });
};
S['ai-video'] = (sc) => {
  for (let i = 0; i < 4; i++) {
    const f = group(rbox(3.2, 1.9, 0.08, 0.1, i === 0 ? M.screen() : M.frost(0x9fb4e0)));
    if (i === 0) {
      f.add(at(cone(0.45, 0.8, M.glow(ORANGE, 4), 3), 0, 0, 0.1, 0, 0, -Math.PI / 2));
      f.add(at(rbox(2.6, 0.06, 0.02, 0.02, M.glow(0x8fa3c8, 0.8)), 0, -0.75, 0.06));
      f.add(at(rbox(1.1, 0.06, 0.03, 0.02, M.glow(ORANGE, 3)), -0.75, -0.75, 0.07));
    }
    sc.add(at(f, -0.6 + i * 0.75, 0.3 + i * 0.12, -i * 1.1, 0, -0.42, 0));
  }
  sc.add(at(group(rbox(1.6, 1.1, 0.25, 0.06, M.graphite()), at(rbox(1.7, 0.3, 0.26, 0.04, M.ivory()), 0, 0.72, 0, 0, 0, 0.25)), -3.1, -1.0, 1.4, 0, 0.5, 0));
  sc.add(at(torus(0.6, 0.18, M.chrome()), 2.9, -1.2, 1.6, 1.2, 0.2, 0));
  sc.add(at(cyl(0.35, 0.35, 0.3, M.copper()), 2.9, -1.2, 1.6, 1.2 + Math.PI / 2, 0.2, 0));
};
S['ai-seo'] = (sc) => {
  [0.8, 1.3, 1.0, 1.9, 1.5, 2.6].forEach((h, i) => sc.add(at(rbox(0.6, h, 0.6, 0.08, i === 5 ? M.copper() : M.graphite()), -2.4 + i * 0.85, -2.2 + h / 2, -0.6)));
  const mag = new THREE.Group();
  mag.add(torus(1.25, 0.16, M.chrome()));
  mag.add(at(cyl(1.18, 1.18, 0.08, M.glass(0xd6e4ff)), 0, 0, 0, Math.PI / 2, 0, 0));
  mag.add(at(rbox(0.32, 2.0, 0.32, 0.14, M.graphite()), 1.4, -1.55, 0, 0, 0, 0.75));
  mag.add(at(torus(1.25, 0.03, M.glow(ORANGE, 3)), 0, 0, 0.12));
  sc.add(at(mag, 0.6, 0.8, 1.4, 0.1, -0.35, 0));
  [[-3.2, 1.8, 0.4], [3.4, 1.9, -0.4]].forEach(([x, y, z], i) => {
    sc.add(at(rbox(1.6, 0.5, 0.08, 0.12, M.frost()), x, y, z, 0, 0.3 - i * 0.6, 0));
    sc.add(at(rbox(0.9, 0.08, 0.03, 0.03, M.glow(i ? BLUE : ORANGE, 3)), x - 0.15, y, z + 0.06, 0, 0.3 - i * 0.6, 0));
  });
};
S['lead-generation'] = (sc) => {
  const pts = [[0.3, -2], [0.35, -0.8], [0.6, -0.4], [2.1, 0.9], [2.3, 1.4]].map(([r, y]) => new THREE.Vector2(r, y));
  sc.add(at(new THREE.Mesh(new THREE.LatheGeometry(pts, 96), M.glass(0xd2e0ff)), 0, 0.3, 0));
  sc.add(at(torus(2.3, 0.05, M.glow(ORANGE, 2.5)), 0, 1.7, 0, Math.PI / 2, 0, 0));
  sc.add(at(torus(0.62, 0.04, M.copper()), 0, -0.1, 0, Math.PI / 2, 0, 0));
  let s = 3; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 16; i++) { const a = r() * 6.28, rad = 0.6 + r() * 1.5; sc.add(at(sphere(0.16, i % 3 ? M.ivory() : M.glow(BLUE, 2)), Math.cos(a) * rad, 1.9 + r() * 1.2, Math.sin(a) * rad)); }
  [-0.4, -1.0].forEach((y) => sc.add(at(sphere(0.18, M.glow(ORANGE, 5)), 0, y, 0)));
  sc.add(at(rbox(1.3, 0.8, 0.1, 0.14, M.frost()), 0, -2.0, 1.4, -0.2, 0, 0));
  sc.add(at(sphere(0.12, M.glow(ORANGE, 4)), -0.35, -2.0, 1.5));
};
S['ecommerce-ai'] = (sc) => {
  const bag = group(rbox(2.3, 2.6, 1.3, 0.12, M.copper()), at(torus(0.55, 0.07, M.graphite(), Math.PI), 0, 1.3, 0.3), at(torus(0.55, 0.07, M.graphite(), Math.PI), 0, 1.3, -0.3), at(rbox(1.2, 0.08, 0.02, 0.03, M.glow(0xffffff, 1.5)), 0, 0.2, 0.66));
  sc.add(at(bag, -0.8, -0.6, 0, 0, 0.45, 0));
  sc.add(at(group(rbox(2.0, 1.25, 0.06, 0.12, M.graphite()), at(rbox(0.38, 0.3, 0.02, 0.05, M.copper()), -0.6, 0.15, 0.04), at(rbox(1.3, 0.07, 0.02, 0.03, M.glow(0x8fa3c8, 1)), -0.15, -0.3, 0.04)), 2.4, 1.0, 1.0, 0.25, -0.55, 0.15));
  [[2.5, -1.6, 1.3], [2.8, -1.3, 1.0], [2.2, -1.0, 0.9]].forEach(([x, y, z]) => sc.add(at(cyl(0.38, 0.38, 0.1, M.copper()), x, y, z, 1.3, 0.3, 0)));
  sc.add(at(rbox(1.0, 1.0, 1.0, 0.1, M.ivory()), -3.3, -1.7, 1.2, 0, 0.3, 0));
  sc.add(at(sphere(0.18, M.glow(ORANGE, 5)), -3.3, -1.0, 1.4));
};
S['data-intelligence'] = (sc) => {
  sc.add(at(rbox(6.4, 0.18, 3.4, 0.08, M.navy()), 0, -1.6, 0));
  [[1.0, 1.4, 0.8, 2.0, 1.6, 2.6], [0.6, 1.0, 1.3, 1.1, 1.8, 2.1]].forEach((row, ri) => row.forEach((h, i) => sc.add(at(rbox(0.6, h, 0.6, 0.06, i === 5 && ri === 0 ? M.copper() : ri ? M.frost(0x9fb4e0) : M.graphite()), -2.5 + i * 1.0, -1.5 + h / 2, -0.6 + ri * 1.1))));
  sc.add(tube([[-2.5, 0.2, 1.3], [-1.5, 0.6, 1.3], [-0.5, 0.4, 1.3], [0.5, 1.2, 1.3], [1.5, 1.0, 1.3], [2.5, 2.0, 1.3]], 0.04, M.glow(ORANGE, 3)));
  [[-2.5, 0.2], [0.5, 1.2], [2.5, 2.0]].forEach(([x, y]) => sc.add(at(sphere(0.12, M.glow(0xffe0c8, 6)), x, y, 1.3)));
  sc.add(at(rbox(1.9, 1.1, 0.08, 0.14, M.frost()), -3.3, 1.6, 0.5, 0, 0.35, 0));
  sc.add(at(torus(0.3, 0.07, M.glow(BLUE, 2), Math.PI * 1.4), -3.7, 1.6, 0.6, 0, 0.35, 0));
};
S['custom-engineering'] = (sc) => {
  sc.add(at(rbox(5.6, 0.2, 3.6, 0.1, M.navy()), 0, -1.4, 0, 0, 0.3, 0));
  sc.add(at(rbox(1.8, 0.5, 1.8, 0.12, M.graphite()), 0, -1.05, 0, 0, 0.3, 0));
  sc.add(at(rbox(1.0, 0.12, 1.0, 0.06, M.glow(ORANGE, 2.5)), 0, -0.75, 0, 0, 0.3, 0));
  [[[0.9, -1.28, 0.3], [2.4, -1.28, 0.8]], [[-0.9, -1.28, -0.3], [-2.3, -1.28, -1.0]], [[0.3, -1.28, -0.9], [0.9, -1.28, -1.6]], [[-0.3, -1.28, 0.9], [-1.0, -1.28, 1.6]]]
    .forEach(([a, b], i) => sc.add(tube([a, [(a[0] + b[0]) / 2, -1.28, a[2]], b], 0.03, M.glow(i % 2 ? BLUE : ORANGE, 2.5))));
  [[0, 0.4, 0, M.chrome()], [0.9, 0.9, -0.4, M.frost()], [-0.8, 1.3, 0.3, M.copper()], [0.2, 1.9, 0.2, M.ivory()]].forEach(([x, y, z, m], i) => sc.add(at(rbox(0.9, 0.9, 0.9, 0.12, m), x, y, z, 0.4 + i * 0.3, 0.6 + i * 0.4, 0.2)));
  sc.add(at(torus(1.9, 0.02, M.glow(ORANGE, 2)), 0, 0.9, 0, Math.PI / 2.3, 0, 0));
};
// ---------------- industries ----------------
S['ecommerce-retail'] = (sc) => {
  [[-1.6, -1.5, 0, 1.4], [-0.1, -1.5, 0.3, 1.4], [-0.9, -0.1, 0.15, 1.4], [1.5, -1.65, 0.9, 1.1]].forEach(([x, y, z, s], i) =>
    sc.add(at(group(rbox(s, s, s, 0.06, i === 2 ? M.copper() : M.ivory()), rbox(s * 1.01, 0.18, s * 0.25, 0.02, M.graphite())), x, y, z, 0, 0.4 + i * 0.2, 0)));
  sc.add(at(uiPanel(2.4, 1.6, ORANGE, 3), 2.6, 0.9, -0.3, 0, -0.45, 0));
  sc.add(at(sphere(0.2, M.glow(ORANGE, 5)), 1.3, 1.9, 0.6));
};
S['real-estate'] = (sc) => {
  const house = (w, h, m, roofM) => group(
    at(rbox(w, h, w * 0.9, 0.05, m), 0, h / 2, 0),
    at(cone(w * 0.78, w * 0.55, roofM, 4), 0, h + w * 0.27, 0, 0, Math.PI / 4, 0),
    at(rbox(w * 0.22, w * 0.22, 0.04, 0.02, M.glow(0xffc38a, 2.5)), w * 0.18, h * 0.55, w * 0.46),
    at(rbox(w * 0.22, w * 0.22, 0.04, 0.02, M.glow(0xffc38a, 2.5)), -w * 0.18, h * 0.55, w * 0.46));
  sc.add(at(rbox(7, 0.15, 3.6, 0.07, M.navy()), 0, -1.95, 0));
  sc.add(at(house(2.2, 1.6, M.ivory(), M.copper()), -0.4, -1.88, 0, 0, 0.35, 0));
  sc.add(at(house(1.5, 1.1, M.graphite(), M.graphite()), 2.2, -1.88, -0.6, 0, 0.2, 0));
  sc.add(at(house(1.3, 2.6, M.frost(), M.chrome()), -3.0, -1.88, -1.0, 0, 0.5, 0));
  sc.add(at(group(at(sphere(0.42, M.glow(ORANGE, 3)), 0, 0.5, 0), at(cone(0.4, 0.8, M.glow(ORANGE, 3)), 0, 0, 0, Math.PI, 0, 0)), 0.9, 1.9, 0.6));
};
S['restaurants-hospitality'] = (sc) => {
  sc.add(at(cyl(2.3, 2.3, 0.12, M.ivory()), 0, -1.3, 0));
  sc.add(at(cyl(1.6, 1.4, 0.1, M.graphite()), 0, -1.2, 0));
  sc.add(at(new THREE.Mesh(new THREE.SphereGeometry(1.5, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), M.chrome()), -0.3, -1.15, 0));
  sc.add(at(sphere(0.18, M.chrome()), -0.3, 0.42, 0));
  sc.add(at(torus(1.5, 0.05, M.glow(ORANGE, 2.5)), -0.3, -1.15, 0, Math.PI / 2, 0, 0));
  sc.add(at(group(cyl(0.55, 0.42, 0.9, M.ivory()), at(torus(0.25, 0.06, M.ivory()), 0.6, 0, 0), at(cyl(0.48, 0.48, 0.02, M.copper()), 0, 0.42, 0)), 2.6, -1.3, 0.8));
  sc.add(at(cyl(0.9, 0.9, 0.05, M.ivory()), 2.6, -1.8, 0.8));
  sc.add(at(rbox(1.5, 0.9, 0.08, 0.14, M.frost()), -3.2, 0.8, 0.8, 0, 0.4, 0));
  sc.add(at(sphere(0.12, M.glow(ORANGE, 4)), -3.6, 0.9, 0.95));
};
S['healthcare-admin'] = (sc) => {
  sc.add(at(group(rbox(0.8, 2.4, 0.6, 0.18, M.ivory()), rbox(2.4, 0.8, 0.6, 0.18, M.ivory()), at(rbox(0.5, 0.5, 0.1, 0.1, M.glow(ORANGE, 3)), 0, 0, 0.32)), -1.6, 0.4, 0, 0.1, 0.5, 0));
  const clip = group(rbox(2.0, 2.7, 0.12, 0.12, M.graphite()), at(rbox(0.9, 0.3, 0.2, 0.08, M.chrome()), 0, 1.35, 0.05));
  for (let i = 0; i < 4; i++) clip.add(at(rbox(1.3 - (i % 2) * 0.4, 0.07, 0.02, 0.03, M.glow(i ? 0x8fa3c8 : ORANGE, i ? 0.8 : 3)), -0.1, 0.7 - i * 0.4, 0.08));
  clip.add(at(rbox(0.3, 0.3, 0.03, 0.06, M.glow(BLUE, 2)), -0.6, -0.9, 0.08));
  sc.add(at(clip, 1.9, -0.1, 0.6, 0, -0.4, 0.05));
  sc.add(at(torus(1.9, 0.03, M.glow(BLUE, 1.8)), -1.6, 0.4, -0.6, 0.2, 0.5, 0));
};
S['professional-services'] = (sc) => {
  sc.add(at(group(rbox(3.0, 2.0, 1.0, 0.14, M.graphite()), at(torus(0.45, 0.09, M.chrome(), Math.PI), 0, 1.0, 0), at(rbox(3.02, 0.12, 1.02, 0.04, M.copper()), 0, 0.2, 0), at(rbox(0.4, 0.3, 0.1, 0.05, M.chrome()), 0, 0.2, 0.52)), -0.9, -1.0, 0, 0, 0.45, 0));
  [0, 1, 2].forEach((i) => sc.add(at(rbox(1.9, 2.5, 0.04, 0.02, i === 0 ? M.ivory() : M.frost()), 2.4 + i * 0.25, 0.4 + i * 0.15, -0.4 - i * 0.5, 0, -0.5, 0.05)));
  for (let i = 0; i < 4; i++) sc.add(at(rbox(1.1, 0.07, 0.02, 0.03, M.glow(i ? 0x6f7c96 : ORANGE, i ? 0.6 : 3)), 2.35, 1.2 - i * 0.35, 0.05, 0, -0.5, 0.05));
  sc.add(at(sphere(0.2, M.glow(ORANGE, 5)), 0.6, 1.6, 1.0));
};
S['marketing-advertising'] = (sc) => {
  [1.9, 1.4, 0.9, 0.45].forEach((r, i) => sc.add(at(cyl(r, r, 0.2 + i * 0.05, i % 2 ? M.ivory() : i === 3 ? M.glow(ORANGE, 2.5) : M.copper()), -0.6, 0.2, i * 0.08, Math.PI / 2, 0, 0)));
  const arrow = (x, y, z, ry, rz) => at(group(at(cyl(0.05, 0.05, 3.2, M.chrome()), 0, 0, 0, 0, 0, Math.PI / 2), at(cone(0.15, 0.4, M.chrome()), -1.7, 0, 0, 0, 0, Math.PI / 2), at(rbox(0.5, 0.35, 0.03, 0.05, M.glow(ORANGE, 2)), 1.5, 0, 0)), x, y, z, 0, ry, rz);
  sc.add(arrow(1.0, 0.35, 1.0, -0.5, 0.12));
  sc.add(arrow(1.3, -0.4, 0.6, -0.3, -0.18));
  sc.add(at(rbox(1.8, 1.1, 0.08, 0.14, M.frost()), 3.3, 1.6, -0.8, 0, -0.5, 0));
};
S['education'] = (sc) => {
  sc.add(at(group(at(rbox(2.8, 0.12, 2.8, 0.04, M.graphite()), 0, 0, 0, 0, Math.PI / 4, 0), at(cyl(0.95, 1.1, 0.8, M.graphite()), 0, -0.45, 0), at(sphere(0.12, M.copper()), 0, 0.1, 0), tube([[0, 0.1, 0], [1.1, 0.08, 0.9], [1.3, -0.7, 1.1]], 0.03, M.copper()), at(cyl(0.12, 0.06, 0.4, M.glow(ORANGE, 2.5)), 1.3, -0.9, 1.1)), -0.4, 0.9, 0, 0.25, 0, -0.1));
  [[M.ivory(), 0], [M.copper(), 0.32], [M.navy(), 0.64]].forEach(([m, y], i) => sc.add(at(rbox(2.6, 0.3, 1.8, 0.05, m), 0.2, -1.8 + y, 0.5, 0, 0.2 + i * 0.15, 0)));
  sc.add(at(rbox(1.6, 1.0, 0.08, 0.14, M.frost()), 3.0, 0.4, 0.4, 0, -0.5, 0));
  sc.add(at(sphere(0.12, M.glow(BLUE, 3)), 2.6, 0.5, 0.5));
};
S['saas-technology'] = (sc) => {
  for (let i = 0; i < 4; i++) {
    const u = group(rbox(2.6, 0.55, 1.6, 0.08, M.graphite()));
    for (let j = 0; j < 3; j++) u.add(at(sphere(0.06, M.glow(j === 0 ? ORANGE : 0x5fe3a1, 3)), -1.05 + j * 0.22, 0, 0.81));
    u.add(at(rbox(1.0, 0.05, 0.02, 0.02, M.glow(0x8fa3c8, 0.8)), 0.6, 0, 0.81));
    sc.add(at(u, -1.4, -1.6 + i * 0.62, 0, 0, 0.45, 0));
  }
  [[1.4, 1.5, 0.4, 1.0], [2.3, 1.8, -0.4, 1.3], [3.2, 1.4, 0.2, 0.9]].forEach(([x, y, z, r]) => sc.add(at(sphere(r, M.frost(0xc8d6f5)), x, y, z)));
  sc.add(tube([[-0.4, 0.6, 0.6], [0.6, 1.2, 0.8], [1.4, 1.2, 0.6]], 0.035, M.glow(ORANGE, 3)));
  sc.add(at(uiPanel(1.8, 1.2, BLUE, 3), 2.4, -0.9, 1.0, 0, -0.45, 0));
};
S['finance-operations'] = (sc) => {
  [6, 9, 4].forEach((n, k) => { for (let i = 0; i < n; i++) sc.add(at(cyl(0.6, 0.6, 0.16, k === 1 ? M.copper() : M.chrome()), -2.2 + k * 1.45, -2.1 + i * 0.17, k * 0.3 - 0.2, 0, 0, (i % 2) * 0.02)); });
  sc.add(tube([[-3.2, -0.6, 1.4], [-1.6, 0.0, 1.4], [-0.4, -0.3, 1.4], [1.0, 0.9, 1.4], [2.6, 1.8, 1.4]], 0.05, M.glow(ORANGE, 3)));
  sc.add(at(cone(0.22, 0.45, M.glow(ORANGE, 3)), 2.75, 1.95, 1.4, 0, 0, -0.95));
  sc.add(at(rbox(2.0, 1.25, 0.06, 0.12, M.graphite()), 2.6, -0.6, 0.2, 0, -0.5, 0.1));
  sc.add(at(rbox(0.38, 0.3, 0.02, 0.05, M.copper()), 2.2, -0.45, 0.25, 0, -0.5, 0.1));
};
S['startups'] = (sc) => {
  const pts = [[0, -1.3], [0.55, -1.1], [0.65, 0], [0.55, 0.9], [0.3, 1.5], [0, 1.85]].map(([r, y]) => new THREE.Vector2(r, y));
  const rocket = group(new THREE.Mesh(new THREE.LatheGeometry(pts, 96), M.ivory()), at(torus(0.66, 0.05, M.copper()), 0, -0.2, 0, Math.PI / 2, 0, 0), at(sphere(0.25, M.glass(0xbfd4ff)), 0, 0.55, 0.52));
  [0, 1, 2].forEach((i) => { const a = (i * Math.PI * 2) / 3; rocket.add(at(rbox(0.08, 0.8, 0.6, 0.03, M.copper()), Math.sin(a) * 0.6, -1.0, Math.cos(a) * 0.6, 0, a, 0)); });
  rocket.add(at(cone(0.45, 1.6, M.glow(ORANGE, 4)), 0, -2.1, 0, Math.PI, 0, 0));
  rocket.add(at(cone(0.25, 0.9, M.glow(0xffe8cc, 6)), 0, -1.75, 0, Math.PI, 0, 0));
  sc.add(at(rocket, 0.2, 0.3, 0, 0, 0, -0.55));
  [[-2.6, -1.4, 0.5, 0.6], [-1.9, -1.9, 1.2, 0.45], [-3.2, -1.9, -0.2, 0.5]].forEach(([x, y, z, r]) => sc.add(at(sphere(r, M.frost(0xa9b8d8)), x, y, z)));
  sc.add(at(torus(2.6, 0.02, M.glow(BLUE, 1.6)), 0.2, 0.3, -0.5, 1.2, 0.3, 0));
};
S['local-businesses'] = (sc) => {
  const shop = group(at(rbox(2.6, 1.8, 1.8, 0.06, M.ivory()), 0, 0.9, 0), at(rbox(2.9, 0.3, 2.1, 0.05, M.graphite()), 0, 1.95, 0), at(rbox(1.6, 0.9, 0.04, 0.03, M.glow(0xffc38a, 1.8)), -0.3, 0.75, 0.91), at(rbox(0.5, 1.1, 0.04, 0.03, M.copper()), 0.85, 0.55, 0.91));
  for (let i = 0; i < 5; i++) shop.add(at(rbox(0.56, 0.08, 0.5, 0.02, i % 2 ? M.ivory() : M.copper()), -1.12 + i * 0.56, 1.55, 1.08, 0.35, 0, 0));
  sc.add(at(shop, -1.2, -2.15, 0, 0, 0.4, 0));
  sc.add(at(group(at(sphere(0.55, M.glow(ORANGE, 3)), 0, 0.6, 0), at(cone(0.52, 1.0, M.glow(ORANGE, 3)), 0, 0, 0, Math.PI, 0, 0), at(sphere(0.22, M.screen()), 0, 0.62, 0.42)), 2.3, 0.6, 0.4));
  sc.add(at(torus(0.9, 0.03, M.glow(ORANGE, 2)), 2.3, -2.15, 0.4, Math.PI / 2, 0, 0));
  sc.add(at(torus(1.4, 0.02, M.glow(ORANGE, 1.2)), 2.3, -2.15, 0.4, Math.PI / 2, 0, 0));
};

window.SCENES = Object.keys(S);
window.renderScene = (key) => {
  const { scene, cam } = stage();
  const root = new THREE.Group(); scene.add(root); S[key](root);
  const comp = new EffectComposer(renderer);
  comp.addPass(new RenderPass(scene, cam));
  comp.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.38, 0.5, 0.9));
  comp.addPass(new OutputPass());
  comp.render();
  return renderer.domElement.toDataURL('image/png');
};
window.READY = true;

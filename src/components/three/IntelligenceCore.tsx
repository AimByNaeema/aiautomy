import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Real-time 3D "intelligence core" for the hero.
 *
 * Performance notes:
 * - Loaded lazily (React.lazy) so three.js never blocks first paint.
 * - Pixel ratio capped; particle count and geometry detail drop on small screens.
 * - Rendering pauses when the canvas is off-screen or the tab is hidden.
 * - Everything is disposed on unmount.
 */
const IntelligenceCore: React.FC<{ className?: string }> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isSmall = window.innerWidth < 768;
    const width = mount.clientWidth || 600;
    const height = mount.clientHeight || 600;

    const renderer = new THREE.WebGLRenderer({ antialias: !isSmall, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 1.75));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    // Soft studio environment so metallic surfaces have something to reflect
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // Lighting: warm key, cool rim, soft ambient
    scene.add(new THREE.AmbientLight(0x8fa3c8, 0.35));
    const key = new THREE.PointLight(0xff7a2e, 60, 30);
    key.position.set(4, 3, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x3d7bff, 45, 30);
    rim.position.set(-5, -2, -3);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xf3eee4, 0.6);
    fill.position.set(-2, 4, 6);
    scene.add(fill);

    const root = new THREE.Group();
    scene.add(root);

    // Core: faceted metallic icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.35, isSmall ? 1 : 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x2b3448,
      metalness: 0.88,
      roughness: 0.26,
      flatShading: true,
      envMapIntensity: 0.55,
      transparent: true,
      opacity: 0.92,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    root.add(core);

    // Inner glowing heart
    const heartGeo = new THREE.IcosahedronGeometry(0.55, 1);
    const heartMat = new THREE.MeshBasicMaterial({ color: 0xff6b1f, transparent: true, opacity: 0.9 });
    const heart = new THREE.Mesh(heartGeo, heartMat);
    root.add(heart);

    // Warm halo behind the core (additive radial sprite)
    const haloCanvas = document.createElement('canvas');
    haloCanvas.width = haloCanvas.height = 128;
    const hctx = haloCanvas.getContext('2d');
    if (hctx) {
      const g = hctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,140,70,0.9)');
      g.addColorStop(0.35, 'rgba(255,107,31,0.35)');
      g.addColorStop(1, 'rgba(255,107,31,0)');
      hctx.fillStyle = g;
      hctx.fillRect(0, 0, 128, 128);
    }
    const haloTex = new THREE.CanvasTexture(haloCanvas);
    const haloMat = new THREE.SpriteMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.85 });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(5.2, 5.2, 1);
    halo.position.z = -0.6;
    root.add(halo);

    // Wireframe shell
    const shellGeo = new THREE.IcosahedronGeometry(1.95, 1);
    const shellMat = new THREE.MeshBasicMaterial({ color: 0xf3eee4, wireframe: true, transparent: true, opacity: 0.08 });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    root.add(shell);

    // Shell vertices as nodes
    const nodePositions = shellGeo.getAttribute('position');
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', nodePositions.clone());
    const nodeMat = new THREE.PointsMaterial({ color: 0xff8a4c, size: 0.06, transparent: true, opacity: 0.9, sizeAttenuation: true });
    const nodes = new THREE.Points(nodeGeo, nodeMat);
    shell.add(nodes);

    // Orbit rings
    const rings: THREE.Mesh[] = [];
    const ringSpecs = [
      { r: 2.45, tilt: [1.2, 0.3, 0], color: 0xff6b1f, opacity: 0.5 },
      { r: 2.8, tilt: [0.4, 1.1, 0.2], color: 0x3d7bff, opacity: 0.4 },
      { r: 3.1, tilt: [1.7, -0.5, 0.4], color: 0xf3eee4, opacity: 0.14 },
    ];
    ringSpecs.forEach((spec) => {
      const g = new THREE.TorusGeometry(spec.r, 0.008, 8, isSmall ? 96 : 180);
      const m = new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.opacity });
      const ring = new THREE.Mesh(g, m);
      ring.rotation.set(spec.tilt[0], spec.tilt[1], spec.tilt[2]);
      root.add(ring);
      rings.push(ring);
    });

    // Satellites travelling on rings
    const satellites: { mesh: THREE.Mesh; ring: number; speed: number; offset: number }[] = [];
    const satGeo = new THREE.SphereGeometry(0.07, 12, 12);
    [0, 1, 2, 0, 1].forEach((ringIndex, i) => {
      const mat = new THREE.MeshBasicMaterial({ color: i % 2 ? 0x3d7bff : 0xff8a4c });
      const mesh = new THREE.Mesh(satGeo, mat);
      rings[ringIndex].add(mesh);
      satellites.push({ mesh, ring: ringIndex, speed: 0.25 + i * 0.07, offset: i * 1.7 });
    });

    // Ambient particle field
    const particleCount = isSmall ? 260 : 700;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      pPositions[i * 3 + 2] = radius * Math.cos(phi) - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0xbfc3cc, size: 0.025, transparent: true, opacity: 0.55 });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer parallax (desktop only)
    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!isSmall) window.addEventListener('pointermove', onPointer, { passive: true });

    // Visibility-aware loop
    let visible = true;
    let frame = 0;
    const clock = new THREE.Clock();
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) clock.getDelta();
    });
    io.observe(mount);

    const onVisibility = () => {
      if (!document.hidden) clock.getDelta();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();

      core.rotation.y = t * 0.18;
      core.rotation.x = Math.sin(t * 0.3) * 0.2;
      shell.rotation.y = -t * 0.08;
      shell.rotation.z = t * 0.04;
      const pulse = 1 + Math.sin(t * 2.2) * 0.08;
      heart.scale.setScalar(pulse);
      heartMat.opacity = 0.75 + Math.sin(t * 2.2) * 0.15;
      haloMat.opacity = 0.7 + Math.sin(t * 2.2) * 0.12;

      rings.forEach((ring, i) => {
        ring.rotation.z += 0.0015 * (i + 1);
      });
      satellites.forEach((s) => {
        const radius = ringSpecs[s.ring].r;
        const a = t * s.speed + s.offset;
        s.mesh.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      });
      particles.rotation.y = t * 0.012;

      // Ease toward pointer: the core turns with the mouse and the warm key
      // light follows it, so the highlight moves across the facets.
      root.rotation.y += (pointer.x * 0.9 - root.rotation.y) * 0.06;
      root.rotation.x += (pointer.y * 0.5 - root.rotation.x) * 0.06;
      key.position.x += (4 + pointer.x * 5 - key.position.x) * 0.08;
      key.position.y += (3 - pointer.y * 4 - key.position.y) * 0.08;
      root.position.y = Math.sin(t * 0.6) * 0.08;

      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      haloTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={className} />;
};

export default IntelligenceCore;

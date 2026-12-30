import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Smooth closed 3D Lemniscate of Bernoulli curve with vertical Z crossover
 * so the two strands pass gracefully over and under each other without collision.
 */
class InfinityCurve extends THREE.Curve {
  constructor(scale = 2.15, zDepth = 0.48, yStretch = 1.18) {
    super();
    this.scale = scale;
    this.zDepth = zDepth;
    this.yStretch = yStretch;
  }

  getPoint(t, optionalTarget = new THREE.Vector3()) {
    const theta = t * Math.PI * 2;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const denom = 1 + sinT * sinT;

    const x = (this.scale * cosT) / denom;
    const y = (this.scale * sinT * cosT * this.yStretch) / denom;
    const z = this.zDepth * sinT;

    return optionalTarget.set(x, y, z);
  }
}

/**
 * Sleek thin secondary ribbon hugging the infinity loop with slight phase offset
 * for crisp studio highlight accents.
 */
class OrbitFilamentCurve extends THREE.Curve {
  constructor(scale = 2.15, zDepth = 0.48, yStretch = 1.18, offset = 0.34) {
    super();
    this.scale = scale;
    this.zDepth = zDepth;
    this.yStretch = yStretch;
    this.offset = offset;
  }

  getPoint(t, optionalTarget = new THREE.Vector3()) {
    const theta = t * Math.PI * 2;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const denom = 1 + sinT * sinT;

    const bx = (this.scale * cosT) / denom;
    const by = (this.scale * sinT * cosT * this.yStretch) / denom;
    const bz = this.zDepth * sinT;

    // Gentle helical offset wrapping around the primary sculpture
    const wrap = theta * 3.0;
    const x = bx + Math.cos(wrap) * 0.08 * (1 + 0.3 * Math.abs(cosT));
    const y = by + Math.sin(wrap) * this.offset;
    const z = bz + Math.cos(wrap) * this.offset;

    return optionalTarget.set(x, y, z);
  }
}

/**
 * Seamless high-contrast DigiBuddy4U studio gradient texture
 * (Electric Blue -> Deep Navy -> Cyan -> Electric Blue -> Yellow highlight).
 */
function createInfinityGradientTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0.0, '#0866F5');
  grad.addColorStop(0.16, '#071A38');
  grad.addColorStop(0.32, '#0B5CE5');
  grad.addColorStop(0.46, '#18D5E8');
  grad.addColorStop(0.60, '#0866F5');
  grad.addColorStop(0.74, '#0A2C6B');
  grad.addColorStop(0.86, '#18D5E8');
  grad.addColorStop(0.94, '#FFC629');
  grad.addColorStop(1.0, '#0866F5');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle cross-grain glossy specular sheen lines
  const sheen = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sheen.addColorStop(0.0, 'rgba(255, 255, 255, 0.22)');
  sheen.addColorStop(0.28, 'rgba(255, 255, 255, 0.03)');
  sheen.addColorStop(0.55, 'rgba(7, 26, 56, 0.14)');
  sheen.addColorStop(0.82, 'rgba(255, 255, 255, 0.12)');
  sheen.addColorStop(1.0, 'rgba(255, 255, 255, 0.22)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Soft studio contact shadow plane fading seamlessly into pure white.
 */
function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 512, 512);
  const grad = ctx.createRadialGradient(256, 256, 18, 256, 256, 235);
  grad.addColorStop(0.0, 'rgba(7, 26, 56, 0.18)');
  grad.addColorStop(0.45, 'rgba(8, 102, 245, 0.08)');
  grad.addColorStop(0.75, 'rgba(7, 26, 56, 0.025)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

/**
 * Crisp static SVG fallback rendered only when WebGL is unavailable.
 */
function InfinityFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <svg
        viewBox="0 0 420 220"
        className="w-full max-w-md h-auto drop-shadow-[0_24px_38px_rgba(8,102,245,0.22)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fallbackInfGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#071A38" />
            <stop offset="40%" stopColor="#0866F5" />
            <stop offset="75%" stopColor="#18D5E8" />
            <stop offset="100%" stopColor="#FFC629" />
          </linearGradient>
        </defs>
        <path
          d="M110,110 C110,60 175,60 210,110 C245,160 310,160 310,110 C310,60 245,60 210,110 C175,160 110,160 110,110 Z"
          fill="none"
          stroke="url(#fallbackInfGrad)"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="72" cy="52" r="10" fill="#FFC629" />
        <circle cx="348" cy="162" r="8" fill="#0866F5" />
        <circle cx="332" cy="50" r="6" fill="#18D5E8" />
      </svg>
    </div>
  );
}

export default function FooterInfinity3D({ scrollStateRef }) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let scene;
    let pmremGenerator;
    let envRenderTarget;
    let gradientTexture;
    let shadowTexture;
    let animFrameId = null;
    let isVisible = true;
    let isDisposed = false;

    const disposables = [];
    const registerGeo = (g) => {
      disposables.push(g);
      return g;
    };
    const registerMat = (m) => {
      disposables.push(m);
      return m;
    };

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const getSize = () => ({
      width: Math.max(container.clientWidth, 1),
      height: Math.max(container.clientHeight, 1),
    });

    const { width: initW, height: initH } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    scene = new THREE.Scene();

    // Procedural Studio Softbox Environment Map (zero external asset downloads)
    pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRenderTarget.texture;
    roomEnv.dispose();

    // Camera framed for spacious gallery composition
    const camera = new THREE.PerspectiveCamera(34, initW / initH, 0.1, 40);
    camera.position.set(0, 0.15, 7.6);

    // Three-point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe8f0fa, 0.92);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(4.5, 6.2, 5.2);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x18d5e8, 1.35);
    cyanRim.position.set(-5.2, 2.6, -4.0);
    scene.add(cyanRim);

    const yellowRim = new THREE.DirectionalLight(0xffc629, 1.05);
    yellowRim.position.set(4.2, -3.2, 2.6);
    scene.add(yellowRim);

    // Master sculpture group (scroll + mouse + float)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const heroGroup = new THREE.Group();
    rootGroup.add(heroGroup);

    // Primary Glossy Infinity Sculpture
    gradientTexture = createInfinityGradientTexture();
    const infCurve = new InfinityCurve(2.08, 0.48, 1.24);
    const tubeGeo = registerGeo(new THREE.TubeGeometry(infCurve, 220, 0.285, 48, true));
    const tubeMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        map: gradientTexture,
        color: 0xffffff,
        metalness: 0.42,
        roughness: 0.11,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 1.0,
        envMapIntensity: 1.25,
      })
    );
    const infinityMesh = new THREE.Mesh(tubeGeo, tubeMat);
    heroGroup.add(infinityMesh);

    // Subtle Polished Yellow Gold Accent Filament wrapping gracefully around the loop
    const filamentCurve = new OrbitFilamentCurve(2.08, 0.48, 1.24, 0.36);
    const filamentGeo = registerGeo(new THREE.TubeGeometry(filamentCurve, 240, 0.028, 18, true));
    const filamentMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffc629,
        metalness: 0.85,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.35,
      })
    );
    const filamentMesh = new THREE.Mesh(filamentGeo, filamentMat);
    heroGroup.add(filamentMesh);

    // Shared Glossy Brand Accent Materials
    const blueGlossMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0866f5,
        metalness: 0.28,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.15,
      })
    );
    const yellowGlossMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffc629,
        metalness: 0.45,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.25,
      })
    );
    const cyanGlossMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x18d5e8,
        metalness: 0.18,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.2,
      })
    );
    const navyGlossMat = registerMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x071a38,
        metalness: 0.52,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.2,
      })
    );

    // Minimal floating blue, yellow, cyan & navy geometric accents
    const accentItems = [];
    const addAccent = (geo, mat, basePos, speed, amp, rotSpeed) => {
      registerGeo(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(basePos[0], basePos[1], basePos[2]);
      scene.add(mesh);
      accentItems.push({
        mesh,
        basePos,
        speed,
        amp,
        rotSpeed,
        phase: Math.random() * Math.PI * 2,
      });
    };

    // Yellow floating sphere (upper left)
    addAccent(new THREE.SphereGeometry(0.15, 32, 32), yellowGlossMat, [-2.35, 1.18, 0.55], 0.9, 0.16, [0, 0.3, 0]);
    // Blue floating octahedron (lower right)
    addAccent(new THREE.OctahedronGeometry(0.19, 0), blueGlossMat, [2.38, -0.95, 0.72], 0.75, 0.18, [0.4, 0.65, 0.2]);
    // Thin yellow halo ring (upper right)
    addAccent(new THREE.TorusGeometry(0.24, 0.045, 20, 48), yellowGlossMat, [1.85, 1.32, -0.45], 0.65, 0.14, [0.35, -0.5, 0.25]);
    // Crisp cyan orb (lower left depth)
    addAccent(new THREE.SphereGeometry(0.105, 28, 28), cyanGlossMat, [-1.85, -1.08, 0.95], 1.1, 0.12, [0, 0, 0]);
    // Deep navy minimal capsule (back right)
    addAccent(new THREE.CapsuleGeometry(0.08, 0.22, 12, 24), navyGlossMat, [0.52, -1.45, -0.35], 0.85, 0.13, [0.25, 0.35, 0.45]);

    // Soft studio ground contact shadow
    shadowTexture = createContactShadowTexture();
    const shadowGeo = registerGeo(new THREE.PlaneGeometry(5.6, 2.1));
    const shadowMat = registerMat(
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        depthWrite: false,
        opacity: 0.75,
      })
    );
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.78, 0);
    scene.add(shadowPlane);

    // Subtle pointer parallax state (tracked smoothly on window within footer bounds)
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const onPointerMove = (e) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = Math.max(-1, Math.min(1, nx));
      pointerTarget.y = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Responsive camera adjustment
    const fitScene = () => {
      const { width, height } = getSize();
      camera.aspect = width / height;
      // Scale comfortably on narrow mobile viewports so sculpture never clips horizontally
      const baseScale = width < 440 ? 0.76 : width < 640 ? 0.84 : width < 1024 ? 0.92 : 1.0;
      heroGroup.userData.baseScale = baseScale;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    fitScene();
    const resizeObserver = new ResizeObserver(fitScene);
    resizeObserver.observe(container);

    // Pause GPU loop whenever footer is scrolled offscreen
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '180px 0px' }
    );
    io.observe(container);

    // Render static posed hero frame (used for reduced motion & initial paint)
    const clock = new THREE.Clock();
    const renderFrame = (elapsed) => {
      const scrollProgress = scrollStateRef?.current?.progress ?? 0.5;
      const baseScale = heroGroup.userData.baseScale ?? 1.0;

      // Damped mouse response
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.055;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.055;

      if (prefersReducedMotion) {
        rootGroup.rotation.set(0.18, -0.24, -0.06);
        rootGroup.scale.setScalar(baseScale);
        shadowPlane.scale.set(1, 1, 1);
      } else {
        // Gentle infinite studio glide that keeps the figure-8 silhouette legible
        const continuousY = Math.sin(elapsed * 0.42) * 0.36 + (elapsed * 0.14);
        const continuousX = 0.22 + Math.sin(elapsed * 0.32) * 0.12;
        const continuousZ = -0.07 + Math.cos(elapsed * 0.28) * 0.05;

        // Scroll-driven rotation & dynamic scale-in
        const scrollRotY = (scrollProgress - 0.5) * 1.15;
        const scrollScale = 0.86 + Math.min(1, Math.max(0, scrollProgress)) * 0.18;

        // Mouse parallax offset
        const targetX = pointerCurrent.x * 0.22;
        const targetY = -pointerCurrent.y * 0.14 + Math.sin(elapsed * 0.85) * 0.11;

        rootGroup.position.x += (targetX - rootGroup.position.x) * 0.08;
        rootGroup.position.y += (targetY - rootGroup.position.y) * 0.08;

        rootGroup.rotation.y = continuousY + scrollRotY + pointerCurrent.x * 0.34;
        rootGroup.rotation.x = continuousX + pointerCurrent.y * 0.24;
        rootGroup.rotation.z = continuousZ;

        // Subtle texture flow along the infinity curve for "unlimited growth" energy
        gradientTexture.offset.x = (elapsed * 0.075) % 1;

        heroGroup.scale.setScalar(baseScale * scrollScale);

        // Breathing soft shadow synced to floating motion
        const floatNorm = Math.sin(elapsed * 0.85);
        shadowPlane.position.x = rootGroup.position.x * 0.7;
        const shadowScale = (0.94 - floatNorm * 0.05) * baseScale;
        shadowPlane.scale.set(shadowScale, shadowScale, 1);
        shadowMat.opacity = 0.68 - floatNorm * 0.12;

        // Subtle floating geometric accents
        for (let i = 0; i < accentItems.length; i += 1) {
          const item = accentItems[i];
          const [bx, by, bz] = item.basePos;
          const t = elapsed * item.speed + item.phase;
          item.mesh.position.x = bx * baseScale + pointerCurrent.x * (0.28 + i * 0.04);
          item.mesh.position.y = by * baseScale + Math.sin(t) * item.amp - pointerCurrent.y * (0.18 + i * 0.03);
          item.mesh.position.z = bz;
          item.mesh.rotation.x += item.rotSpeed[0] * 0.012;
          item.mesh.rotation.y += item.rotSpeed[1] * 0.012;
          item.mesh.rotation.z += item.rotSpeed[2] * 0.012;
        }
      }

      renderer.render(scene, camera);
    };

    renderFrame(0);

    if (!prefersReducedMotion) {
      const animate = () => {
        if (isDisposed) return;
        animFrameId = requestAnimationFrame(animate);
        if (!isVisible) return;
        renderFrame(clock.getElapsedTime());
      };
      animFrameId = requestAnimationFrame(animate);
    }

    return () => {
      isDisposed = true;
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);

      disposables.forEach((d) => d?.dispose?.());
      gradientTexture?.dispose();
      shadowTexture?.dispose();
      envRenderTarget?.dispose();
      pmremGenerator?.dispose();
      renderer?.dispose();
      if (renderer?.domElement?.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollStateRef]);

  if (webglFailed) {
    return <InfinityFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D infinity sculpture representing unlimited digital growth"
      role="img"
    />
  );
}

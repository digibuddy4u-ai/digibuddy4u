import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Lightweight studio-lit Three.js ambient geometric sculpture rendered behind
 * each service hero. Generates a DISTINCT centerpiece geometry, color blend,
 * and motion rhythm for every single one of the 14 DigiBuddy4U services.
 */
export default function ServiceOrb3D({ serviceSlug = 'website-development', visualType = 'website' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    camera.position.set(0, 0, 6.2);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xe8f0fa, 0.92));

    const key = new THREE.DirectionalLight(0xffffff, 2.05);
    key.position.set(4, 5, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x18d5e8, 1.3);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    const accent = new THREE.DirectionalLight(0xffc629, 0.95);
    accent.position.set(3, -3, 2);
    scene.add(accent);

    const group = new THREE.Group();
    scene.add(group);

    const disposables = [];
    const track = (x) => {
      disposables.push(x);
      return x;
    };

    const mkGloss = (hex, opacity = 0.28, metalness = 0.38) =>
      track(
        new THREE.MeshPhysicalMaterial({
          color: hex,
          metalness,
          roughness: 0.15,
          clearcoat: 1,
          clearcoatRoughness: 0.07,
          transparent: opacity < 1,
          opacity,
        })
      );

    const mkWire = (hex, opacity = 0.16) =>
      track(
        new THREE.MeshBasicMaterial({
          color: hex,
          wireframe: true,
          transparent: true,
          opacity,
        })
      );

    const slug = serviceSlug || visualType;
    let primary;
    let secondary = null;

    switch (slug) {
      case 'social-media-marketing':
        primary = new THREE.Mesh(track(new THREE.TorusGeometry(1.9, 0.075, 24, 96)), mkGloss(0x0866f5, 0.24));
        secondary = new THREE.Mesh(track(new THREE.TorusGeometry(1.38, 0.03, 18, 80)), mkGloss(0x18d5e8, 0.45));
        secondary.rotation.set(-0.7, 0.5, 0.2);
        break;
      case 'performance-marketing':
        primary = new THREE.Group();
        [0.8, 1.25, 1.75, 2.25].forEach((h, i) => {
          const bar = new THREE.Mesh(
            track(new THREE.BoxGeometry(0.28, h, 0.28)),
            mkGloss(i === 3 ? 0xffc629 : 0x0866f5, i === 3 ? 0.42 : 0.2)
          );
          bar.position.set(-1.35 + i * 0.9, -1.0 + h / 2, -1.2);
          primary.add(bar);
        });
        break;
      case 'seo-online-presence':
        primary = new THREE.Mesh(track(new THREE.TorusGeometry(1.95, 0.04, 20, 96)), mkGloss(0x0866f5, 0.28));
        secondary = new THREE.Mesh(track(new THREE.TorusGeometry(1.5, 0.025, 16, 96)), mkGloss(0x18d5e8, 0.4));
        break;
      case 'branding-creative-design':
        primary = new THREE.Mesh(track(new THREE.TorusKnotGeometry(1.42, 0.09, 128, 18, 2, 3)), mkGloss(0x0866f5, 0.24));
        break;
      case 'video-production-content-creation':
        primary = new THREE.Mesh(track(new THREE.TorusGeometry(1.88, 0.14, 16, 48)), mkGloss(0x071a38, 0.16));
        secondary = new THREE.Mesh(track(new THREE.OctahedronGeometry(1.5, 0)), mkWire(0xffc629, 0.26));
        break;
      case 'content-writing-copywriting':
        primary = new THREE.Mesh(track(new THREE.TorusKnotGeometry(1.36, 0.055, 120, 14, 3, 2)), mkGloss(0x18d5e8, 0.34));
        break;
      case 'ui-ux-product-design':
        primary = new THREE.Mesh(track(new THREE.IcosahedronGeometry(1.92, 0)), mkWire(0x0866f5, 0.18));
        secondary = new THREE.Mesh(track(new THREE.TorusGeometry(1.62, 0.04, 18, 64)), mkGloss(0xffc629, 0.38));
        break;
      case 'website-development':
        primary = new THREE.Mesh(track(new THREE.TorusGeometry(1.92, 0.055, 24, 96)), mkGloss(0x0866f5, 0.24));
        secondary = new THREE.Mesh(track(new THREE.SphereGeometry(1.48, 22, 16)), mkWire(0x18d5e8, 0.16));
        break;
      case 'web-application-development':
        primary = new THREE.Mesh(track(new THREE.IcosahedronGeometry(1.88, 1)), mkWire(0x0866f5, 0.16));
        secondary = new THREE.Mesh(track(new THREE.TorusGeometry(2.02, 0.03, 14, 80)), mkGloss(0x18d5e8, 0.35));
        break;
      case 'mobile-app-development':
        primary = new THREE.Mesh(track(new THREE.CapsuleGeometry(1.15, 1.4, 12, 24)), mkWire(0x0866f5, 0.14));
        secondary = new THREE.Mesh(track(new THREE.TorusGeometry(1.88, 0.045, 20, 80)), mkGloss(0xffc629, 0.36));
        break;
      case 'custom-software-development':
        primary = new THREE.Mesh(track(new THREE.DodecahedronGeometry(1.85, 0)), mkWire(0x071a38, 0.16));
        secondary = new THREE.Mesh(track(new THREE.OctahedronGeometry(1.25, 0)), mkGloss(0x0866f5, 0.16));
        break;
      case 'ecommerce-solutions':
        primary = new THREE.Mesh(track(new THREE.BoxGeometry(2.1, 2.1, 2.1)), mkWire(0x0866f5, 0.15));
        secondary = new THREE.Mesh(track(new THREE.TorusGeometry(1.75, 0.045, 18, 64)), mkGloss(0xffc629, 0.34));
        break;
      case 'ai-business-automation':
        primary = new THREE.Mesh(track(new THREE.TorusKnotGeometry(1.38, 0.07, 140, 16, 3, 5)), mkGloss(0x0866f5, 0.24));
        secondary = new THREE.Mesh(track(new THREE.IcosahedronGeometry(1.98, 1)), mkWire(0x18d5e8, 0.16));
        break;
      case 'website-maintenance-support':
        primary = new THREE.Mesh(track(new THREE.TorusGeometry(1.85, 0.06, 20, 80)), mkGloss(0x18d5e8, 0.3));
        secondary = new THREE.Mesh(track(new THREE.TorusGeometry(1.42, 0.055, 20, 80)), mkGloss(0x0866f5, 0.26));
        break;
      default:
        primary = new THREE.Mesh(track(new THREE.TorusGeometry(1.92, 0.065, 24, 96)), mkGloss(0x0866f5, 0.24));
        break;
    }

    primary.rotation.set(0.42, -0.35, 0.18);
    group.add(primary);
    if (secondary) group.add(secondary);

    // 3 crisp floating glossy brand orbs
    const s1 = new THREE.Mesh(track(new THREE.SphereGeometry(0.16, 24, 24)), mkGloss(0xffc629, 0.9, 0.45));
    s1.position.set(1.92, 1.32, 0.45);
    group.add(s1);

    const s2 = new THREE.Mesh(track(new THREE.SphereGeometry(0.12, 24, 24)), mkGloss(0x18d5e8, 0.85, 0.25));
    s2.position.set(-1.95, -1.1, 0.65);
    group.add(s2);

    const s3 = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.17, 0)), mkGloss(0x0866f5, 0.88, 0.4));
    s3.position.set(-1.68, 1.36, -0.35);
    group.add(s3);

    const onResize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    let raf = null;
    let disposed = false;
    const clock = new THREE.Clock();

    const draw = (t) => {
      primary.rotation.y = -0.35 + t * 0.22;
      primary.rotation.x = 0.42 + Math.sin(t * 0.34) * 0.14;
      if (secondary) {
        secondary.rotation.y = 0.4 - t * 0.28;
        secondary.rotation.z = t * 0.15;
      }
      s1.position.y = 1.32 + Math.sin(t * 0.9) * 0.17;
      s2.position.y = -1.1 + Math.cos(t * 1.1) * 0.14;
      s3.rotation.y = t * 0.52;
      s3.rotation.x = t * 0.32;
      s3.position.y = 1.36 + Math.sin(t * 0.72 + 1.2) * 0.14;
      renderer.render(scene, camera);
    };

    draw(0);

    if (!prefersReducedMotion) {
      const loop = () => {
        if (disposed) return;
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        draw(clock.getElapsedTime());
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      if (raf !== null) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      disposables.forEach((d) => d?.dispose?.());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [serviceSlug, visualType]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

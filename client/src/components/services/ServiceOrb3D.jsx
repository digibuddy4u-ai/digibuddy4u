import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Lightweight, studio-lit Three.js ambient geometric sculpture rendered behind
 * each service hero's interactive showcase. Adapts shape & accent tones per archetype.
 */
export default function ServiceOrb3D({ visualType = 'website' }) {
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
    renderer.toneMappingExposure = 1.05;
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

    const hemi = new THREE.HemisphereLight(0xffffff, 0xe8f0fa, 0.9);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(4, 5, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x18d5e8, 1.25);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    const accentLight = new THREE.DirectionalLight(0xffc629, 0.9);
    accentLight.position.set(3, -3, 2);
    scene.add(accentLight);

    const group = new THREE.Group();
    scene.add(group);

    const disposables = [];
    const track = (x) => {
      disposables.push(x);
      return x;
    };

    const blueMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0866f5,
        metalness: 0.35,
        roughness: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.24,
      })
    );
    const yellowMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffc629,
        metalness: 0.42,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.85,
      })
    );
    const cyanMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x18d5e8,
        metalness: 0.25,
        roughness: 0.14,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.72,
      })
    );

    // Subtle primary orbital halo customized per service archetype
    let ringGeo;
    if (visualType === 'creative') {
      ringGeo = track(new THREE.TorusKnotGeometry(1.45, 0.08, 120, 16, 2, 3));
    } else if (visualType === 'software') {
      ringGeo = track(new THREE.IcosahedronGeometry(1.9, 1));
    } else if (visualType === 'seo') {
      ringGeo = track(new THREE.TorusGeometry(1.95, 0.055, 24, 96));
    } else if (visualType === 'performance') {
      ringGeo = track(new THREE.TorusGeometry(1.85, 0.06, 24, 80));
    } else {
      ringGeo = track(new THREE.TorusGeometry(1.92, 0.065, 24, 96));
    }

    const haloMat =
      visualType === 'software'
        ? track(
            new THREE.MeshBasicMaterial({
              color: 0x0866f5,
              wireframe: true,
              transparent: true,
              opacity: 0.13,
            })
          )
        : blueMat;

    const primaryMesh = new THREE.Mesh(ringGeo, haloMat);
    primaryMesh.rotation.set(0.45, -0.35, 0.2);
    group.add(primaryMesh);

    // 3 minimal floating glossy nodes orbiting softly
    const s1 = new THREE.Mesh(track(new THREE.SphereGeometry(0.18, 28, 28)), yellowMat);
    s1.position.set(1.95, 1.35, 0.5);
    group.add(s1);

    const s2 = new THREE.Mesh(track(new THREE.SphereGeometry(0.13, 28, 28)), cyanMat);
    s2.position.set(-2.0, -1.15, 0.7);
    group.add(s2);

    const s3 = new THREE.Mesh(
      track(new THREE.OctahedronGeometry(0.2, 0)),
      track(
        new THREE.MeshPhysicalMaterial({
          color: 0x0866f5,
          metalness: 0.4,
          roughness: 0.15,
          clearcoat: 1,
          transparent: true,
          opacity: 0.85,
        })
      )
    );
    s3.position.set(-1.7, 1.4, -0.4);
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
      primaryMesh.rotation.y = -0.35 + t * 0.22;
      primaryMesh.rotation.x = 0.45 + Math.sin(t * 0.35) * 0.14;
      s1.position.y = 1.35 + Math.sin(t * 0.9) * 0.18;
      s2.position.y = -1.15 + Math.cos(t * 1.1) * 0.15;
      s3.rotation.y = t * 0.55;
      s3.rotation.x = t * 0.35;
      s3.position.y = 1.4 + Math.sin(t * 0.75 + 1.2) * 0.14;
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
  }, [visualType]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

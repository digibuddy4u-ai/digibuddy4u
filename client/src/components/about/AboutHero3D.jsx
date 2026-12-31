import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Interactive 3D orbital sculpture for the About Us dark-navy hero.
 * Represents Creativity (Yellow), Strategy (Electric Blue), and Technology (Navy/Cyan)
 * orbiting a translucent glass core with realistic studio reflections.
 */
export default function AboutHero3D() {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

    let renderer;
    let scene;
    let camera;
    let pmrem;
    let rafId;
    let destroyed = false;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 8.2);

    // Studio IBL environment for glossy reflections on dark navy
    pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    // Key, rim, and fill studio lights
    const ambient = new THREE.AmbientLight('#b8d4ff', 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const blueRim = new THREE.PointLight('#0866FF', 22, 18);
    blueRim.position.set(-4.5, -2, 3.5);
    scene.add(blueRim);

    const yellowRim = new THREE.PointLight('#FFC82C', 14, 16);
    yellowRim.position.set(4.5, 3, 2.5);
    scene.add(yellowRim);

    const group = new THREE.Group();
    scene.add(group);

    // Central faceted crystalline core (Electric Blue glossy ceramic + subtle emissive depth)
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0A2A66'),
      metalness: 0.35,
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      reflectivity: 1,
      emissive: new THREE.Color('#0866FF'),
      emissiveIntensity: 0.22,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Crisp outer glass shell around core
    const shellGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#7CC4FF'),
      transparent: true,
      opacity: 0.14,
      roughness: 0.05,
      metalness: 0.1,
      wireframe: true,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    group.add(shell);

    // Orbital Ring 1 — Electric Blue torus
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.11, 28, 96),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#0866FF'),
        metalness: 0.28,
        roughness: 0.14,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        emissive: new THREE.Color('#0866FF'),
        emissiveIntensity: 0.25,
      })
    );
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.12, 0);
    group.add(ring1);

    // Orbital Ring 2 — Golden Yellow sleek accent ring
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.48, 0.065, 24, 96),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#FFC82C'),
        metalness: 0.45,
        roughness: 0.16,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        emissive: new THREE.Color('#FFC82C'),
        emissiveIntensity: 0.16,
      })
    );
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.3, Math.PI * 0.18);
    group.add(ring2);

    // Orbital Ring 3 — Frosted Midnight Navy structural halo
    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.82, 0.032, 16, 96),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#64A5FF'),
        metalness: 0.6,
        roughness: 0.3,
        transparent: true,
        opacity: 0.55,
      })
    );
    ring3.rotation.set(Math.PI * 0.5, -Math.PI * 0.15, 0.3);
    group.add(ring3);

    // Three polished orbiting satellite nodes (Creativity, Strategy, Technology)
    const nodeMatBlue = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#38BDF8'),
      metalness: 0.2,
      roughness: 0.1,
      clearcoat: 1,
      emissive: new THREE.Color('#0866FF'),
      emissiveIntensity: 0.45,
    });
    const nodeMatYellow = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFC82C'),
      metalness: 0.35,
      roughness: 0.12,
      clearcoat: 1,
      emissive: new THREE.Color('#FFC82C'),
      emissiveIntensity: 0.3,
    });
    const nodeMatWhite = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F8FAFC'),
      metalness: 0.1,
      roughness: 0.08,
      clearcoat: 1,
    });

    const node1 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 32, 32), nodeMatYellow);
    node1.position.set(2.05, 0, 0);
    ring1.add(node1);

    const node2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), nodeMatBlue);
    node2.position.set(-2.48, 0, 0);
    ring2.add(node2);

    const node3 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 28, 28), nodeMatWhite);
    node3.position.set(0, 2.82, 0);
    ring3.add(node3);

    // Subtle pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    if (!prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      container.addEventListener('pointerleave', onPointerLeave);
    }

    const onResize = () => {
      if (destroyed || !container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const renderFrame = () => {
      if (destroyed) return;
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        core.rotation.y = t * 0.36;
        core.rotation.x = t * 0.18;
        shell.rotation.y = -t * 0.22;
        shell.rotation.z = t * 0.1;

        ring1.rotation.z = t * 0.32;
        ring2.rotation.z = -t * 0.24;
        ring3.rotation.y = t * 0.18;

        group.rotation.y = pointer.x * 0.38;
        group.rotation.x = pointer.y * 0.24;
        group.position.y = Math.sin(t * 1.1) * 0.12;

        rafId = requestAnimationFrame(renderFrame);
      }

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="relative w-full h-[320px] sm:h-[380px] flex items-center justify-center">
        <div className="w-56 h-56 rounded-full border-4 border-[#0866FF]/70 flex items-center justify-center shadow-[0_0_80px_rgba(8,102,255,0.45)]">
          <div className="w-36 h-36 rounded-full border-2 border-[#FFC82C]/80 flex items-center justify-center bg-gradient-to-br from-[#0866FF]/40 to-[#08172F]">
            <div className="w-16 h-16 rotate-45 rounded-2xl bg-gradient-to-br from-[#0866FF] to-[#18D5E8] shadow-lg" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative w-full h-[300px] sm:h-[390px] lg:h-[440px] select-none"
      aria-hidden="true"
    />
  );
}

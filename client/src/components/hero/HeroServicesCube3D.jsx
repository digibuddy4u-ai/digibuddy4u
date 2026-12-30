import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowRight } from 'lucide-react';

/**
 * 8 tactile rounded modular blocks forming a complete 2×2×2 DigiBuddy4U Cube.
 * Each block maps directly to a real existing /services/:slug route.
 */
const CUBE_BLOCKS = [
  {
    id: 'smm',
    label: 'Social Media Marketing',
    shortLabel: 'Social Media',
    route: '/services/social-media-marketing',
    pos: [0.54, 0.54, 0.54],
    bg: '#FFFFFF',
    fg: '#071A38',
    accent: '#0866F5',
    icon: 'instagram',
    border: '#E2E8F0',
  },
  {
    id: 'perf',
    label: 'Performance Marketing',
    shortLabel: 'Paid Ads',
    route: '/services/performance-marketing',
    pos: [-0.54, 0.54, 0.54],
    bg: '#0866F5',
    fg: '#FFFFFF',
    accent: '#FFC629',
    icon: 'chart',
    border: '#0B5CE5',
  },
  {
    id: 'creative',
    label: 'Creative & Video Production',
    shortLabel: 'Reels & Video',
    route: '/services/video-production-content-creation',
    pos: [0.54, -0.54, 0.54],
    bg: '#FFC629',
    fg: '#071A38',
    accent: '#071A38',
    icon: 'video',
    border: '#EAB308',
  },
  {
    id: 'web',
    label: 'Website Development',
    shortLabel: 'Websites',
    route: '/services/website-development',
    pos: [-0.54, -0.54, 0.54],
    bg: '#071A38',
    fg: '#FFFFFF',
    accent: '#18D5E8',
    icon: 'globe',
    border: '#0C254E',
  },
  {
    id: 'seo',
    label: 'SEO & Online Presence',
    shortLabel: 'SEO & Maps',
    route: '/services/seo-online-presence',
    pos: [0.54, 0.54, -0.54],
    bg: '#E6FBFC',
    fg: '#071A38',
    accent: '#0866F5',
    icon: 'search',
    border: '#BAE6FD',
  },
  {
    id: 'software',
    label: 'Software Development',
    shortLabel: 'Software',
    route: '/services/custom-software-development',
    pos: [-0.54, 0.54, -0.54],
    bg: '#071A38',
    fg: '#FFFFFF',
    accent: '#FFC629',
    icon: 'code',
    border: '#0C254E',
  },
  {
    id: 'branding',
    label: 'Branding & Creative Design',
    shortLabel: 'Branding',
    route: '/services/branding-creative-design',
    pos: [0.54, -0.54, -0.54],
    bg: '#0866F5',
    fg: '#FFFFFF',
    accent: '#FFFFFF',
    icon: 'spark',
    border: '#1D4ED8',
  },
  {
    id: 'ai',
    label: 'AI & Business Automation',
    shortLabel: 'AI & Auto',
    route: '/services/ai-business-automation',
    pos: [-0.54, -0.54, -0.54],
    bg: '#FFFFFF',
    fg: '#071A38',
    accent: '#0866F5',
    icon: 'bolt',
    border: '#E2E8F0',
  },
];

/**
 * Generates crisp 512×512 glossy vector service-face textures using Canvas 2D
 * so icons stay razor sharp across high-DPR displays with zero external image fetches.
 */
function createBlockFaceTexture(block) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Solid base coat
  ctx.fillStyle = block.bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle top-left studio sheen gradient
  const sheen = ctx.createLinearGradient(0, 0, size, size);
  sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0.0)');
  sheen.addColorStop(1, 'rgba(7,26,56,0.10)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, size, size);

  // Soft inner bevel frame
  ctx.strokeStyle = block.border;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 6;
  const pad = 28;
  const r = 56;
  ctx.beginPath();
  ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, r);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Draw centered crisp icon
  ctx.save();
  ctx.translate(size / 2, size / 2 - 24);
  ctx.strokeStyle = block.fg;
  ctx.fillStyle = block.accent;
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (block.icon) {
    case 'instagram': {
      // Modern rounded camera square + lens + dot
      const grad = ctx.createLinearGradient(-85, 85, 85, -85);
      grad.addColorStop(0, '#F59E0B');
      grad.addColorStop(0.5, '#EC4899');
      grad.addColorStop(1, '#6366F1');
      ctx.strokeStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-84, -84, 168, 168, 46);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(46, -46, 13, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'chart': {
      // Ascending growth bars + arrow
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath();
      ctx.roundRect(-78, 18, 34, 62, 10);
      ctx.roundRect(-24, -18, 34, 98, 10);
      ctx.fill();
      ctx.fillStyle = '#FFC629';
      ctx.beginPath();
      ctx.roundRect(30, -56, 34, 136, 10);
      ctx.fill();
      ctx.strokeStyle = '#FFC629';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(-76, -18);
      ctx.lineTo(-10, -64);
      ctx.lineTo(54, -92);
      ctx.stroke();
      break;
    }
    case 'video': {
      // Crisp play reel rounded card
      ctx.fillStyle = '#071A38';
      ctx.beginPath();
      ctx.roundRect(-86, -68, 172, 136, 34);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-22, -36);
      ctx.lineTo(38, 0);
      ctx.lineTo(-22, 36);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'globe': {
      // Clean modern globe wireframe
      ctx.strokeStyle = '#18D5E8';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(0, 0, 78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, 36, 78, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-76, 0);
      ctx.lineTo(76, 0);
      ctx.stroke();
      break;
    }
    case 'search': {
      // Clean bold magnifying glass + Google-inspired blue/yellow highlight
      ctx.strokeStyle = '#0866F5';
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.arc(-16, -16, 56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#FFC629';
      ctx.beginPath();
      ctx.moveTo(26, 26);
      ctx.lineTo(76, 76);
      ctx.stroke();
      break;
    }
    case 'code': {
      // Crisp < /> brackets
      ctx.strokeStyle = '#FFC629';
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(-40, -48);
      ctx.lineTo(-86, 0);
      ctx.lineTo(-40, 48);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(40, -48);
      ctx.lineTo(86, 0);
      ctx.lineTo(40, 48);
      ctx.stroke();
      ctx.strokeStyle = '#18D5E8';
      ctx.beginPath();
      ctx.moveTo(18, -64);
      ctx.lineTo(-18, 64);
      ctx.stroke();
      break;
    }
    case 'spark': {
      // Four-point creative star sparkle
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.quadraticCurveTo(10, -10, 82, 0);
      ctx.quadraticCurveTo(10, 10, 0, 82);
      ctx.quadraticCurveTo(-10, 10, -82, 0);
      ctx.quadraticCurveTo(-10, -10, 0, -82);
      ctx.fill();
      ctx.fillStyle = '#FFC629';
      ctx.beginPath();
      ctx.arc(54, -52, 16, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'bolt':
    default: {
      // Crisp electric automation lightning bolt
      ctx.fillStyle = '#0866F5';
      ctx.beginPath();
      ctx.moveTo(14, -84);
      ctx.lineTo(-56, 8);
      ctx.lineTo(-4, 8);
      ctx.lineTo(-18, 84);
      ctx.lineTo(56, -12);
      ctx.lineTo(4, -12);
      ctx.closePath();
      ctx.fill();
      break;
    }
  }
  ctx.restore();

  // Bottom crisp service label
  ctx.fillStyle = block.fg;
  ctx.font = '800 50px Poppins, Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(block.shortLabel, size / 2, size - 96);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 24, 256, 256, 230);
  grad.addColorStop(0, 'rgba(7, 26, 56, 0.22)');
  grad.addColorStop(0.45, 'rgba(8, 102, 245, 0.09)');
  grad.addColorStop(0.8, 'rgba(7, 26, 56, 0.02)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Lightweight interactive fallback grid rendered when WebGL is unavailable.
 */
function FallbackCubeGrid({ onNavigate }) {
  return (
    <div className="w-full max-w-[380px] mx-auto grid grid-cols-2 gap-3 p-4">
      {CUBE_BLOCKS.slice(0, 6).map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => onNavigate(b.route)}
          style={{ backgroundColor: b.bg, color: b.fg, borderColor: b.border }}
          className="rounded-3xl border p-5 text-left shadow-md hover:scale-[1.03] transition-transform flex flex-col justify-between min-h-[108px]"
        >
          <span className="text-xs font-bold opacity-80">{b.shortLabel}</span>
          <span className="font-heading font-extrabold text-sm leading-tight">{b.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function HeroServicesCube3D({ explodeStateRef }) {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [hoveredBlock, setHoveredBlock] = useState(null);
  const [webglFailed, setWebglFailed] = useState(false);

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
      setWebglFailed(true);
      return;
    }

    const getSize = () => ({
      width: Math.max(container.clientWidth, 1),
      height: Math.max(container.clientHeight, 1),
    });

    const { width: w0, height: h0 } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w0, h0, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural studio HDR-like softbox reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(34, w0 / h0, 0.1, 40);
    camera.position.set(0, 0.15, 6.9);

    // Balanced bright gallery 3-point lighting
    scene.add(new THREE.HemisphereLight(0xffffff, 0xe8eff9, 0.96));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x18d5e8, 1.1);
    rimCyan.position.set(-5, 2.5, -4);
    scene.add(rimCyan);

    const rimYellow = new THREE.DirectionalLight(0xffc629, 0.95);
    rimYellow.position.set(4, -3, 3);
    scene.add(rimYellow);

    // Master rotating cube cluster group
    const cluster = new THREE.Group();
    scene.add(cluster);

    const disposables = [];
    const track = (item) => {
      disposables.push(item);
      return item;
    };

    // Single shared high-precision rounded cube geometry for optimal GPU instancing
    const blockGeo = track(new RoundedBoxGeometry(0.96, 0.96, 0.96, 5, 0.15));
    const facePlaneGeo = track(new THREE.PlaneGeometry(0.76, 0.76));

    const blockMeshes = [];
    const blockStates = [];
    const assemblyAnim = { progress: prefersReducedMotion ? 1 : 0 };

    // Build all 8 modular rounded blocks with icons on ALL outward faces
    CUBE_BLOCKS.forEach((data, idx) => {
      const group = new THREE.Group();

      const mat = track(
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(data.bg),
          metalness: data.bg === '#071A38' ? 0.25 : 0.12,
          roughness: 0.14,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          reflectivity: 1.0,
          envMapIntensity: 1.25,
        })
      );

      const coreMesh = new THREE.Mesh(blockGeo, mat);
      coreMesh.userData = { blockIndex: idx, block: data };
      group.add(coreMesh);
      blockMeshes.push(coreMesh);

      // Apply crisp service face icon texture cleanly to all 3 outward-facing sides of this octant
      const tex = track(createBlockFaceTexture(data));
      const decalMat = track(
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.22,
          metalness: 0.05,
          transparent: false,
        })
      );

      const sx = Math.sign(data.pos[0]);
      const sy = Math.sign(data.pos[1]);
      const sz = Math.sign(data.pos[2]);

      const addFace = (pos, rot) => {
        const plane = new THREE.Mesh(facePlaneGeo, decalMat);
        plane.position.set(pos[0], pos[1], pos[2]);
        plane.rotation.set(rot[0], rot[1], rot[2]);
        plane.userData = { blockIndex: idx, block: data };
        group.add(plane);
        blockMeshes.push(plane);
      };

      // Front/Back (Z), Left/Right (X), Top/Bottom (Y) outward faces
      addFace([0, 0, sz * 0.483], sz > 0 ? [0, 0, 0] : [0, Math.PI, 0]);
      addFace([sx * 0.483, 0, 0], [0, sx > 0 ? Math.PI / 2 : -Math.PI / 2, 0]);
      addFace([0, sy * 0.483, 0], [sy > 0 ? -Math.PI / 2 : Math.PI / 2, 0, 0]);

      // Start position spread gently outward for smooth assembly on load
      const state = {
        basePos: new THREE.Vector3(...data.pos),
        hoverScale: 1,
        hoverOffset: 0,
        assemblyOffset: prefersReducedMotion ? 0 : 1,
        scatterTilt: new THREE.Vector3(
          (Math.random() - 0.5) * 0.85,
          (Math.random() - 0.5) * 0.85,
          (Math.random() - 0.5) * 0.65
        ),
        group,
        data,
      };
      group.position.copy(state.basePos);
      cluster.add(group);
      blockStates.push(state);
    });

    // Minimalist floating brand accent spheres (pure gallery polish, zero clutter)
    const accentSpheres = [];
    const sphereConfigs = [
      { pos: [1.75, 1.35, -0.3], r: 0.12, hex: 0xffc629, speed: 0.9 },
      { pos: [-1.85, -1.05, 0.4], r: 0.095, hex: 0x18d5e8, speed: 1.15 },
      { pos: [-1.62, 1.3, -0.6], r: 0.08, hex: 0x0866f5, speed: 0.8 },
    ];
    sphereConfigs.forEach((cfg) => {
      const mesh = new THREE.Mesh(
        track(new THREE.SphereGeometry(cfg.r, 24, 24)),
        track(
          new THREE.MeshPhysicalMaterial({
            color: cfg.hex,
            metalness: 0.35,
            roughness: 0.12,
            clearcoat: 1,
          })
        )
      );
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      scene.add(mesh);
      accentSpheres.push({ mesh, cfg });
    });

    // Soft studio contact shadow underneath the cube
    const shadowTex = track(createContactShadowTexture());
    const shadowGeo = track(new THREE.PlaneGeometry(4.4, 4.4));
    const shadowMat = track(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.8,
      })
    );
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.95, 0);
    scene.add(shadowPlane);

    // Smooth page-load GSAP block assembly animation
    if (!prefersReducedMotion) {
      gsap.to(assemblyAnim, {
        progress: 1,
        duration: 1.2,
        ease: 'back.out(1.25)',
      });
      blockStates.forEach((st, i) => {
        gsap.to(st, {
          assemblyOffset: 0,
          duration: 1.15,
          delay: 0.04 + i * 0.055,
          ease: 'back.out(1.2)',
        });
      });
    }

    // Raycaster + interactive hover, drag-rotation, and click-to-navigate
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-10, -10);
    let hoveredIndex = -1;

    const dragState = {
      active: false,
      moved: false,
      lastX: 0,
      lastY: 0,
      velX: 0,
      velY: 0,
      rotOffsetX: 0,
      rotOffsetY: 0,
    };

    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };

    const updatePointer = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseTarget.x = Math.max(-1, Math.min(1, pointerNDC.x));
      mouseTarget.y = Math.max(-1, Math.min(1, pointerNDC.y));
    };

    const onPointerDown = (e) => {
      dragState.active = true;
      dragState.moved = false;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;
    };

    const onPointerMove = (e) => {
      updatePointer(e);
      if (dragState.active) {
        const dx = e.clientX - dragState.lastX;
        const dy = e.clientY - dragState.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) dragState.moved = true;
        dragState.rotOffsetY += dx * 0.0085;
        dragState.rotOffsetX += dy * 0.0085;
        dragState.velY = dx * 0.004;
        dragState.velX = dy * 0.004;
        dragState.lastX = e.clientX;
        dragState.lastY = e.clientY;
      }
    };

    const onPointerUp = () => {
      if (dragState.active && !dragState.moved && hoveredIndex >= 0) {
        const target = CUBE_BLOCKS[hoveredIndex];
        if (target?.route) navigate(target.route);
      }
      dragState.active = false;
    };

    const onPointerLeave = () => {
      dragState.active = false;
      pointerNDC.set(-10, -10);
      mouseTarget.x = 0;
      mouseTarget.y = 0;
      if (hoveredIndex !== -1) {
        hoveredIndex = -1;
        setHoveredBlock(null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    // Responsive sizing
    let baseScale = 1;
    const fitSize = () => {
      const { width, height } = getSize();
      camera.aspect = width / height;
      baseScale = width < 380 ? 0.72 : width < 520 ? 0.84 : width < 900 ? 0.94 : 1.02;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    fitSize();
    const ro = new ResizeObserver(fitSize);
    ro.observe(container);

    // Pause GPU loop when offscreen
    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let rafId = null;
    let disposed = false;

    const renderFrame = (elapsed) => {
      const explode = Math.max(0, Math.min(1, explodeStateRef?.current?.value ?? 0));

      // Damped mouse parallax
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.06;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.06;

      // Apply gentle momentum decay after drag
      if (!dragState.active) {
        dragState.rotOffsetY += dragState.velY;
        dragState.rotOffsetX += dragState.velX;
        dragState.velX *= 0.92;
        dragState.velY *= 0.92;
      }

      // Continuous slow studio rotation + mouse steering
      const autoY = prefersReducedMotion ? -0.58 : -0.55 + elapsed * 0.24;
      const autoX = prefersReducedMotion ? 0.42 : 0.38 + Math.sin(elapsed * 0.35) * 0.1;

      cluster.rotation.y = autoY + dragState.rotOffsetY + mouseCurrent.x * 0.32;
      cluster.rotation.x = Math.max(
        -1.15,
        Math.min(1.15, autoX + dragState.rotOffsetX - mouseCurrent.y * 0.22)
      );

      // Gentle vertical levitation
      const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.09;
      cluster.position.y = floatY;
      cluster.position.x = mouseCurrent.x * 0.12;
      cluster.scale.setScalar(baseScale);

      // Hover raycast
      if (!dragState.active && pointerNDC.x > -2) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(blockMeshes, false);
        const nextIdx = hits.length > 0 ? hits[0].object.userData.blockIndex : -1;
        if (nextIdx !== hoveredIndex) {
          hoveredIndex = nextIdx;
          setHoveredBlock(nextIdx >= 0 ? CUBE_BLOCKS[nextIdx] : null);
          renderer.domElement.style.cursor = nextIdx >= 0 ? 'pointer' : 'grab';
        }
      }

      // Animate individual blocks: assembly + hover expansion + scroll explode separation
      blockStates.forEach((st, idx) => {
        const isHovered = idx === hoveredIndex;
        const targetScale = isHovered ? 1.11 : 1.0;
        const targetHoverOff = isHovered ? 0.22 : 0;

        st.hoverScale += (targetScale - st.hoverScale) * 0.14;
        st.hoverOffset += (targetHoverOff - st.hoverOffset) * 0.14;

        const spreadFactor = 1 + st.assemblyOffset * 1.45 + explode * 1.15 + st.hoverOffset;
        st.group.position.copy(st.basePos).multiplyScalar(spreadFactor);
        st.group.scale.setScalar(st.hoverScale * (1 - st.assemblyOffset * 0.18));

        st.group.rotation.set(
          st.scatterTilt.x * (st.assemblyOffset + explode * 0.55),
          st.scatterTilt.y * (st.assemblyOffset + explode * 0.55),
          st.scatterTilt.z * (st.assemblyOffset + explode * 0.4)
        );
      });

      // Float subtle accent beads
      accentSpheres.forEach(({ mesh, cfg }, i) => {
        mesh.position.y = cfg.pos[1] * baseScale + Math.sin(elapsed * cfg.speed + i * 2) * 0.14;
        mesh.position.x = cfg.pos[0] * baseScale + mouseCurrent.x * 0.22;
      });

      // Soft contact shadow responds to levitation and explode state
      const sScale = (1 - floatY * 0.35 + explode * 0.22) * baseScale;
      shadowPlane.scale.set(sScale, sScale, 1);
      shadowMat.opacity = Math.max(0.2, 0.78 - explode * 0.45 - floatY * 0.4);

      renderer.render(scene, camera);
    };

    renderFrame(0);

    if (!prefersReducedMotion) {
      const tick = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(tick);
        if (!isVisible) return;
        renderFrame(clock.getElapsedTime());
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);

      disposables.forEach((d) => d?.dispose?.());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [navigate, explodeStateRef]);

  if (webglFailed) {
    return <FallbackCubeGrid onNavigate={navigate} />;
  }

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-[330px] sm:h-[400px] lg:h-[460px] xl:h-[500px] cursor-grab active:cursor-grabbing select-none"
        role="img"
        aria-label="Interactive 3D modular Digital Services Cube. Hover to preview services, drag to rotate, click any block to open its service page."
      />

      {/* Sleek Live Service Label Pill on Hover */}
      <div className="h-9 flex items-center justify-center -mt-2 relative z-20">
        {hoveredBlock ? (
          <button
            type="button"
            onClick={() => navigate(hoveredBlock.route)}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900 text-white text-xs font-bold shadow-lg border border-white/10 transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-accent-yellow" />
            <span>{hoveredBlock.label}</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent-yellow" />
          </button>
        ) : (
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Drag to rotate &middot; Click any block
          </span>
        )}
      </div>
    </div>
  );
}

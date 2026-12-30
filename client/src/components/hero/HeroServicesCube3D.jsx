import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowRight } from 'lucide-react';

/**
 * 8 tightly assembled glossy ceramic rounded blocks forming DigiBuddy4U's
 * signature 2×2×2 Digital Services Cube. Every block links to a real service route.
 * Logos are rendered as unlit transparent decals (toneMapped: false) so original
 * brand colors stay 100% vivid and never wash out under studio lighting.
 */
const CUBE_BLOCKS = [
  {
    id: 'meta',
    label: 'Performance Marketing & Meta Ads',
    shortLabel: 'Meta',
    route: '/services/performance-marketing',
    pos: [-0.506, 0.506, 0.506],
    bodyColor: '#E5EBF4',
    icon: 'meta',
    wordColor: '#0064E0',
    isDark: false,
  },
  {
    id: 'google',
    label: 'SEO & Google Ads',
    shortLabel: 'Google',
    route: '/services/seo-online-presence',
    pos: [0.506, 0.506, 0.506],
    bodyColor: '#F3F6FA',
    icon: 'google',
    wordColor: '#4285F4',
    isDark: false,
  },
  {
    id: 'instagram',
    label: 'Social Media Marketing',
    shortLabel: 'Instagram',
    route: '/services/social-media-marketing',
    pos: [-0.506, -0.506, 0.506],
    bodyColor: '#EDE7E4',
    icon: 'instagram',
    wordColor: '#D62976',
    isDark: false,
  },
  {
    id: 'facebook',
    label: 'Social & Meta Campaigns',
    shortLabel: 'facebook',
    route: '/services/social-media-marketing',
    pos: [0.506, -0.506, 0.506],
    bodyColor: '#E2E9F5',
    icon: 'facebook',
    wordColor: '#1877F2',
    isDark: false,
  },
  {
    id: 'whatsapp',
    label: 'AI & WhatsApp Automation',
    shortLabel: 'WhatsApp',
    route: '/services/ai-business-automation',
    pos: [0.506, 0.506, -0.506],
    bodyColor: '#E0EFE6',
    icon: 'whatsapp',
    wordColor: '#16A34A',
    isDark: false,
  },
  {
    id: 'youtube',
    label: 'Video Production & Reels',
    shortLabel: 'Reels',
    route: '/services/video-production-content-creation',
    pos: [-0.506, 0.506, -0.506],
    bodyColor: '#F2ECE0',
    icon: 'youtube',
    wordColor: '#DC2626',
    isDark: false,
  },
  {
    id: 'web',
    label: 'Website Design & Development',
    shortLabel: 'Websites',
    route: '/services/website-development',
    pos: [0.506, -0.506, -0.506],
    bodyColor: '#0A2145',
    icon: 'web',
    wordColor: '#18D5E8',
    isDark: true,
  },
  {
    id: 'software',
    label: 'Custom Software & Apps',
    shortLabel: 'Software',
    route: '/services/custom-software-development',
    pos: [-0.506, -0.506, -0.506],
    bodyColor: '#071A38',
    icon: 'code',
    wordColor: '#FFC629',
    isDark: true,
  },
];

/**
 * Generates ultra-crisp TRANSPARENT 512×512 full-saturation platform logo decals.
 * Zero background fill = glossy ceramic block sheen shows directly behind the logo.
 */
function createLogoDecalTexture(block, variant = 'logo') {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  if (variant === 'wordmark') {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (block.icon === 'google') {
      const letters = [
        { c: 'G', color: '#4285F4' },
        { c: 'o', color: '#EA4335' },
        { c: 'o', color: '#FBBC05' },
        { c: 'g', color: '#4285F4' },
        { c: 'l', color: '#34A853' },
        { c: 'e', color: '#EA4335' },
      ];
      ctx.font = '800 112px Poppins, Inter, sans-serif';
      const totalW = letters.reduce((acc, l) => acc + ctx.measureText(l.c).width, 0);
      let x = size / 2 - totalW / 2;
      ctx.textAlign = 'left';
      letters.forEach((l) => {
        ctx.fillStyle = l.color;
        ctx.fillText(l.c, x, size / 2);
        x += ctx.measureText(l.c).width;
      });
    } else if (block.icon === 'facebook') {
      ctx.fillStyle = '#1877F2';
      ctx.font = '800 92px Poppins, Inter, sans-serif';
      ctx.fillText('facebook', size / 2, size / 2);
    } else {
      ctx.fillStyle = block.wordColor;
      ctx.font = '800 100px Poppins, Inter, sans-serif';
      ctx.fillText(block.shortLabel, size / 2, size / 2);
    }
  } else {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (block.icon) {
      case 'meta': {
        const g = ctx.createLinearGradient(-150, 0, 150, 0);
        g.addColorStop(0, '#0064E0');
        g.addColorStop(0.5, '#0081FB');
        g.addColorStop(1, '#0866F5');
        ctx.strokeStyle = g;
        ctx.lineWidth = 38;
        ctx.beginPath();
        ctx.moveTo(0, 16);
        ctx.bezierCurveTo(-64, -108, -162, -80, -150, 24);
        ctx.bezierCurveTo(-142, 102, -52, 98, 0, 16);
        ctx.bezierCurveTo(52, -66, 142, -102, 150, -12);
        ctx.bezierCurveTo(162, 96, 62, 108, 0, 16);
        ctx.stroke();
        break;
      }
      case 'google': {
        const r = 128;
        const lw = 52;
        ctx.lineWidth = lw;
        ctx.lineCap = 'butt';
        ctx.strokeStyle = '#EA4335';
        ctx.beginPath();
        ctx.arc(0, 0, r, -Math.PI * 0.78, -Math.PI * 0.16);
        ctx.stroke();
        ctx.strokeStyle = '#FBBC05';
        ctx.beginPath();
        ctx.arc(0, 0, r, Math.PI * 0.82, Math.PI * 1.24);
        ctx.stroke();
        ctx.strokeStyle = '#34A853';
        ctx.beginPath();
        ctx.arc(0, 0, r, Math.PI * 0.22, Math.PI * 0.84);
        ctx.stroke();
        ctx.strokeStyle = '#4285F4';
        ctx.beginPath();
        ctx.arc(0, 0, r, -Math.PI * 0.04, Math.PI * 0.24);
        ctx.stroke();
        ctx.fillStyle = '#4285F4';
        ctx.fillRect(0, -26, r + lw / 2 - 2, 52);
        break;
      }
      case 'instagram': {
        const grad = ctx.createLinearGradient(-135, 135, 135, -135);
        grad.addColorStop(0, '#FFDC80');
        grad.addColorStop(0.25, '#F56040');
        grad.addColorStop(0.55, '#E1306C');
        grad.addColorStop(0.82, '#833AB4');
        grad.addColorStop(1, '#405DE6');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(-142, -142, 284, 284, 72);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 24;
        ctx.beginPath();
        ctx.roundRect(-94, -94, 188, 188, 48);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(54, -54, 14, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'facebook': {
        ctx.fillStyle = '#1877F2';
        ctx.beginPath();
        ctx.arc(0, 0, 146, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 250px Poppins, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('f', 16, 36);
        break;
      }
      case 'whatsapp': {
        ctx.fillStyle = '#25D366';
        ctx.beginPath();
        ctx.arc(0, -6, 136, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-98, 72);
        ctx.lineTo(-128, 138);
        ctx.lineTo(-46, 114);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 26;
        ctx.beginPath();
        ctx.arc(0, -6, 68, 0.45, Math.PI * 1.15);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-44, -38, 18, 0, Math.PI * 2);
        ctx.arc(42, 34, 18, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'youtube': {
        ctx.fillStyle = '#FF0000';
        ctx.beginPath();
        ctx.roundRect(-146, -104, 292, 208, 52);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(-34, -52);
        ctx.lineTo(62, 0);
        ctx.lineTo(-34, 52);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'web': {
        ctx.strokeStyle = '#18D5E8';
        ctx.lineWidth = 24;
        ctx.beginPath();
        ctx.arc(0, 0, 126, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, 58, 126, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-124, 0);
        ctx.lineTo(124, 0);
        ctx.stroke();
        break;
      }
      case 'code':
      default: {
        ctx.strokeStyle = '#FFC629';
        ctx.lineWidth = 28;
        ctx.beginPath();
        ctx.moveTo(-58, -68);
        ctx.lineTo(-132, 0);
        ctx.lineTo(-58, 68);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(58, -68);
        ctx.lineTo(132, 0);
        ctx.lineTo(58, 68);
        ctx.stroke();
        ctx.strokeStyle = '#18D5E8';
        ctx.beginPath();
        ctx.moveTo(24, -96);
        ctx.lineTo(-24, 96);
        ctx.stroke();
        break;
      }
    }
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Generates DigiBuddy4U's signature sculptural electric-blue & golden-yellow
 * fluid orbital ribbons wrapping cleanly around the modular cube.
 */
function buildFluidRibbons(track) {
  const group = new THREE.Group();

  // Smooth electric-blue glossy fluid orbital curve embracing the cube diagonally
  const bluePoints = [];
  const count = 96;
  for (let i = 0; i < count; i += 1) {
    const t = (i / count) * Math.PI * 2;
    const rx = 1.68 + Math.sin(t * 2) * 0.14;
    const ry = 0.58 * Math.sin(t + 0.4) + 0.12 * Math.cos(t * 3);
    const rz = 1.68 + Math.cos(t * 2) * 0.14;
    bluePoints.push(new THREE.Vector3(Math.cos(t) * rx, ry, Math.sin(t) * rz));
  }
  const blueCurve = new THREE.CatmullRomCurve3(bluePoints, true);
  const blueGeo = track(new THREE.TubeGeometry(blueCurve, 180, 0.088, 24, true));
  const blueMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x0866f5,
      emissive: 0x042d78,
      emissiveIntensity: 0.18,
      metalness: 0.35,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      envMapIntensity: 1.5,
    })
  );
  const blueRibbon = new THREE.Mesh(blueGeo, blueMat);
  blueRibbon.rotation.set(0.32, 0.25, -0.46);
  group.add(blueRibbon);

  // Interlocking polished golden-yellow metallic ribbon
  const goldPoints = [];
  for (let i = 0; i < count; i += 1) {
    const t = (i / count) * Math.PI * 2;
    const rx = 1.56 + Math.cos(t * 2) * 0.11;
    const ry = 0.5 * Math.cos(t) - 0.1 * Math.sin(t * 3);
    const rz = 1.56 + Math.sin(t * 2) * 0.11;
    goldPoints.push(new THREE.Vector3(Math.cos(t) * rx, ry, Math.sin(t) * rz));
  }
  const goldCurve = new THREE.CatmullRomCurve3(goldPoints, true);
  const goldGeo = track(new THREE.TubeGeometry(goldCurve, 160, 0.044, 20, true));
  const goldMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffc629,
      emissive: 0x6b4700,
      emissiveIntensity: 0.12,
      metalness: 0.78,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.45,
    })
  );
  const goldRibbon = new THREE.Mesh(goldGeo, goldMat);
  goldRibbon.rotation.set(-0.42, -0.18, 0.54);
  group.add(goldRibbon);

  return { group, blueRibbon, goldRibbon };
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 32, 256, 256, 232);
  grad.addColorStop(0, 'rgba(7, 26, 56, 0.30)');
  grad.addColorStop(0.42, 'rgba(8, 102, 245, 0.12)');
  grad.addColorStop(0.75, 'rgba(7, 26, 56, 0.03)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  return new THREE.CanvasTexture(canvas);
}

function FallbackCubeGrid({ onNavigate }) {
  return (
    <div className="w-full max-w-[420px] mx-auto grid grid-cols-2 gap-3 p-4">
      {CUBE_BLOCKS.slice(0, 6).map((b) => (
        <button
          key={b.id}
          type="button"
          onClick={() => onNavigate(b.route)}
          style={{ backgroundColor: b.bodyColor }}
          className="rounded-3xl border border-slate-200 p-5 text-left shadow-md hover:border-primary transition-all flex flex-col justify-between min-h-[112px]"
        >
          <span className="text-xs font-extrabold" style={{ color: b.wordColor }}>
            {b.shortLabel}
          </span>
          <span
            className={`font-heading font-bold text-sm leading-tight ${
              b.isDark ? 'text-white' : 'text-navy-900'
            }`}
          >
            {b.label}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function HeroServicesCube3D({
  explodeStateRef,
  activeBlockId = null,
  onBlockHover = null,
}) {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [hoveredBlock, setHoveredBlock] = useState(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const activeBlockRef = useRef(activeBlockId);
  const onBlockHoverRef = useRef(onBlockHover);
  useEffect(() => {
    activeBlockRef.current = activeBlockId;
  }, [activeBlockId]);
  useEffect(() => {
    onBlockHoverRef.current = onBlockHover;
  }, [onBlockHover]);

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
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Realistic studio HDR softbox environment reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(34, w0 / h0, 0.1, 40);
    camera.position.set(0, 0.18, 6.2);

    // Sculptural 3-point Cinema 4D lighting rig (rich shadows + crisp specular bevels)
    scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 0.72));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5.5, 7, 5.5);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x18d5e8, 1.15);
    cyanRim.position.set(-5.5, 2.5, -4);
    scene.add(cyanRim);

    const goldRim = new THREE.DirectionalLight(0xffc629, 0.9);
    goldRim.position.set(4.5, -3.5, 3);
    scene.add(goldRim);

    const cluster = new THREE.Group();
    scene.add(cluster);

    const disposables = [];
    const track = (x) => {
      disposables.push(x);
      return x;
    };

    // Deep obsidian-navy interior core nestled tightly inside the seams for crisp ambient occlusion
    const coreShadowCube = new THREE.Mesh(
      track(new RoundedBoxGeometry(1.74, 1.74, 1.74, 3, 0.18)),
      track(
        new THREE.MeshBasicMaterial({
          color: 0x071a38,
        })
      )
    );
    cluster.add(coreShadowCube);

    // Tightly assembled rounded glossy ceramic blocks
    const blockGeo = track(new RoundedBoxGeometry(0.99, 0.99, 0.99, 6, 0.165));
    const facePlaneGeo = track(new THREE.PlaneGeometry(0.68, 0.68));

    const blockMeshes = [];
    const blockStates = [];

    CUBE_BLOCKS.forEach((data, idx) => {
      const group = new THREE.Group();

      const bodyMat = track(
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(data.bodyColor),
          metalness: data.isDark ? 0.38 : 0.08,
          roughness: data.isDark ? 0.16 : 0.14,
          clearcoat: 1.0,
          clearcoatRoughness: 0.045,
          reflectivity: 1.0,
          envMapIntensity: data.isDark ? 1.35 : 1.05,
        })
      );

      const core = new THREE.Mesh(blockGeo, bodyMat);
      core.userData = { blockIndex: idx, block: data };
      group.add(core);
      blockMeshes.push(core);

      // UNLIT transparent decals (toneMapped: false) keep original brand colors 100% vivid!
      const logoTex = track(createLogoDecalTexture(data, 'logo'));
      const wordTex = track(createLogoDecalTexture(data, 'wordmark'));

      const logoMat = track(
        new THREE.MeshBasicMaterial({
          map: logoTex,
          transparent: true,
          toneMapped: false,
          depthWrite: false,
        })
      );
      const wordMat = track(
        new THREE.MeshBasicMaterial({
          map: wordTex,
          transparent: true,
          toneMapped: false,
          depthWrite: false,
        })
      );

      const sx = Math.sign(data.pos[0]);
      const sy = Math.sign(data.pos[1]);
      const sz = Math.sign(data.pos[2]);

      const addFace = (pos, rot, mat) => {
        const p = new THREE.Mesh(facePlaneGeo, mat);
        p.position.set(...pos);
        p.rotation.set(...rot);
        p.userData = { blockIndex: idx, block: data };
        group.add(p);
        blockMeshes.push(p);
      };

      const frontIsWord = data.id === 'facebook';
      const sideIsWord = data.id === 'google';
      addFace([0, 0, sz * 0.498], sz > 0 ? [0, 0, 0] : [0, Math.PI, 0], frontIsWord ? wordMat : logoMat);
      addFace([sx * 0.498, 0, 0], [0, sx > 0 ? Math.PI / 2 : -Math.PI / 2, 0], sideIsWord ? wordMat : logoMat);
      addFace([0, sy * 0.498, 0], [sy > 0 ? -Math.PI / 2 : Math.PI / 2, 0, 0], data.id === 'meta' ? wordMat : logoMat);

      const st = {
        basePos: new THREE.Vector3(...data.pos),
        hoverScale: 1,
        hoverOffset: 0,
        assemblyOffset: prefersReducedMotion ? 0 : 1,
        tilt: new THREE.Vector3(
          (Math.random() - 0.5) * 0.65,
          (Math.random() - 0.5) * 0.65,
          (Math.random() - 0.5) * 0.45
        ),
        group,
        data,
      };
      group.position.copy(st.basePos);
      cluster.add(group);
      blockStates.push(st);
    });

    // Original DigiBuddy4U electric-blue & golden-yellow sculptural fluid ribbons
    const { group: ribbonGroup, blueRibbon, goldRibbon } = buildFluidRibbons(track);
    cluster.add(ribbonGroup);

    // Rich ambient contact shadow directly underneath the cube
    const shadowTex = track(createContactShadowTexture());
    const shadowPlane = new THREE.Mesh(
      track(new THREE.PlaneGeometry(4.8, 4.8)),
      track(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.92,
        })
      )
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.92, 0);
    scene.add(shadowPlane);

    if (!prefersReducedMotion) {
      blockStates.forEach((st, i) => {
        gsap.to(st, {
          assemblyOffset: 0,
          duration: 1.05,
          delay: 0.03 + i * 0.045,
          ease: 'back.out(1.2)',
        });
      });
    }

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-10, -10);
    let hoveredIndex = -1;

    const drag = { active: false, moved: false, lx: 0, ly: 0, vx: 0, vy: 0, rx: 0, ry: 0 };
    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };

    const updateNDC = (e) => {
      const r = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      mouseTarget.x = Math.max(-1, Math.min(1, pointerNDC.x));
      mouseTarget.y = Math.max(-1, Math.min(1, pointerNDC.y));
    };

    const onDown = (e) => {
      drag.active = true;
      drag.moved = false;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
    };

    const onMove = (e) => {
      updateNDC(e);
      if (drag.active) {
        const dx = e.clientX - drag.lx;
        const dy = e.clientY - drag.ly;
        if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
        drag.ry += dx * 0.0085;
        drag.rx += dy * 0.0085;
        drag.vy = dx * 0.004;
        drag.vx = dy * 0.004;
        drag.lx = e.clientX;
        drag.ly = e.clientY;
      }
    };

    const onUp = () => {
      if (drag.active && !drag.moved && hoveredIndex >= 0) {
        navigate(CUBE_BLOCKS[hoveredIndex].route);
      }
      drag.active = false;
    };

    const onLeave = () => {
      drag.active = false;
      pointerNDC.set(-10, -10);
      mouseTarget.x = 0;
      mouseTarget.y = 0;
      if (hoveredIndex !== -1) {
        hoveredIndex = -1;
        setHoveredBlock(null);
        onBlockHoverRef.current?.(null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointerleave', onLeave);

    let baseScale = 1.08;
    const fitSize = () => {
      const { width, height } = getSize();
      camera.aspect = width / height;
      baseScale = width < 380 ? 0.72 : width < 520 ? 0.85 : width < 900 ? 0.96 : 1.06;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    fitSize();
    const ro = new ResizeObserver(fitSize);
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { rootMargin: '120px 0px' });
    io.observe(container);

    const clock = new THREE.Clock();
    let rafId = null;
    let disposed = false;

    const renderFrame = (elapsed) => {
      const explode = Math.max(0, Math.min(1, explodeStateRef?.current?.value ?? 0));

      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.06;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.06;

      if (!drag.active) {
        drag.ry += drag.vy;
        drag.rx += drag.vx;
        drag.vx *= 0.92;
        drag.vy *= 0.92;
      }

      // Iconic 3/4 isometric studio view showing front, top, and side depth clearly
      const autoY = prefersReducedMotion ? -0.62 : -0.62 + Math.sin(elapsed * 0.34) * 0.28 + elapsed * 0.07;
      const autoX = prefersReducedMotion ? 0.44 : 0.44 + Math.sin(elapsed * 0.28) * 0.08;

      cluster.rotation.y = autoY + drag.ry + mouseCurrent.x * 0.34;
      cluster.rotation.x = Math.max(-1.1, Math.min(1.1, autoX + drag.rx - mouseCurrent.y * 0.2));

      const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.95) * 0.075;
      cluster.position.y = floatY;
      cluster.scale.setScalar(baseScale);

      // Gentle counter-rotating sculptural fluid ribbons
      blueRibbon.rotation.z = -0.46 + elapsed * 0.14;
      goldRibbon.rotation.z = 0.54 - elapsed * 0.18;
      ribbonGroup.scale.setScalar(1 + explode * 0.38);

      // Hide inner core occlusion slightly once blocks explode apart on scroll
      coreShadowCube.visible = explode < 0.22;

      if (!drag.active && pointerNDC.x > -2) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(blockMeshes, false);
        const nextIdx = hits.length > 0 ? hits[0].object.userData.blockIndex : -1;
        if (nextIdx !== hoveredIndex) {
          hoveredIndex = nextIdx;
          const blk = nextIdx >= 0 ? CUBE_BLOCKS[nextIdx] : null;
          setHoveredBlock(blk);
          onBlockHoverRef.current?.(blk ? blk.id : null);
          renderer.domElement.style.cursor = nextIdx >= 0 ? 'pointer' : 'grab';
        }
      }

      // External typography hover sync (expands matching cube block even when cursor is on text!)
      const extId = activeBlockRef.current;
      const extIdx = extId ? CUBE_BLOCKS.findIndex((b) => b.id === extId) : -1;
      const visualActiveIdx = hoveredIndex >= 0 ? hoveredIndex : extIdx;

      blockStates.forEach((st, idx) => {
        const isHovered = idx === visualActiveIdx;
        st.hoverScale += ((isHovered ? 1.11 : 1) - st.hoverScale) * 0.14;
        st.hoverOffset += ((isHovered ? 0.19 : 0) - st.hoverOffset) * 0.14;

        const spread = 1 + st.assemblyOffset * 1.1 + explode * 1.05 + st.hoverOffset;
        st.group.position.copy(st.basePos).multiplyScalar(spread);
        st.group.scale.setScalar(st.hoverScale);
        st.group.rotation.set(
          st.tilt.x * (st.assemblyOffset + explode * 0.5),
          st.tilt.y * (st.assemblyOffset + explode * 0.5),
          st.tilt.z * (st.assemblyOffset + explode * 0.35)
        );
      });

      const sScale = (1 - floatY * 0.35 + explode * 0.25) * baseScale;
      shadowPlane.scale.set(sScale, sScale, 1);
      shadowPlane.material.opacity = Math.max(0.2, 0.92 - explode * 0.52);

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
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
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

  // Subtle compact height fits centered editorial composition with zero clipping
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-[300px] sm:h-[380px] lg:h-[460px] xl:h-[500px] cursor-grab active:cursor-grabbing select-none"
        role="img"
        aria-label="Interactive glossy ceramic 3D Digital Services Cube wrapped in electric-blue and golden-yellow fluid ribbons. Drag to rotate, click any block to explore its service."
      />
      <div className="h-7 flex items-center justify-center -mt-2 relative z-20">
        {hoveredBlock ? (
          <button
            type="button"
            onClick={() => navigate(hoveredBlock.route)}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-900 text-white text-[11px] font-bold shadow-lg"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
            <span>{hoveredBlock.label}</span>
            <ArrowRight className="w-3 h-3 text-accent-yellow" />
          </button>
        ) : (
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Drag to rotate &middot; Click any block
          </span>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ArrowRight } from 'lucide-react';

/**
 * 8 large, tactile cool-stone / off-white rounded 3D blocks forming a crisp
 * 2×2×2 DigiBuddy4U cube. Higher contrast ceramic tones make every rounded edge,
 * seam shadow, and vibrant platform logo pop sharply against the pure white page.
 */
const CUBE_BLOCKS = [
  {
    id: 'meta',
    label: 'Performance Marketing & Meta Ads',
    shortLabel: 'Meta',
    route: '/services/performance-marketing',
    pos: [-0.54, 0.54, 0.54],
    tint: '#D4DCE8',
    icon: 'meta',
    accent: '#0866F5',
  },
  {
    id: 'google',
    label: 'SEO & Google Ads',
    shortLabel: 'Google',
    route: '/services/seo-online-presence',
    pos: [0.54, 0.54, 0.54],
    tint: '#DDE3EC',
    icon: 'google',
    accent: '#4285F4',
  },
  {
    id: 'instagram',
    label: 'Social Media Marketing',
    shortLabel: 'Instagram',
    route: '/services/social-media-marketing',
    pos: [-0.54, -0.54, 0.54],
    tint: '#D8CFC8',
    icon: 'instagram',
    accent: '#E1306C',
  },
  {
    id: 'facebook',
    label: 'Social & Meta Campaigns',
    shortLabel: 'facebook',
    route: '/services/social-media-marketing',
    pos: [0.54, -0.54, 0.54],
    tint: '#CFD7E3',
    icon: 'facebook',
    accent: '#1877F2',
  },
  {
    id: 'whatsapp',
    label: 'AI & WhatsApp Automation',
    shortLabel: 'WhatsApp',
    route: '/services/ai-business-automation',
    pos: [0.54, 0.54, -0.54],
    tint: '#CFDDD5',
    icon: 'whatsapp',
    accent: '#25D366',
  },
  {
    id: 'youtube',
    label: 'Video Production & Reels',
    shortLabel: 'Reels',
    route: '/services/video-production-content-creation',
    pos: [-0.54, 0.54, -0.54],
    tint: '#E0D9CC',
    icon: 'youtube',
    accent: '#EF4444',
  },
  {
    id: 'web',
    label: 'Website Design & Development',
    shortLabel: 'Websites',
    route: '/services/website-development',
    pos: [0.54, -0.54, -0.54],
    tint: '#CAD5E6',
    icon: 'web',
    accent: '#0866F5',
  },
  {
    id: 'software',
    label: 'Custom Software & Apps',
    shortLabel: 'Software',
    route: '/services/custom-software-development',
    pos: [-0.54, -0.54, -0.54],
    tint: '#C9D2DF',
    icon: 'code',
    accent: '#071A38',
  },
];

/**
 * Generates ultra-crisp 512×512 ceramic-matte + glossy logo tile textures
 * with authentic recognizable brand marks on clean off-white porcelain blocks.
 */
function createPlatformFaceTexture(block, variant = 'logo') {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Ceramic soft white base
  ctx.fillStyle = block.tint;
  ctx.fillRect(0, 0, size, size);

  // Subtle realistic stone/ceramic micro-speckle for tactile depth
  ctx.fillStyle = 'rgba(7, 26, 56, 0.055)';
  for (let i = 0; i < 620; i += 1) {
    const x = (i * 97) % size;
    const y = (i * 173 + (i % 7) * 31) % size;
    const s = 1 + (i % 3);
    ctx.fillRect(x, y, s, s);
  }

  // Richer bevel shading around edges so every face pops sharply
  const vig = ctx.createRadialGradient(size / 2, size / 2, 100, size / 2, size / 2, 365);
  vig.addColorStop(0, 'rgba(255,255,255,0.08)');
  vig.addColorStop(0.65, 'rgba(7,26,56,0.02)');
  vig.addColorStop(1, 'rgba(7,26,56,0.18)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, size, size);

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
      ctx.font = '700 104px Poppins, Inter, sans-serif';
      const totalW = letters.reduce((acc, l) => acc + ctx.measureText(l.c).width, 0);
      let curX = size / 2 - totalW / 2;
      ctx.textAlign = 'left';
      letters.forEach((l) => {
        ctx.fillStyle = l.color;
        ctx.fillText(l.c, curX, size / 2);
        curX += ctx.measureText(l.c).width;
      });
    } else if (block.icon === 'facebook') {
      ctx.fillStyle = '#1877F2';
      ctx.font = '800 84px Poppins, Inter, sans-serif';
      ctx.fillText('facebook', size / 2, size / 2);
    } else {
      ctx.fillStyle = block.accent;
      ctx.font = '800 92px Poppins, Inter, sans-serif';
      ctx.fillText(block.shortLabel, size / 2, size / 2);
    }
  } else {
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (block.icon) {
      case 'meta': {
        // Authentic Meta infinity ribbon mark
        const g = ctx.createLinearGradient(-130, 0, 130, 0);
        g.addColorStop(0, '#0064E0');
        g.addColorStop(0.5, '#0866F5');
        g.addColorStop(1, '#18D5E8');
        ctx.strokeStyle = g;
        ctx.lineWidth = 34;
        ctx.beginPath();
        ctx.moveTo(0, 14);
        ctx.bezierCurveTo(-56, -98, -148, -72, -138, 22);
        ctx.bezierCurveTo(-130, 92, -48, 88, 0, 14);
        ctx.bezierCurveTo(48, -60, 130, -92, 138, -10);
        ctx.bezierCurveTo(148, 88, 56, 98, 0, 14);
        ctx.stroke();
        break;
      }
      case 'google': {
        // Crisp 4-color Google G mark
        const r = 112;
        const lw = 44;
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
        ctx.fillRect(0, -22, r + lw / 2 - 4, 44);
        break;
      }
      case 'instagram': {
        // Iconic Instagram rounded camera mark
        const grad = ctx.createLinearGradient(-120, 120, 120, -120);
        grad.addColorStop(0, '#FEDA75');
        grad.addColorStop(0.28, '#FA7E1E');
        grad.addColorStop(0.55, '#D62976');
        grad.addColorStop(0.8, '#962FBF');
        grad.addColorStop(1, '#4F5BD5');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 28;
        ctx.beginPath();
        ctx.roundRect(-118, -118, 236, 236, 62);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(68, -68, 17, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'facebook': {
        // Iconic blue circle with bold white lowercase f
        ctx.fillStyle = '#1877F2';
        ctx.beginPath();
        ctx.arc(0, 0, 128, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 220px Poppins, Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('f', 12, 34);
        break;
      }
      case 'whatsapp': {
        // Crisp green WhatsApp bubble + phone glyph
        ctx.fillStyle = '#25D366';
        ctx.beginPath();
        ctx.arc(0, -4, 120, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-88, 66);
        ctx.lineTo(-114, 124);
        ctx.lineTo(-42, 102);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(0, -4, 62, 0.45, Math.PI * 1.15);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-40, -34, 16, 0, Math.PI * 2);
        ctx.arc(38, 32, 16, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'youtube': {
        // Bold red rounded play reel badge
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.roundRect(-132, -92, 264, 184, 48);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(-30, -48);
        ctx.lineTo(54, 0);
        ctx.lineTo(-30, 48);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'web': {
        // Electric blue crisp globe mark
        ctx.strokeStyle = '#0866F5';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(0, 0, 112, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, 52, 112, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-110, 0);
        ctx.lineTo(110, 0);
        ctx.stroke();
        break;
      }
      case 'code':
      default: {
        // Navy + Yellow < /> mark
        ctx.strokeStyle = '#071A38';
        ctx.lineWidth = 26;
        ctx.beginPath();
        ctx.moveTo(-54, -64);
        ctx.lineTo(-118, 0);
        ctx.lineTo(-54, 64);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(54, -64);
        ctx.lineTo(118, 0);
        ctx.lineTo(54, 64);
        ctx.stroke();
        ctx.strokeStyle = '#FFC629';
        ctx.beginPath();
        ctx.moveTo(22, -88);
        ctx.lineTo(-22, 88);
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

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 28, 256, 256, 232);
  grad.addColorStop(0, 'rgba(7, 26, 56, 0.28)');
  grad.addColorStop(0.45, 'rgba(8, 102, 245, 0.12)');
  grad.addColorStop(0.8, 'rgba(7, 26, 56, 0.02)');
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
          className="rounded-3xl bg-white border border-slate-200 p-5 text-left shadow-md hover:border-primary transition-all flex flex-col justify-between min-h-[112px]"
        >
          <span className="text-xs font-extrabold" style={{ color: b.accent }}>
            {b.shortLabel}
          </span>
          <span className="font-heading font-bold text-sm text-navy-900 leading-tight">{b.label}</span>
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
    renderer.toneMappingExposure = 0.88;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // Closer camera framing for BIG, commanding sculptural presence!
    const camera = new THREE.PerspectiveCamera(34, w0 / h0, 0.1, 40);
    camera.position.set(0, 0.2, 5.75);

    // Rich sculpted gallery lighting (lower fill for deep shadows & crisp logo contrast)
    scene.add(new THREE.HemisphereLight(0xf8fafc, 0x64748b, 0.56));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(5, 7, 5.5);
    scene.add(keyLight);

    const sideRim = new THREE.DirectionalLight(0x94a3b8, 0.65);
    sideRim.position.set(-5, 1.5, -4);
    scene.add(sideRim);

    const bottomFill = new THREE.DirectionalLight(0x334155, 0.45);
    bottomFill.position.set(3, -4, 2);
    scene.add(bottomFill);

    const cluster = new THREE.Group();
    scene.add(cluster);

    const disposables = [];
    const track = (x) => {
      disposables.push(x);
      return x;
    };

    const blockGeo = track(new RoundedBoxGeometry(0.98, 0.98, 0.98, 6, 0.17));
    const facePlaneGeo = track(new THREE.PlaneGeometry(0.74, 0.74));

    const blockMeshes = [];
    const blockStates = [];

    CUBE_BLOCKS.forEach((data, idx) => {
      const group = new THREE.Group();

      const ceramicMat = track(
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(data.tint),
          metalness: 0.08,
          roughness: 0.3,
          clearcoat: 0.65,
          clearcoatRoughness: 0.16,
          reflectivity: 0.78,
          envMapIntensity: 0.72,
        })
      );

      const core = new THREE.Mesh(blockGeo, ceramicMat);
      core.userData = { blockIndex: idx, block: data };
      group.add(core);
      blockMeshes.push(core);

      const logoTex = track(createPlatformFaceTexture(data, 'logo'));
      const wordTex = track(createPlatformFaceTexture(data, 'wordmark'));

      const logoMat = track(new THREE.MeshStandardMaterial({ map: logoTex, roughness: 0.38, metalness: 0.02 }));
      const wordMat = track(new THREE.MeshStandardMaterial({ map: wordTex, roughness: 0.38, metalness: 0.02 }));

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

      // Alternate crisp logo icon & wordmark across front/side/top just like the tactile reference!
      const frontIsWord = data.id === 'facebook';
      const sideIsWord = data.id === 'google';
      addFace([0, 0, sz * 0.493], sz > 0 ? [0, 0, 0] : [0, Math.PI, 0], frontIsWord ? wordMat : logoMat);
      addFace([sx * 0.493, 0, 0], [0, sx > 0 ? Math.PI / 2 : -Math.PI / 2, 0], sideIsWord ? wordMat : logoMat);
      addFace([0, sy * 0.493, 0], [sy > 0 ? -Math.PI / 2 : Math.PI / 2, 0, 0], data.id === 'meta' ? wordMat : logoMat);

      const st = {
        basePos: new THREE.Vector3(...data.pos),
        hoverScale: 1,
        hoverOffset: 0,
        assemblyOffset: prefersReducedMotion ? 0 : 1,
        tilt: new THREE.Vector3(
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.5
        ),
        group,
        data,
      };
      group.position.copy(st.basePos);
      cluster.add(group);
      blockStates.push(st);
    });

    // Subtle dark studio interior core shadows inside the seams (no paint drips!)
    const shadowTex = track(createContactShadowTexture());
    const shadowPlane = new THREE.Mesh(
      track(new THREE.PlaneGeometry(4.6, 4.6)),
      track(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.95,
        })
      )
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.85, 0);
    scene.add(shadowPlane);

    if (!prefersReducedMotion) {
      blockStates.forEach((st, i) => {
        gsap.to(st, {
          assemblyOffset: 0,
          duration: 1.15,
          delay: 0.03 + i * 0.05,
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
      }
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointerleave', onLeave);

    let baseScale = 1.15;
    const fitSize = () => {
      const { width, height } = getSize();
      camera.aspect = width / height;
      baseScale = width < 380 ? 0.78 : width < 520 ? 0.92 : width < 900 ? 1.04 : 1.18;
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

      // Iconic isometric 3/4 starting angle just like the reference image!
      const autoY = prefersReducedMotion ? -0.62 : -0.62 + Math.sin(elapsed * 0.34) * 0.28 + elapsed * 0.08;
      const autoX = prefersReducedMotion ? 0.44 : 0.44 + Math.sin(elapsed * 0.28) * 0.08;

      cluster.rotation.y = autoY + drag.ry + mouseCurrent.x * 0.34;
      cluster.rotation.x = Math.max(-1.1, Math.min(1.1, autoX + drag.rx - mouseCurrent.y * 0.2));

      const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.95) * 0.08;
      cluster.position.y = floatY - 0.08;
      cluster.scale.setScalar(baseScale);

      if (!drag.active && pointerNDC.x > -2) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(blockMeshes, false);
        const nextIdx = hits.length > 0 ? hits[0].object.userData.blockIndex : -1;
        if (nextIdx !== hoveredIndex) {
          hoveredIndex = nextIdx;
          setHoveredBlock(nextIdx >= 0 ? CUBE_BLOCKS[nextIdx] : null);
          renderer.domElement.style.cursor = nextIdx >= 0 ? 'pointer' : 'grab';
        }
      }

      blockStates.forEach((st, idx) => {
        const isHovered = idx === hoveredIndex;
        st.hoverScale += ((isHovered ? 1.09 : 1) - st.hoverScale) * 0.14;
        st.hoverOffset += ((isHovered ? 0.16 : 0) - st.hoverOffset) * 0.14;

        const spread = 1 + st.assemblyOffset * 1.35 + explode * 1.15 + st.hoverOffset;
        st.group.position.copy(st.basePos).multiplyScalar(spread);
        st.group.scale.setScalar(st.hoverScale);
        st.group.rotation.set(
          st.tilt.x * (st.assemblyOffset + explode * 0.55),
          st.tilt.y * (st.assemblyOffset + explode * 0.55),
          st.tilt.z * (st.assemblyOffset + explode * 0.4)
        );
      });

      const sScale = (1 - floatY * 0.35 + explode * 0.25) * baseScale;
      shadowPlane.scale.set(sScale, sScale, 1);
      shadowPlane.material.opacity = Math.max(0.18, 0.85 - explode * 0.5);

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

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-[390px] sm:h-[470px] lg:h-[540px] xl:h-[600px] cursor-grab active:cursor-grabbing select-none"
        role="img"
        aria-label="Interactive 3D modular Digital Services Cube. Drag to rotate, click any block to explore its service."
      />
      <div className="h-9 flex items-center justify-center -mt-3 relative z-20">
        {hoveredBlock ? (
          <button
            type="button"
            onClick={() => navigate(hoveredBlock.route)}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900 text-white text-xs font-bold shadow-lg"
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

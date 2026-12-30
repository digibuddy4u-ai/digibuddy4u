import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X, Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  getActiveFestival,
  FESTIVAL_INTRO_DELAY_MS,
} from '../../utils/festivalConfig';
import {
  unlockFestivalAudio,
  setFestivalMuted,
  isFestivalAudioRunning,
  speakSanta,
  playSleighBellJingle,
  playMagicSparkle,
  playGiftOpenFanfare,
  playFireworkBoom,
  stopAllFestivalAudio,
} from '../../utils/festivalAudio';

/**
 * Automated Festival Animation Overlay with Santa Voice & SFX
 * - Replays on every load / refresh for active festivals (plus ?festival= preview param).
 * - New Year / 31st & Christmas Sequence (~12.8s):
 *   1. (0.0s – 3.5s) Large 3D Royal Horse Carriage glides in SLOWLY with Santa seated
 *      DEEP INSIDE the tufted velvet cab (3-layer sandwich behind the ornate golden door!)
 *      accompanied by shimmering sleigh bells & Santa's "Ho! Ho! Ho!"
 *   2. (3.5s – 4.6s) Carriage halts; Santa smoothly steps/hops down beside the carriage door
 *   3. (4.9s – 6.0s) Santa pulls out the ornate crimson-and-gold Gift Box to center stage
 *      (arcs from Santa's side, bounces & shakes with glowing anticipation!)
 *   4. (6.0s – 11.4s) Gift Box BURSTS OPEN with golden light rays, confetti fountain,
 *      HUGE "Happy New Year 2027!" rising out of the box, multi-color Canvas fireworks,
 *      synced firework boom SFX, and Santa's jolly "Ho! Ho! Ho! Happy New Year 2027!"
 *   5. (11.4s – 12.8s) Smooth fade-out & clean DOM unmount.
 */

const NEWYEAR_ASSETS = [
  '/images/festivals/royal-carriage.webp',
  '/images/festivals/carriage-door-fg.webp',
  '/images/festivals/santa-claus.webp',
  '/images/festivals/gift-box-closed.webp',
  '/images/festivals/gift-box-open.webp',
];

function KiteSvg({ color1, color2, tailColor, size = 70 }) {
  return (
    <svg
      width={size}
      height={size * 2.1}
      viewBox="0 0 80 168"
      className="overflow-visible drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)]"
      aria-hidden="true"
    >
      <path
        d="M40 72 Q28 118 48 168"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="1.2"
        fill="none"
        strokeDasharray="3 3"
      />
      <polygon points="40,6 74,40 40,74 6,40" fill={color1} />
      <polygon points="40,6 74,40 40,40" fill={color2} opacity="0.9" />
      <polygon points="40,40 6,40 40,74" fill={color2} opacity="0.7" />
      <polygon points="40,22 58,40 40,58 22,40" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.85" />
      <line x1="40" y1="6" x2="40" y2="74" stroke="#78350F" strokeWidth="2" opacity="0.75" />
      <path d="M6 40 Q40 24 74 40" stroke="#78350F" strokeWidth="1.8" fill="none" opacity="0.75" />
      <polygon points="40,74 28,96 52,96" fill={tailColor} />
      <g className="fest-kite-tail">
        <polygon points="40,96 31,106 49,106" fill={color2} opacity="0.9" />
        <polygon points="40,108 33,116 47,116" fill={color1} opacity="0.9" />
      </g>
    </svg>
  );
}

function DiyaSvg({ delay = '0s' }) {
  return (
    <svg viewBox="0 0 80 60" className="w-12 sm:w-16 h-auto overflow-visible" aria-hidden="true">
      <circle
        cx="40"
        cy="20"
        r="18"
        fill="#FBBF24"
        opacity="0.22"
        style={{ animation: `pulse 1.8s ${delay} infinite ease-in-out` }}
      />
      <path
        d="M40 4 C46 14, 48 22, 40 26 C32 22, 34 14, 40 4 Z"
        fill="#FDE047"
        style={{
          transformOrigin: '40px 26px',
          animation: `festFlame 1.2s ${delay} infinite alternate ease-in-out`,
        }}
      />
      <path d="M40 12 C43 17, 43 22, 40 24 C37 22, 37 17, 40 12 Z" fill="#FFFFFF" opacity="0.9" />
      <path d="M12 30 Q40 42 68 30 Q62 52 40 54 Q18 52 12 30 Z" fill="#B45309" stroke="#F59E0B" strokeWidth="2" />
      <ellipse cx="40" cy="30" rx="28" ry="6" fill="#78350F" />
    </svg>
  );
}

export default function FestivalOverlay() {
  const location = useLocation();
  const [festival, setFestival] = useState(null);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'playing' | 'fading' | 'done'
  const [winterStage, setWinterStage] = useState('riding'); // 'riding' | 'stepping' | 'santa_ready' | 'gift_drop' | 'gift_open'
  const [showGreeting, setShowGreeting] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [muted, setMuted] = useState(false);

  const canvasRef = useRef(null);
  const timersRef = useRef([]);
  const bellIntervalRef = useRef(null);
  const festivalRef = useRef(null);

  festivalRef.current = festival;

  const addTimer = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const handleToggleSound = async (e) => {
    e?.stopPropagation();
    if (!audioOn) {
      const ok = await unlockFestivalAudio();
      setFestivalMuted(false);
      setMuted(false);
      setAudioOn(ok);
      if (ok && festivalRef.current && (festivalRef.current.id === 'newyear' || festivalRef.current.id === 'christmas')) {
        speakSanta(`Ho! Ho! Ho! ${festivalRef.current.title}`);
        playMagicSparkle();
      }
      return;
    }

    const nextMuted = !muted;
    setMuted(nextMuted);
    setFestivalMuted(nextMuted);
    if (!nextMuted && festivalRef.current && (festivalRef.current.id === 'newyear' || festivalRef.current.id === 'christmas')) {
      speakSanta(`Ho! Ho! Ho! ${festivalRef.current.title}`);
    }
  };

  const handleUnlockOnOverlayClick = async () => {
    if (!audioOn && !muted) {
      const ok = await unlockFestivalAudio();
      if (ok) {
        setAudioOn(true);
        if (festivalRef.current && (festivalRef.current.id === 'newyear' || festivalRef.current.id === 'christmas')) {
          speakSanta(`Ho! Ho! Ho! ${festivalRef.current.title}`);
        }
      }
    }
  };

  const dismiss = (e) => {
    e?.stopPropagation();
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (bellIntervalRef.current) {
      clearInterval(bellIntervalRef.current);
      bellIntervalRef.current = null;
    }
    stopAllFestivalAudio();
    setPhase('fading');
    const id = setTimeout(() => {
      setPhase('done');
    }, 850);
    timersRef.current.push(id);
  };

  // Detect active festival on EVERY load/refresh
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const { festival: detected, isPreview: previewFlag } = getActiveFestival();
    if (!detected) return;

    // Only play on the homepage ("/") — never interrupt inner pages like /packages, /services, /about, etc.
    // (Preview URL ?festival=... still works from any page for testing.)
    if (!previewFlag && location.pathname !== '/') {
      return;
    }

    // Preload 3D WebP assets immediately during IntroSplash so zero flicker
    if (detected.id === 'newyear' || detected.id === 'christmas') {
      NEWYEAR_ASSETS.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }

    setFestival(detected);
    setIsPreview(previewFlag);

    // Attempt early audio unlock on load
    unlockFestivalAudio().then((ok) => {
      setAudioOn(ok);
    });

    addTimer(() => {
      setPhase('playing');
      setWinterStage('riding');
      setShowGreeting(false);

      if (detected.id === 'newyear' || detected.id === 'christmas') {
        // Sleigh bells while carriage rides in slowly (0.0s -> 3.5s)
        bellIntervalRef.current = setInterval(() => {
          if (isFestivalAudioRunning()) playSleighBellJingle();
        }, 420);

        // Santa calls out "Ho! Ho! Ho!" as carriage approaches center
        addTimer(() => {
          speakSanta('Ho! Ho! Ho!');
        }, 1700);

        // Stop bells & Santa hops/steps cleanly out of the velvet cab seat onto ground
        addTimer(() => {
          if (bellIntervalRef.current) {
            clearInterval(bellIntervalRef.current);
            bellIntervalRef.current = null;
          }
          setWinterStage('stepping');
          playMagicSparkle();
        }, 3500);

        addTimer(() => setWinterStage('santa_ready'), 4550);

        // Santa pulls out the ornate crimson-and-gold Gift Box from beside him to center stage!
        addTimer(() => {
          setWinterStage('gift_drop');
          playMagicSparkle();
        }, 4900);

        // Gift Box BURSTS OPEN -> Golden light rays + HUGE "Happy New Year 2027!" + Fireworks + Santa Laugh!
        addTimer(() => {
          setWinterStage('gift_open');
          setShowGreeting(true);
          playGiftOpenFanfare();
          speakSanta(`Ho! Ho! Ho! ${detected.title}`);
        }, 6050);
      } else {
        addTimer(() => setShowGreeting(true), 450);
      }

      addTimer(() => setPhase('fading'), detected.fadeStartMs);
      addTimer(() => {
        stopAllFestivalAudio();
        setPhase('done');
      }, detected.durationMs);
    }, FESTIVAL_INTRO_DELAY_MS);

    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      if (bellIntervalRef.current) clearInterval(bellIntervalRef.current);
      stopAllFestivalAudio();
    };
  }, []);

  // HTML5 Canvas Particle Engine (Fireworks, Gift Confetti, Holi Gulal, Tricolor/Navratri)
  useEffect(() => {
    if (phase !== 'playing' && phase !== 'fading') return;
    if (!festival) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = [];
    const rockets = [];
    const splashClouds = [];

    const fireworkColors =
      festival.id === 'diwali'
        ? ['#FDE047', '#FBBF24', '#FB923C', '#FFFFFF', '#F59E0B', '#FCA5A5']
        : ['#FDE047', '#22D3EE', '#F43F5E', '#A855F7', '#34D399', '#FB923C', '#FFFFFF'];

    const holiColors = ['#EC4899', '#FACC15', '#06B6D4', '#F97316', '#A855F7', '#22C55E', '#EF4444'];
    const tricolorColors = ['#FF9933', '#FFFFFF', '#138808', '#FDE047'];
    const navratriColors = ['#F59E0B', '#F97316', '#EC4899', '#FDE047', '#EF4444'];

    const spawnFireworkBurst = (x, y, scale = 1, withSound = false) => {
      if (withSound) playFireworkBoom(Math.min(scale, 1.1));
      const baseColor = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
      const secondary = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
      const count = Math.round((width < 640 ? 44 : 74) * scale);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = (Math.random() * 5.2 + 2.0) * scale;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.013 + 0.009,
          size: (Math.random() * 3.0 + 1.5) * Math.min(scale, 1.3),
          color: i % 3 === 0 ? secondary : baseColor,
          gravity: 0.048,
          type: 'spark',
        });
      }
    };

    const spawnGiftFountain = () => {
      const cx = width * 0.5;
      const cy = height * (width < 640 ? 0.62 : 0.6);
      const colors = ['#FDE047', '#FBBF24', '#FFFFFF', '#EF4444', '#22D3EE', '#F472B6', '#34D399'];
      for (let i = 0; i < (width < 640 ? 80 : 140); i++) {
        const spread = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
        const speed = Math.random() * 11 + 5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(spread) * speed,
          vy: Math.sin(spread) * speed - 1.5,
          alpha: 1,
          decay: 0.0055,
          w: Math.random() * 11 + 6,
          h: Math.random() * 6 + 4,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.24,
          color: colors[Math.floor(Math.random() * colors.length)],
          gravity: 0.14,
          type: 'confetti',
        });
      }
      spawnFireworkBurst(cx, cy - height * 0.14, 1.35, true);
    };

    const launchRocket = () => {
      rockets.push({
        x: width * (0.12 + Math.random() * 0.76),
        y: height + 10,
        targetY: height * (0.1 + Math.random() * 0.34),
        vy: -(9 + Math.random() * 4),
        color: fireworkColors[Math.floor(Math.random() * fireworkColors.length)],
      });
    };

    const spawnHoliSplash = (cx, cy) => {
      const color = holiColors[Math.floor(Math.random() * holiColors.length)];
      splashClouds.push({
        x: cx,
        y: cy,
        radius: 16,
        maxRadius: width < 640 ? 115 + Math.random() * 70 : 185 + Math.random() * 110,
        alpha: 0.58,
        color,
      });
      const drops = width < 640 ? 28 : 48;
      for (let i = 0; i < drops; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7.5 + 2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: Math.random() * 0.012 + 0.008,
          size: Math.random() * 8 + 3,
          color: i % 4 === 0 ? holiColors[Math.floor(Math.random() * holiColors.length)] : color,
          gravity: 0.08,
          type: 'drop',
        });
      }
    };

    const spawnConfettiBatch = (colors, count) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: -20 - Math.random() * 120,
          vx: (Math.random() - 0.5) * 2.4,
          vy: Math.random() * 2.6 + 1.8,
          alpha: 1,
          decay: 0.0022,
          w: Math.random() * 10 + 6,
          h: Math.random() * 6 + 4,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.14,
          color: colors[Math.floor(Math.random() * colors.length)],
          gravity: 0,
          type: 'confetti',
        });
      }
    };

    // Subtle falling snow/gold sparkles
    const ambientSnow = [];
    if (festival.id === 'newyear' || festival.id === 'christmas') {
      const snowCount = width < 640 ? 28 : 55;
      for (let i = 0; i < snowCount; i++) {
        ambientSnow.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 2.4 + 1,
          vy: Math.random() * 1.1 + 0.5,
          vx: (Math.random() - 0.5) * 0.5,
          gold: i % 3 === 0,
        });
      }
    }

    let fireworkInterval;
    let holiInterval;

    if (festival.id === 'newyear' || festival.id === 'christmas') {
      const t1 = setTimeout(() => {
        spawnFireworkBurst(width * 0.22, height * 0.24, 0.9, true);
        spawnFireworkBurst(width * 0.78, height * 0.22, 0.9, false);
      }, 3750);
      const t2 = setTimeout(() => {
        spawnGiftFountain();
        spawnFireworkBurst(width * 0.18, height * 0.2, 1.15, true);
        spawnFireworkBurst(width * 0.82, height * 0.2, 1.15, false);
        launchRocket();
        fireworkInterval = setInterval(() => {
          launchRocket();
          if (Math.random() > 0.35) {
            spawnFireworkBurst(
              width * (0.14 + Math.random() * 0.72),
              height * (0.12 + Math.random() * 0.35),
              0.9 + Math.random() * 0.35,
              true
            );
          }
        }, 580);
      }, 6050);
      timersRef.current.push(t1, t2);
    } else if (festival.id === 'diwali') {
      spawnFireworkBurst(width * 0.3, height * 0.25, 1, true);
      spawnFireworkBurst(width * 0.7, height * 0.22, 1, false);
      fireworkInterval = setInterval(() => {
        launchRocket();
        spawnFireworkBurst(width * (0.16 + Math.random() * 0.68), height * (0.12 + Math.random() * 0.32), 1, true);
      }, 680);
    } else if (festival.id === 'holi') {
      spawnHoliSplash(width * 0.22, height * 0.35);
      spawnHoliSplash(width * 0.78, height * 0.4);
      holiInterval = setInterval(() => {
        spawnHoliSplash(width * (0.12 + Math.random() * 0.76), height * (0.15 + Math.random() * 0.68));
      }, 520);
    } else if (festival.id === 'navratri') {
      spawnConfettiBatch(navratriColors, width < 640 ? 48 : 85);
    } else if (festival.id === 'independence' || festival.id === 'republic') {
      spawnConfettiBatch(tricolorColors, width < 640 ? 60 : 110);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of ambientSnow) {
        s.y += s.vy;
        s.x += s.vx;
        if (s.y > height + 10) {
          s.y = -10;
          s.x = Math.random() * width;
        }
        ctx.save();
        ctx.fillStyle = s.gold ? '#FDE047' : '#FFFFFF';
        ctx.globalAlpha = s.gold ? 0.65 : 0.45;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = splashClouds.length - 1; i >= 0; i--) {
        const c = splashClouds[i];
        c.radius += (c.maxRadius - c.radius) * 0.08;
        c.alpha -= 0.0065;
        if (c.alpha <= 0) {
          splashClouds.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, c.radius);
        grad.addColorStop(0, c.color);
        grad.addColorStop(0.55, c.color);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.save();
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        ctx.save();
        ctx.fillStyle = '#FEF08A';
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        particles.push({
          x: r.x,
          y: r.y + 4,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 1.2,
          alpha: 0.72,
          decay: 0.04,
          size: 1.7,
          color: '#FEF08A',
          gravity: 0.02,
          type: 'spark',
        });

        if (r.y <= r.targetY) {
          spawnFireworkBurst(r.x, r.y, 1.05, true);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y > height + 50) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);

        if (p.type === 'spark') {
          p.vy += p.gravity;
          p.vx *= 0.985;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'drop') {
          p.vy += p.gravity;
          p.vx *= 0.975;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'confetti') {
          p.angle += p.spin;
          p.vy += p.gravity || 0;
          p.vx *= 0.992;
          p.x += Math.sin(p.angle) * 0.8;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      if (fireworkInterval) clearInterval(fireworkInterval);
      if (holiInterval) clearInterval(holiInterval);
      window.removeEventListener('resize', handleResize);
    };
  }, [phase, festival]);

  if (!festival || phase === 'idle' || phase === 'done') return null;

  const isWinterScene = festival.id === 'newyear' || festival.id === 'christmas';
  const isKiteScene = festival.id === 'uttarayan';
  const isDiwaliScene = festival.id === 'diwali';
  const isNavratriScene = festival.id === 'navratri';

  const backdropStyle =
    festival.theme === 'night'
      ? 'radial-gradient(ellipse at 50% 35%, #0F234A 0%, #07142C 60%, #020817 100%)'
      : festival.theme === 'diwali'
      ? 'radial-gradient(ellipse at 50% 38%, #3B1206 0%, #16091E 65%, #06030D 100%)'
      : festival.theme === 'sky'
      ? 'linear-gradient(180deg, #0284C7 0%, #38BDF8 55%, #BAE6FD 82%, #FEF3C7 100%)'
      : festival.theme === 'holi'
      ? 'radial-gradient(circle at center, #FFFFFF 0%, #F1F5F9 100%)'
      : festival.theme === 'navratri'
      ? 'radial-gradient(ellipse at center, #4C1D95 0%, #1E1B4B 65%, #09061A 100%)'
      : 'radial-gradient(ellipse at center, #0F234A 0%, #07142C 100%)';

  return (
    <div
      role="presentation"
      aria-label={festival.title}
      onClick={handleUnlockOnOverlayClick}
      className={`fixed inset-0 z-[99990] overflow-hidden select-none transition-opacity duration-700 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: backdropStyle,
      }}
    >
      {/* Interactive Canvas Layer for Fireworks, Gift Confetti, Splashes */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-20" />

      {/* Background DigiBuddy4U Brand Watermark (50% Opacity) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[36%] sm:top-[38%] -translate-y-1/2 flex items-center justify-center pointer-events-none select-none z-[5] px-4 overflow-hidden"
      >
        <div
          className={`flex items-baseline gap-1 sm:gap-2 md:gap-3 text-5xl xs:text-6xl sm:text-8xl md:text-9xl lg:text-[9rem] xl:text-[10.5rem] font-heading font-black tracking-tight leading-none whitespace-nowrap opacity-50 ${
            festival.theme === 'holi' ? 'drop-shadow-[0_4px_20px_rgba(7,26,56,0.18)]' : 'drop-shadow-[0_8px_36px_rgba(24,213,232,0.22)]'
          }`}
        >
          <span className={festival.theme === 'holi' ? 'text-navy-950' : 'text-white'}>Digi</span>
          <span style={{ color: '#FFC629' }}>Buddy</span>
          <span style={{ color: '#18D5E8' }}>4U</span>
        </div>
      </div>

      {/* Top-Right Controls: Santa Voice Toggle + Skip */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2">
        {(isWinterScene || isDiwaliScene) && (
          <button
            type="button"
            onClick={handleToggleSound}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border backdrop-blur-md shadow-lg transition-all cursor-pointer ${
              audioOn && !muted
                ? 'bg-emerald-600/85 hover:bg-emerald-600 text-white border-emerald-300/40'
                : 'bg-amber-400 hover:bg-amber-300 text-navy-950 border-amber-200 animate-pulse'
            }`}
            aria-label={audioOn && !muted ? 'Mute Santa voice' : 'Play Santa voice'}
          >
            {audioOn && !muted ? (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Tap for Santa Voice</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={dismiss}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy-950/80 hover:bg-navy-950 text-white text-xs font-bold border border-white/25 backdrop-blur-md shadow-lg transition-all cursor-pointer"
          aria-label="Skip festival animation"
        >
          <span>{isPreview ? 'Close Preview' : 'Skip'}</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* HUGE Center Greeting — Erupts straight out of the Open Gift Box! */}
      <div
        className={`absolute inset-x-0 flex flex-col items-center justify-center text-center px-4 z-40 pointer-events-none ${
          isWinterScene
            ? 'top-[9%] sm:top-[10%] md:top-[11%]'
            : 'top-1/2 -translate-y-1/2'
        } ${
          isWinterScene
            ? showGreeting
              ? 'fest-greeting-from-gift'
              : 'opacity-0 pointer-events-none'
            : showGreeting
            ? 'opacity-100 scale-100 translate-y-0 transition-all duration-700'
            : 'opacity-0 scale-90 translate-y-6 transition-all duration-700'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-navy-950/75 border border-amber-300/40 text-amber-300 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3 backdrop-blur-md shadow-[0_0_24px_rgba(251,191,36,0.3)]">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>{festival.badge}</span>
        </div>

        <h2
          className={`${
            isWinterScene
              ? 'text-5xl xs:text-6xl sm:text-7xl md:text-8xl lg:text-[6.2rem] xl:text-[6.8rem]'
              : 'text-4xl xs:text-5xl sm:text-6xl md:text-7xl'
          } font-heading font-black tracking-tight leading-[1.03] text-transparent bg-clip-text bg-gradient-to-r ${festival.accentGradient} drop-shadow-[0_10px_40px_rgba(251,191,36,0.55)]`}
        >
          {festival.title}
        </h2>

        <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base lg:text-lg font-medium text-white bg-navy-950/65 px-5 py-2 rounded-full backdrop-blur-md border border-white/20 max-w-2xl shadow-2xl">
          {festival.subtitle}
        </p>
      </div>

      {/* ====================================================== */}
      {/* SCENE 1: NEW YEAR / 31st & CHRISTMAS (3-Layer Seated Santa!) */}
      {/* ====================================================== */}
      {isWinterScene && (
        <>
          {/* Twinkling Night Stars */}
          <div className="absolute inset-0 pointer-events-none z-0">
            {[
              ['7%', '12%', '0s'], ['18%', '24%', '0.4s'], ['31%', '8%', '0.9s'],
              ['48%', '18%', '0.2s'], ['64%', '10%', '0.7s'], ['78%', '24%', '0.1s'],
              ['90%', '14%', '1s'], ['12%', '38%', '0.6s'], ['86%', '40%', '0.3s'],
              ['42%', '30%', '0.8s'], ['58%', '28%', '0.5s'],
            ].map(([left, top, delay], idx) => (
              <span
                key={idx}
                className="absolute w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-100 shadow-[0_0_12px_#FEF08A]"
                style={{ left, top, animation: `pulse 1.9s ${delay} infinite` }}
              />
            ))}
          </div>

          {/* Warm Glowing Horizon Line */}
          <div className="absolute bottom-[6%] sm:bottom-[8%] inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-amber-300/85 to-transparent shadow-[0_0_24px_rgba(251,191,36,0.9)] z-10 pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-[8%] bg-gradient-to-t from-navy-950/90 to-transparent z-0 pointer-events-none" />

          {/* LARGE 3D Royal Horse Carriage gliding in SLOWLY */}
          <div
            className={`absolute bottom-[6.2%] sm:bottom-[8.2%] left-1/2 z-10 pointer-events-none ${
              winterStage === 'gift_open' || winterStage === 'gift_drop'
                ? 'fest-carriage-settle-back'
                : 'fest-carriage-slow-ride'
            }`}
          >
            <div className={`relative ${winterStage === 'riding' ? 'fest-carriage-trot' : ''}`}>
              {/* Ground contact warm glow */}
              <div className="absolute -bottom-2 left-[6%] right-[6%] h-6 rounded-full bg-amber-400/20 blur-xl pointer-events-none" />

              {/* LAYER 1 (BACK): Full 3D Carriage + Tufted Velvet Seat Backrest + Stallion */}
              <img
                src="/images/festivals/royal-carriage.webp"
                alt="Royal festive horse carriage"
                draggable="false"
                className="relative z-10 w-[90vw] max-w-[440px] sm:max-w-[680px] md:max-w-[800px] lg:max-w-[900px] xl:max-w-[960px] h-auto drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
              />

              {/* LAYER 2 (MIDDLE): Santa Seated DEEPLY ON the tufted red velvet seat! */}
              {winterStage === 'riding' && (
                <img
                  src="/images/festivals/santa-claus.webp"
                  alt="Santa Claus riding inside royal carriage"
                  draggable="false"
                  className="absolute z-20 pointer-events-none fest-santa-cab-bob"
                  style={{
                    left: '15.45%',
                    top: '-0.8%',
                    width: '14.36%',
                    height: 'auto',
                  }}
                />
              )}

              {/* LAYER 3 (FRONT): Exact Foreground Carriage Door & Gold Rim covering Santa's lap/legs */}
              {winterStage === 'riding' && (
                <img
                  src="/images/festivals/carriage-door-fg.webp"
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                  className="absolute inset-0 w-full h-full z-30 pointer-events-none"
                />
              )}
            </div>
          </div>

          {/* Santa stepping OUT of the cab seat & standing proudly beside the carriage */}
          {winterStage !== 'riding' && (
            <div
              className={`absolute bottom-[6.2%] sm:bottom-[8.2%] left-1/2 z-30 pointer-events-none ${
                winterStage === 'stepping'
                  ? 'fest-santa-step-down'
                  : 'fest-santa-stand-wave'
              }`}
            >
              <img
                src="/images/festivals/santa-claus.webp"
                alt="Santa Claus waving"
                draggable="false"
                className="w-[105px] xs:w-[125px] sm:w-[165px] md:w-[195px] lg:w-[215px] h-auto drop-shadow-[0_14px_30px_rgba(0,0,0,0.6)]"
              />
            </div>
          )}

          {/* Santa pulls out the GIANT Gift Box -> shakes -> BURSTS OPEN with golden rays! */}
          {(winterStage === 'gift_drop' || winterStage === 'gift_open') && (
            <div className="absolute bottom-[5.8%] sm:bottom-[7.5%] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
              {winterStage === 'gift_open' && (
                <>
                  <div className="absolute -top-24 sm:-top-40 w-[260px] sm:w-[440px] h-[280px] sm:h-[440px] rounded-full bg-gradient-to-t from-amber-400/55 via-yellow-200/30 to-transparent blur-2xl animate-pulse pointer-events-none" />
                  <div className="absolute -top-32 sm:-top-52 w-[220px] sm:w-[380px] h-[300px] sm:h-[460px] bg-gradient-to-t from-amber-300/45 via-yellow-100/15 to-transparent [clip-path:polygon(30%_100%,70%_100%,100%_0%,0%_0%)] blur-md pointer-events-none fest-light-beam" />
                </>
              )}

              {winterStage === 'gift_drop' ? (
                <img
                  src="/images/festivals/gift-box-closed.webp"
                  alt="Royal New Year gift box"
                  draggable="false"
                  className="relative z-10 w-[150px] xs:w-[180px] sm:w-[225px] md:w-[265px] h-auto drop-shadow-[0_20px_40px_rgba(251,191,36,0.45)] fest-gift-pull-out"
                />
              ) : (
                <img
                  src="/images/festivals/gift-box-open.webp"
                  alt="Open New Year gift box glowing with golden light"
                  draggable="false"
                  className="relative z-10 w-[170px] xs:w-[205px] sm:w-[255px] md:w-[295px] h-auto drop-shadow-[0_0_50px_rgba(253,224,71,0.75)] fest-gift-open-pop"
                />
              )}
            </div>
          )}
        </>
      )}

      {/* ====================================================== */}
      {/* SCENE 2: UTTARAYAN / KITE FESTIVAL                     */}
      {/* ====================================================== */}
      {isKiteScene && (
        <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
          {[
            { left: '8%', bottom: '8%', c1: '#EF4444', c2: '#FDE047', tail: '#2563EB', size: 78, cls: 'fest-kite-1' },
            { left: '22%', bottom: '-4%', c1: '#06B6D4', c2: '#FFFFFF', tail: '#EC4899', size: 68, cls: 'fest-kite-2' },
            { left: '72%', bottom: '4%', c1: '#F59E0B', c2: '#9333EA', tail: '#EF4444', size: 84, cls: 'fest-kite-3' },
            { left: '82%', bottom: '-6%', c1: '#10B981', c2: '#FDE047', tail: '#F97316', size: 70, cls: 'fest-kite-4' },
            { left: '42%', bottom: '-12%', c1: '#EC4899', c2: '#38BDF8', tail: '#FACC15', size: 66, cls: 'fest-kite-5' },
            { left: '58%', bottom: '0%', c1: '#2563EB', c2: '#FB923C', tail: '#22C55E', size: 74, cls: 'fest-kite-6' },
          ].map((k, idx) => (
            <div key={idx} className={`absolute ${k.cls}`} style={{ left: k.left, bottom: k.bottom }}>
              <KiteSvg color1={k.c1} color2={k.c2} tailColor={k.tail} size={k.size} />
            </div>
          ))}
        </div>
      )}

      {/* ====================================================== */}
      {/* SCENE 3: DIWALI (Lanterns + Diyas + Canvas Fireworks)  */}
      {/* ====================================================== */}
      {isDiwaliScene && (
        <>
          <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
            {[
              ['10%', '0s'], ['24%', '1.2s'], ['42%', '0.6s'],
              ['66%', '1.5s'], ['80%', '0.3s'], ['90%', '2s'],
            ].map(([left, delay], idx) => (
              <div
                key={idx}
                className="absolute -bottom-16 w-7 h-9 sm:w-9 sm:h-12 rounded-t-xl rounded-b-md bg-gradient-to-b from-amber-200 via-orange-400 to-amber-600 shadow-[0_0_24px_rgba(251,191,36,0.85)] opacity-90"
                style={{ left, animation: `festLanternRise 7.5s ${delay} infinite ease-in` }}
              />
            ))}
          </div>
          <div className="absolute bottom-4 sm:bottom-6 inset-x-0 flex items-end justify-around px-4 sm:px-16 pointer-events-none z-30">
            {['0s', '0.3s', '0.6s', '0.2s', '0.5s'].map((delay, idx) => (
              <DiyaSvg key={idx} delay={delay} />
            ))}
          </div>
        </>
      )}

      {/* ====================================================== */}
      {/* SCENE 4: NAVRATRI (Animated Crossing Dandiya Sticks)   */}
      {/* ====================================================== */}
      {isNavratriScene && (
        <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none z-30">
          <div className="relative w-32 h-24">
            <div className="absolute left-4 bottom-2 w-24 h-3 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-red-500 shadow-lg fest-dandiya-l" />
            <div className="absolute right-4 bottom-2 w-24 h-3 rounded-full bg-gradient-to-r from-cyan-400 via-yellow-400 to-orange-500 shadow-lg fest-dandiya-r" />
          </div>
        </div>
      )}

      {/* Scoped Keyframe Animations */}
      <style>{`
        /* 1. Slow, majestic Royal Carriage entrance (3.5s) */
        @keyframes festCarriageSlowRide {
          0% {
            transform: translateX(-140vw);
            opacity: 0.92;
          }
          10% { opacity: 1; }
          100% {
            transform: translateX(-50%);
            opacity: 1;
          }
        }
        .fest-carriage-slow-ride {
          animation: festCarriageSlowRide 3.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .fest-carriage-settle-back {
          transform: translateX(-50%) scale(0.95);
          opacity: 0.65;
          filter: brightness(0.88);
          transition: transform 0.9s ease, opacity 0.9s ease, filter 0.9s ease;
        }

        /* Subtle trotting bounce while moving */
        @keyframes festCarriageTrot {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-6px) rotate(-0.4deg); }
          50% { transform: translateY(0px) rotate(0deg); }
          75% { transform: translateY(-5px) rotate(0.4deg); }
        }
        .fest-carriage-trot {
          animation: festCarriageTrot 0.55s ease-in-out infinite;
        }

        @keyframes festSantaCabBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2.5px); }
        }
        .fest-santa-cab-bob {
          animation: festSantaCabBob 0.55s ease-in-out infinite;
        }

        /* 2. Santa hops cleanly OUT of the carriage cab onto the golden ground beside the door */
        @keyframes festSantaStepDown {
          0% {
            transform: translate(-310px, -145px) scale(0.72);
            opacity: 0.98;
          }
          42% {
            transform: translate(-340px, -170px) scale(0.92);
            opacity: 1;
          }
          82% {
            transform: translate(-370px, 6px) scale(1.04, 0.94);
            opacity: 1;
          }
          100% {
            transform: translate(-370px, 0) scale(1, 1);
            opacity: 1;
          }
        }
        .fest-santa-step-down {
          animation: festSantaStepDown 1.05s cubic-bezier(0.28, 1.38, 0.55, 1) forwards;
        }

        @keyframes festSantaStandWave {
          0%, 100% { transform: translate(-370px, 0) rotate(-1.5deg); }
          50% { transform: translate(-370px, -7px) rotate(1.5deg); }
        }
        .fest-santa-stand-wave {
          animation: festSantaStandWave 1.4s ease-in-out infinite;
        }

        @media (max-width: 900px) {
          @keyframes festSantaStepDown {
            0% { transform: translate(-205px, -108px) scale(0.75); opacity: 0.98; }
            42% { transform: translate(-230px, -128px) scale(0.94); opacity: 1; }
            100% { transform: translate(-255px, 0) scale(1, 1); opacity: 1; }
          }
          @keyframes festSantaStandWave {
            0%, 100% { transform: translate(-255px, 0) rotate(-1.5deg); }
            50% { transform: translate(-255px, -6px) rotate(1.5deg); }
          }
        }

        @media (max-width: 639px) {
          @keyframes festSantaStepDown {
            0% { transform: translate(-112px, -66px) scale(0.76); opacity: 0.98; }
            42% { transform: translate(-130px, -84px) scale(0.94); opacity: 1; }
            100% { transform: translate(-150px, 0) scale(1, 1); opacity: 1; }
          }
          @keyframes festSantaStandWave {
            0%, 100% { transform: translate(-150px, 0) rotate(-1.5deg); }
            50% { transform: translate(-150px, -5px) rotate(1.5deg); }
          }
        }

        /* 3. Gift Box pulls straight OUT from Santa's side -> arcs to center -> shakes! */
        @keyframes festGiftPullOut {
          0% {
            transform: translate(-220px, -30px) scale(0.22) rotate(-14deg);
            opacity: 0;
          }
          32% {
            transform: translate(-45px, -68px) scale(0.88) rotate(6deg);
            opacity: 1;
          }
          50% {
            transform: translate(0, 6px) scale(1.08, 0.92) rotate(0deg);
            opacity: 1;
          }
          62% { transform: translate(0, 0) rotate(-6deg) scale(1.04); }
          72% { transform: translate(0, 0) rotate(6deg) scale(1.07); }
          82% { transform: translate(0, 0) rotate(-8deg) scale(1.1); }
          92% { transform: translate(0, 0) rotate(8deg) scale(1.12); }
          100% { transform: translate(0, 0) rotate(0deg) scale(1.14); }
        }
        .fest-gift-pull-out {
          animation: festGiftPullOut 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @media (max-width: 639px) {
          @keyframes festGiftPullOut {
            0% { transform: translate(-110px, -24px) scale(0.22) rotate(-14deg); opacity: 0; }
            35% { transform: translate(-20px, -48px) scale(0.88) rotate(6deg); opacity: 1; }
            52% { transform: translate(0, 5px) scale(1.08, 0.92); opacity: 1; }
            68% { transform: rotate(-6deg) scale(1.05); }
            82% { transform: rotate(7deg) scale(1.09); }
            100% { transform: rotate(0deg) scale(1.12); }
          }
        }

        /* 4. Open Gift Box Pops Up with Radiance */
        @keyframes festGiftOpenPop {
          0% { transform: scale(0.86); opacity: 0.7; }
          35% { transform: scale(1.12) translateY(-10px); opacity: 1; }
          65% { transform: scale(1.02) translateY(0); opacity: 1; }
          100% { transform: scale(1.04) translateY(-3px); opacity: 1; }
        }
        .fest-gift-open-pop {
          animation: festGiftOpenPop 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        @keyframes festLightBeam {
          0% { transform: scaleY(0.1) scaleX(0.3); opacity: 0; }
          40% { transform: scaleY(1.1) scaleX(1.1); opacity: 0.95; }
          100% { transform: scaleY(1) scaleX(1); opacity: 0.75; }
        }
        .fest-light-beam {
          transform-origin: bottom center;
          animation: festLightBeam 0.8s ease-out forwards;
        }

        /* 5. HUGE "Happy New Year" Erupts straight out of the Gift Box! */
        @keyframes festGreetingFromGift {
          0% {
            transform: translateY(38vh) scale(0.18);
            opacity: 0;
            filter: blur(8px);
          }
          55% {
            transform: translateY(-12px) scale(1.09);
            opacity: 1;
            filter: blur(0px);
          }
          78% {
            transform: translateY(4px) scale(0.98);
            opacity: 1;
          }
          100% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }
        .fest-greeting-from-gift {
          animation: festGreetingFromGift 1.05s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Kite Soaring Animations */
        @keyframes festKiteFloat {
          0% { transform: translate(0, 12vh) rotate(-14deg); opacity: 0; }
          15% { opacity: 1; }
          45% { transform: translate(28px, -38vh) rotate(10deg); }
          75% { transform: translate(-16px, -64vh) rotate(-8deg); }
          100% { transform: translate(34px, -96vh) rotate(12deg); opacity: 0.9; }
        }
        .fest-kite-1 { animation: festKiteFloat 7.5s 0s ease-in-out forwards; }
        .fest-kite-2 { animation: festKiteFloat 8s 0.4s ease-in-out forwards; }
        .fest-kite-3 { animation: festKiteFloat 7.2s 0.2s ease-in-out forwards; }
        .fest-kite-4 { animation: festKiteFloat 8.2s 0.6s ease-in-out forwards; }
        .fest-kite-5 { animation: festKiteFloat 7.8s 0.3s ease-in-out forwards; }
        .fest-kite-6 { animation: festKiteFloat 7.4s 0.5s ease-in-out forwards; }

        @keyframes festTailSwing {
          0%, 100% { transform: rotate(-10deg); }
          50% { transform: rotate(10deg); }
        }
        .fest-kite-tail {
          transform-origin: 40px 96px;
          animation: festTailSwing 0.9s ease-in-out infinite;
        }

        @keyframes festLanternRise {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          15% { opacity: 0.95; }
          50% { transform: translateY(-55vh) translateX(22px); opacity: 0.9; }
          100% { transform: translateY(-115vh) translateX(-14px); opacity: 0; }
        }

        @keyframes festFlame {
          from { transform: scaleY(0.92) rotate(-3deg); }
          to { transform: scaleY(1.1) rotate(3deg); }
        }

        @keyframes festDandiyaL {
          0%, 100% { transform: rotate(-32deg) translateY(0); }
          50% { transform: rotate(-8deg) translateY(-14px); }
        }
        @keyframes festDandiyaR {
          0%, 100% { transform: rotate(32deg) translateY(0); }
          50% { transform: rotate(8deg) translateY(-14px); }
        }
        .fest-dandiya-l {
          transform-origin: left center;
          animation: festDandiyaL 0.65s ease-in-out infinite;
        }
        .fest-dandiya-r {
          transform-origin: right center;
          animation: festDandiyaR 0.65s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

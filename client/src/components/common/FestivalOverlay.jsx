import React, { useEffect, useRef, useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import {
  getActiveFestival,
  FESTIVAL_INTRO_DELAY_MS,
} from '../../utils/festivalConfig';

/**
 * Automated Festival Animation Overlay
 * Plays a crisp 8–9s celebratory animation after the IntroSplash wipes up:
 * - New Year / 31st & Christmas: Golden horse carriage (ghodagadi) rides in, Santa hops down waving,
 *   "Happy New Year" bursts in, and multi-color fireworks explode across the sky!
 * - Uttarayan (Kite Festival): Colorful kites with waving tails & strings soar across the sky.
 * - Holi: Vibrant gulal color splashes & paint droplets burst across the screen.
 * - Diwali: Floating sky lanterns, flickering diyas & golden fireworks.
 * - Navratri: Animated dancing dandiya sticks & marigold petal shower.
 * - Independence / Republic Day: Tricolor confetti ribbons & celebratory glow.
 *
 * Respects prefers-reduced-motion, plays once per session per festival, includes a Skip button,
 * and supports instant live preview via ?festival=newyear | uttarayan | holi | diwali | navratri | independence | republic.
 */

function RoyalHorseSvg({ isTrotting }) {
  return (
    <svg
      viewBox="0 0 180 130"
      className="w-[115px] xs:w-[140px] sm:w-[175px] md:w-[200px] h-auto overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="horseCoat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* Flowing Tail */}
      <path
        d="M28 58 C12 62, 6 78, 12 96 C20 88, 24 76, 32 68 Z"
        fill="#E2E8F0"
        className={isTrotting ? 'fest-tail-wag' : ''}
        style={{ transformOrigin: '30px 60px' }}
      />

      {/* Back Legs */}
      <g className={isTrotting ? 'fest-leg-b1' : ''} style={{ transformOrigin: '42px 76px' }}>
        <path d="M40 76 L34 106 L28 118" stroke="#CBD5E1" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M26 118 L34 118" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className={isTrotting ? 'fest-leg-b2' : ''} style={{ transformOrigin: '56px 76px' }}>
        <path d="M54 76 L58 104 L64 118" stroke="url(#horseCoat)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M60 118 L68 118" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Front Legs */}
      <g className={isTrotting ? 'fest-leg-f1' : ''} style={{ transformOrigin: '104px 76px' }}>
        <path d="M104 76 L112 104 L120 116" stroke="#CBD5E1" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M116 116 L124 116" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className={isTrotting ? 'fest-leg-f2' : ''} style={{ transformOrigin: '116px 76px' }}>
        <path d="M116 74 L128 98 L138 114" stroke="url(#horseCoat)" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M134 114 L142 114" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Torso */}
      <ellipse cx="76" cy="68" rx="44" ry="22" fill="url(#horseCoat)" />

      {/* Festive Royal Crimson & Gold Saddle Blanket */}
      <path d="M52 48 Q76 44 96 50 L94 74 Q76 78 52 72 Z" fill="#DC2626" stroke="url(#goldTrim)" strokeWidth="2.5" />
      <circle cx="74" cy="62" r="4" fill="#FDE047" />

      {/* Golden Harness Chest Strap */}
      <path d="M98 54 Q112 66 106 82" stroke="url(#goldTrim)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M0 72 L106 68" stroke="url(#goldTrim)" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="107" cy="68" r="5" fill="#FDE047" stroke="#B45309" strokeWidth="1.5" />

      {/* Neck & Head */}
      <g className={isTrotting ? 'fest-horse-head' : ''} style={{ transformOrigin: '108px 60px' }}>
        <path d="M100 58 C108 40, 118 28, 134 24 L144 36 C132 48, 126 60, 118 72 Z" fill="url(#horseCoat)" />
        {/* Golden Flowing Mane */}
        <path d="M100 52 C102 36, 114 22, 130 18 C122 28, 118 36, 114 48 Z" fill="#FBBF24" />
        {/* Head */}
        <path d="M128 22 C138 18, 154 24, 162 38 C164 42, 159 47, 152 46 L132 39 Z" fill="url(#horseCoat)" />
        {/* Ear & Golden Plume */}
        <path d="M130 22 L127 10 L138 19 Z" fill="#F8FAFC" />
        <path d="M130 16 C126 4, 142 2, 146 14" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* Eye & Bridle */}
        <circle cx="143" cy="30" r="2.2" fill="#0F172A" />
        <path d="M136 25 L154 41" stroke="url(#goldTrim)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="155" cy="40" r="2.5" fill="#FDE047" />
      </g>
    </svg>
  );
}

function RoyalCarriageSvg({ wheelSpin }) {
  return (
    <svg
      viewBox="0 0 210 155"
      className="w-[140px] xs:w-[170px] sm:w-[215px] md:w-[245px] h-auto overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="carriageRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="60%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>
        <linearGradient id="carriageGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="1" />
          <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Gift Sack in Back */}
      <ellipse cx="44" cy="70" rx="22" ry="18" fill="#15803D" stroke="#166534" strokeWidth="2" />
      <path d="M36 53 Q44 46 52 53" stroke="#FDE047" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="34" y="42" width="12" height="10" rx="2" fill="#FBBF24" />
      <rect x="48" y="44" width="11" height="9" rx="2" fill="#38BDF8" />

      {/* Ornate Carriage Sleigh Body */}
      <path
        d="M24 72 C14 72, 10 88, 22 104 L162 104 C178 104, 190 88, 194 74 C180 76, 168 78, 152 82 L116 84 C104 84, 96 68, 72 68 Z"
        fill="url(#carriageRed)"
        stroke="url(#carriageGold)"
        strokeWidth="4"
      />
      {/* Gold Decorative Scrollwork */}
      <path d="M28 92 Q68 82 110 92 Q146 100 182 84" stroke="url(#carriageGold)" strokeWidth="2.5" fill="none" opacity="0.9" />
      <path d="M188 74 C198 66, 206 72, 198 82" stroke="url(#carriageGold)" strokeWidth="3.5" fill="none" strokeLinecap="round" />

      {/* Canopy Trim */}
      <path d="M28 70 Q58 28 118 32" stroke="url(#carriageGold)" strokeWidth="3" fill="none" strokeDasharray="4 4" />
      <path d="M22 72 Q62 16 122 30" stroke="#991B1B" strokeWidth="5" fill="none" strokeLinecap="round" />

      {/* Warm Glowing Coach Lantern */}
      <circle cx="172" cy="64" r="18" fill="url(#lanternGlow)" />
      <rect x="166" y="56" width="12" height="14" rx="3" fill="#FEF08A" stroke="#B45309" strokeWidth="2" />
      <path d="M164 56 L172 49 L180 56 Z" fill="#B45309" />

      {/* Front Connecting Shaft */}
      <line x1="176" y1="92" x2="210" y2="86" stroke="url(#carriageGold)" strokeWidth="4" strokeLinecap="round" />

      {/* Golden Carriage Sleigh Undercarriage */}
      <path d="M18 112 L176 112" stroke="url(#carriageGold)" strokeWidth="3.5" strokeLinecap="round" />

      {/* Back Large Spoked Wheel */}
      <g
        className={wheelSpin ? 'fest-wheel-spin' : ''}
        style={{ transformOrigin: '60px 118px' }}
      >
        <circle cx="60" cy="118" r="24" fill="none" stroke="url(#carriageGold)" strokeWidth="5" />
        <circle cx="60" cy="118" r="19" fill="none" stroke="#FEF08A" strokeWidth="1.2" opacity="0.7" />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="60"
            y1="94"
            x2="60"
            y2="142"
            stroke="url(#carriageGold)"
            strokeWidth="2.5"
            transform={`rotate(${deg} 60 118)`}
          />
        ))}
        <circle cx="60" cy="118" r="5" fill="#7F1D1D" stroke="#FEF08A" strokeWidth="2" />
      </g>

      {/* Front Spoked Wheel */}
      <g
        className={wheelSpin ? 'fest-wheel-spin' : ''}
        style={{ transformOrigin: '148px 122px' }}
      >
        <circle cx="148" cy="122" r="20" fill="none" stroke="url(#carriageGold)" strokeWidth="4.5" />
        <circle cx="148" cy="122" r="15" fill="none" stroke="#FEF08A" strokeWidth="1.2" opacity="0.7" />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="148"
            y1="102"
            x2="148"
            y2="142"
            stroke="url(#carriageGold)"
            strokeWidth="2.2"
            transform={`rotate(${deg} 148 122)`}
          />
        ))}
        <circle cx="148" cy="122" r="4.5" fill="#7F1D1D" stroke="#FEF08A" strokeWidth="2" />
      </g>
    </svg>
  );
}

function SantaSvg({ waving }) {
  return (
    <svg
      viewBox="0 0 90 120"
      className="w-[54px] xs:w-[66px] sm:w-[82px] md:w-[92px] h-auto overflow-visible drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      {/* Boots */}
      <ellipse cx="34" cy="108" rx="9" ry="5.5" fill="#0F172A" />
      <ellipse cx="56" cy="108" rx="9" ry="5.5" fill="#0F172A" />

      {/* Red Pants */}
      <rect x="29" y="88" width="12" height="18" rx="4" fill="#DC2626" />
      <rect x="49" y="88" width="12" height="18" rx="4" fill="#DC2626" />
      <rect x="27" y="99" width="16" height="5" rx="2.5" fill="#FFFFFF" />
      <rect x="47" y="99" width="16" height="5" rx="2.5" fill="#FFFFFF" />

      {/* Red Coat Body */}
      <path d="M22 52 Q45 46 68 52 L72 90 Q45 96 18 90 Z" fill="#DC2626" />
      {/* White Fur Trim Center & Hem */}
      <rect x="41" y="50" width="8" height="40" fill="#FFFFFF" />
      <rect x="16" y="86" width="58" height="8" rx="4" fill="#FFFFFF" />
      {/* Black Belt & Gold Buckle */}
      <rect x="20" y="72" width="50" height="7" fill="#0F172A" />
      <rect x="38" y="70" width="14" height="11" rx="2" fill="none" stroke="#FBBF24" strokeWidth="3" />

      {/* Left Arm (holding tiny golden sparkler/star) */}
      <g>
        <path d="M24 58 L10 72" stroke="#DC2626" strokeWidth="11" strokeLinecap="round" />
        <circle cx="9" cy="74" r="5" fill="#0F172A" />
        <path d="M9 74 L4 56" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="4" cy="54" r="5" fill="#FDE047" className="animate-pulse" />
      </g>

      {/* Right Arm (Cheerful Waving!) */}
      <g
        className={waving ? 'fest-santa-wave' : ''}
        style={{ transformOrigin: '64px 56px' }}
      >
        <path d="M64 56 L79 38" stroke="#DC2626" strokeWidth="11" strokeLinecap="round" />
        <circle cx="79" cy="38" r="5.5" fill="#FFFFFF" />
        <circle cx="81" cy="32" r="5" fill="#FDE68A" />
      </g>

      {/* Head */}
      <circle cx="45" cy="38" r="16" fill="#FDE68A" />
      {/* Rosy Cheeks */}
      <circle cx="37" cy="40" r="2.8" fill="#FCA5A5" opacity="0.8" />
      <circle cx="53" cy="40" r="2.8" fill="#FCA5A5" opacity="0.8" />
      {/* Eyes */}
      <circle cx="40" cy="35" r="1.9" fill="#0F172A" />
      <circle cx="50" cy="35" r="1.9" fill="#0F172A" />

      {/* Fluffy White Beard & Mustache */}
      <path d="M29 40 C28 58, 38 66, 45 66 C52 66, 62 58, 61 40 C55 46, 35 46, 29 40 Z" fill="#FFFFFF" />
      <path d="M35 43 Q41 38 45 43 Q49 38 55 43" stroke="#F1F5F9" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Nose */}
      <circle cx="45" cy="39" r="3" fill="#F87171" />

      {/* Santa Hat */}
      <path d="M28 28 Q46 4 64 28 Z" fill="#DC2626" />
      <path d="M50 15 Q70 12 72 28" stroke="#DC2626" strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x="26" y="25" width="38" height="7" rx="3.5" fill="#FFFFFF" />
      <circle cx="72" cy="30" r="5.5" fill="#FFFFFF" />
    </svg>
  );
}

function KiteSvg({ color1, color2, tailColor, size = 70 }) {
  return (
    <svg
      width={size}
      height={size * 2.1}
      viewBox="0 0 80 168"
      className="overflow-visible drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)]"
      aria-hidden="true"
    >
      {/* Curved Manja String */}
      <path
        d="M40 72 Q28 118 48 168"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="1.2"
        fill="none"
        strokeDasharray="3 3"
      />
      {/* Diamond Kite Top & Bottom Halves */}
      <polygon points="40,6 74,40 40,74 6,40" fill={color1} />
      <polygon points="40,6 74,40 40,40" fill={color2} opacity="0.9" />
      <polygon points="40,40 6,40 40,74" fill={color2} opacity="0.7" />
      {/* Inner Accent Diamond */}
      <polygon points="40,22 58,40 40,58 22,40" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.85" />
      {/* Bamboo Frame Cross Ribs */}
      <line x1="40" y1="6" x2="40" y2="74" stroke="#78350F" strokeWidth="2" opacity="0.75" />
      <path d="M6 40 Q40 24 74 40" stroke="#78350F" strokeWidth="1.8" fill="none" opacity="0.75" />
      {/* Fluttering Triangle Tail */}
      <polygon points="40,74 28,96 52,96" fill={tailColor} />
      {/* Tail Bows */}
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
      {/* Glow Halo */}
      <circle
        cx="40"
        cy="20"
        r="18"
        fill="#FBBF24"
        opacity="0.22"
        style={{ animation: `pulse 1.8s ${delay} infinite ease-in-out` }}
      />
      {/* Flame */}
      <path
        d="M40 4 C46 14, 48 22, 40 26 C32 22, 34 14, 40 4 Z"
        fill="#FDE047"
        style={{
          transformOrigin: '40px 26px',
          animation: `festFlame 1.2s ${delay} infinite alternate ease-in-out`,
        }}
      />
      <path d="M40 12 C43 17, 43 22, 40 24 C37 22, 37 17, 40 12 Z" fill="#FFFFFF" opacity="0.9" />
      {/* Clay Lamp Base */}
      <path d="M12 30 Q40 42 68 30 Q62 52 40 54 Q18 52 12 30 Z" fill="#B45309" stroke="#F59E0B" strokeWidth="2" />
      <ellipse cx="40" cy="30" rx="28" ry="6" fill="#78350F" />
    </svg>
  );
}

export default function FestivalOverlay() {
  const [festival, setFestival] = useState(null);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'playing' | 'fading' | 'done'
  const [santaStep, setSantaStep] = useState('riding'); // 'riding' | 'stepping' | 'waving'
  const [showGreeting, setShowGreeting] = useState(false);
  const [isPausedPreview, setIsPausedPreview] = useState(false);

  const canvasRef = useRef(null);
  const timersRef = useRef([]);

  const addTimer = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const dismiss = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setPhase('fading');
    const id = setTimeout(() => {
      setPhase('done');
    }, 850);
    timersRef.current.push(id);
  };

  // Detect active festival once on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const { festival: detected, isPreview } = getActiveFestival();
    if (!detected) return;

    const storageKey = `digibuddy_festival_seen_${detected.id}`;
    if (!isPreview && sessionStorage.getItem(storageKey)) {
      return;
    }

    // Mark shown for this browser session (skip when using ?festival= preview param)
    if (!isPreview) {
      try {
        sessionStorage.setItem(storageKey, '1');
      } catch {
        // Ignore storage errors
      }
    }

    setFestival(detected);
    setIsPausedPreview(isPreview);

    // Wait until IntroSplash finishes wiping up so both never overlap
    addTimer(() => {
      setPhase('playing');
      setSantaStep('riding');

      if (detected.id === 'newyear' || detected.id === 'christmas') {
        // Carriage arrives at ~2.3s, Santa steps down gracefully at 2.4s, waves at 3.2s
        addTimer(() => setSantaStep('stepping'), 2400);
        addTimer(() => setSantaStep('waving'), 3200);
        addTimer(() => setShowGreeting(true), 2600);
      } else {
        addTimer(() => setShowGreeting(true), 450);
      }

      // Fade out smoothly & unmount
      addTimer(() => setPhase('fading'), detected.fadeStartMs);
      addTimer(() => setPhase('done'), detected.durationMs);
    }, FESTIVAL_INTRO_DELAY_MS);

    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  // High-performance HTML5 Canvas Engine (Fireworks / Holi Gulal Splashes / Confetti Petals)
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

    const holiColors = [
      '#EC4899', // Hot pink / gulal
      '#FACC15', // Electric yellow
      '#06B6D4', // Cyan blue
      '#F97316', // Vibrant orange
      '#A855F7', // Purple
      '#22C55E', // Lime green
      '#EF4444', // Red
    ];

    const tricolorColors = ['#FF9933', '#FFFFFF', '#138808', '#FDE047'];
    const navratriColors = ['#F59E0B', '#F97316', '#EC4899', '#FDE047', '#EF4444'];

    const spawnFireworkBurst = (x, y) => {
      const baseColor = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
      const secondary = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
      const count = width < 640 ? 38 : 62;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = Math.random() * 4.6 + 1.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.011,
          size: Math.random() * 2.8 + 1.4,
          color: i % 3 === 0 ? secondary : baseColor,
          gravity: 0.045,
          type: 'spark',
        });
      }
    };

    const launchRocket = () => {
      rockets.push({
        x: width * (0.14 + Math.random() * 0.72),
        y: height + 10,
        targetY: height * (0.12 + Math.random() * 0.34),
        vy: -(8.5 + Math.random() * 4),
        color: fireworkColors[Math.floor(Math.random() * fireworkColors.length)],
      });
    };

    const spawnHoliSplash = (cx, cy) => {
      const color = holiColors[Math.floor(Math.random() * holiColors.length)];
      // Soft powder cloud expanding smoothly
      splashClouds.push({
        x: cx,
        y: cy,
        radius: 16,
        maxRadius: width < 640 ? 115 + Math.random() * 70 : 180 + Math.random() * 110,
        alpha: 0.58,
        color,
      });
      // Paint droplets
      const drops = width < 640 ? 28 : 46;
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
          type: 'confetti',
        });
      }
    };

    // Scheduled bursts depending on festival
    let fireworkInterval;
    let holiInterval;
    if (festival.id === 'newyear' || festival.id === 'christmas') {
      // Initial soft sparkles + grand bursts right as Santa hops down
      const startFireworks = setTimeout(() => {
        spawnFireworkBurst(width * 0.25, height * 0.26);
        spawnFireworkBurst(width * 0.75, height * 0.24);
        launchRocket();
        fireworkInterval = setInterval(() => {
          launchRocket();
          if (Math.random() > 0.4) {
            spawnFireworkBurst(width * (0.18 + Math.random() * 0.64), height * (0.14 + Math.random() * 0.34));
          }
        }, 680);
      }, 2200);
      timersRef.current.push(startFireworks);
    } else if (festival.id === 'diwali') {
      spawnFireworkBurst(width * 0.3, height * 0.25);
      spawnFireworkBurst(width * 0.7, height * 0.22);
      fireworkInterval = setInterval(() => {
        launchRocket();
        spawnFireworkBurst(width * (0.16 + Math.random() * 0.68), height * (0.12 + Math.random() * 0.32));
      }, 720);
    } else if (festival.id === 'holi') {
      spawnHoliSplash(width * 0.22, height * 0.35);
      spawnHoliSplash(width * 0.78, height * 0.4);
      holiInterval = setInterval(() => {
        spawnHoliSplash(
          width * (0.12 + Math.random() * 0.76),
          height * (0.15 + Math.random() * 0.68)
        );
      }, 520);
    } else if (festival.id === 'navratri') {
      spawnConfettiBatch(navratriColors, width < 640 ? 48 : 85);
    } else if (festival.id === 'independence' || festival.id === 'republic') {
      spawnConfettiBatch(tricolorColors, width < 640 ? 60 : 110);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw expanding Holi gulal powder clouds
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

      // Draw rising firework rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        ctx.save();
        ctx.fillStyle = '#FEF08A';
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Trail spark
        particles.push({
          x: r.x,
          y: r.y + 4,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 1.2,
          alpha: 0.7,
          decay: 0.04,
          size: 1.6,
          color: '#FEF08A',
          gravity: 0.02,
          type: 'spark',
        });

        if (r.y <= r.targetY) {
          spawnFireworkBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // Draw sparks, drops, confetti
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y > height + 40) {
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
          ctx.shadowBlur = 10;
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
      ? 'radial-gradient(ellipse at 50% 35%, rgba(15, 23, 42, 0.72) 0%, rgba(7, 26, 56, 0.86) 100%)'
      : festival.theme === 'diwali'
      ? 'radial-gradient(ellipse at 50% 40%, rgba(67, 20, 7, 0.58) 0%, rgba(15, 23, 42, 0.82) 100%)'
      : festival.theme === 'sky'
      ? 'linear-gradient(180deg, rgba(14, 165, 233, 0.52) 0%, rgba(56, 189, 248, 0.25) 60%, rgba(254, 249, 195, 0.32) 100%)'
      : festival.theme === 'holi'
      ? 'radial-gradient(circle at center, rgba(255, 255, 255, 0.35) 0%, rgba(241, 245, 249, 0.45) 100%)'
      : festival.theme === 'navratri'
      ? 'radial-gradient(ellipse at center, rgba(88, 28, 135, 0.58) 0%, rgba(15, 23, 42, 0.76) 100%)'
      : 'radial-gradient(ellipse at center, rgba(15, 23, 42, 0.42) 0%, rgba(7, 26, 56, 0.58) 100%)';

  return (
    <div
      role="presentation"
      aria-label={festival.title}
      className={`fixed inset-0 z-[99990] overflow-hidden select-none transition-opacity duration-700 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: backdropStyle,
        backdropFilter: festival.theme === 'sky' || festival.theme === 'holi' ? 'blur(2px)' : 'blur(3px)',
      }}
    >
      {/* Interactive Canvas Layer for Fireworks / Color Splashes / Confetti */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      {/* Skip Button (Top Right) */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-navy-950/75 hover:bg-navy-950 text-white text-xs font-bold border border-white/25 backdrop-blur-md shadow-lg transition-all cursor-pointer"
        aria-label="Skip festival animation"
      >
        <span>{isPausedPreview ? 'Close Preview' : 'Skip'}</span>
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Center Greeting Text */}
      <div
        className={`absolute inset-x-0 flex flex-col items-center justify-center text-center px-4 z-30 pointer-events-none transition-all duration-700 ${
          isWinterScene
            ? 'top-[14%] sm:top-[16%]'
            : 'top-1/2 -translate-y-1/2'
        } ${
          showGreeting
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-90 translate-y-6'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-navy-950/70 border border-white/25 text-amber-300 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest mb-3 backdrop-blur-md shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>{festival.badge}</span>
        </div>

        <h2
          className={`text-4xl xs:text-5xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight leading-[1.08] text-transparent bg-clip-text bg-gradient-to-r ${festival.accentGradient} drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]`}
        >
          {festival.title}
        </h2>

        <p className="mt-3 text-xs sm:text-sm md:text-base font-medium text-white/95 bg-navy-950/55 px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/15 max-w-xl shadow-lg">
          {festival.subtitle}
        </p>
      </div>

      {/* ====================================================== */}
      {/* SCENE 1: NEW YEAR / 31st & CHRISTMAS (Horse Carriage + Santa + Fireworks) */}
      {/* ====================================================== */}
      {isWinterScene && (
        <>
          {/* Twinkling Night Stars */}
          <div className="absolute inset-0 pointer-events-none z-0">
            {[
              ['8%', '14%', '0s'], ['19%', '28%', '0.5s'], ['32%', '10%', '1s'],
              ['48%', '20%', '0.3s'], ['64%', '12%', '0.8s'], ['78%', '26%', '0.2s'],
              ['89%', '16%', '1.1s'], ['14%', '42%', '0.7s'], ['84%', '44%', '0.4s'],
            ].map(([left, top, delay], idx) => (
              <span
                key={idx}
                className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-100 shadow-[0_0_10px_#FEF08A]"
                style={{ left, top, animation: `pulse 1.9s ${delay} infinite` }}
              />
            ))}
          </div>

          {/* Golden Ground Horizon Ribbon */}
          <div className="absolute bottom-[10%] sm:bottom-[12%] inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-amber-300/75 to-transparent shadow-[0_0_18px_rgba(251,191,36,0.7)] z-20 pointer-events-none" />

          {/* Animated Horse Carriage (Ghodagadi) */}
          <div className="absolute bottom-[10.5%] sm:bottom-[12.5%] left-1/2 z-20 flex items-end pointer-events-none fest-carriage-ride">
            <div className="relative flex items-end -space-x-6 xs:-space-x-8 sm:-space-x-10">
              {/* Carriage Body + Santa riding inside before stepping down */}
              <div className="relative">
                {santaStep === 'riding' && (
                  <div className="absolute -top-[42%] sm:-top-[44%] left-[22%] z-10 fest-santa-bob">
                    <SantaSvg waving={false} />
                  </div>
                )}
                <RoyalCarriageSvg wheelSpin={santaStep === 'riding'} />
              </div>

              {/* Trotting Royal White Horse */}
              <div className="pb-0.5 sm:pb-1">
                <RoyalHorseSvg isTrotting={santaStep === 'riding'} />
              </div>
            </div>
          </div>

          {/* Santa Stepping Down & Waving Beside the Carriage */}
          {santaStep !== 'riding' && (
            <div
              className={`absolute bottom-[10.5%] sm:bottom-[12.5%] left-1/2 z-30 pointer-events-none ${
                santaStep === 'stepping' ? 'fest-santa-hop-down' : 'fest-santa-idle-bounce'
              }`}
            >
              <SantaSvg waving={true} />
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
            { left: '8%', bottom: '8%', c1: '#EF4444', c2: '#FDE047', tail: '#2563EB', size: 68, cls: 'fest-kite-1' },
            { left: '22%', bottom: '-4%', c1: '#06B6D4', c2: '#FFFFFF', tail: '#EC4899', size: 60, cls: 'fest-kite-2' },
            { left: '72%', bottom: '4%', c1: '#F59E0B', c2: '#9333EA', tail: '#EF4444', size: 74, cls: 'fest-kite-3' },
            { left: '82%', bottom: '-6%', c1: '#10B981', c2: '#FDE047', tail: '#F97316', size: 62, cls: 'fest-kite-4' },
            { left: '42%', bottom: '-12%', c1: '#EC4899', c2: '#38BDF8', tail: '#FACC15', size: 58, cls: 'fest-kite-5' },
            { left: '58%', bottom: '0%', c1: '#2563EB', c2: '#FB923C', tail: '#22C55E', size: 66, cls: 'fest-kite-6' },
          ].map((k, idx) => (
            <div
              key={idx}
              className={`absolute ${k.cls}`}
              style={{ left: k.left, bottom: k.bottom }}
            >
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
          {/* Rising Sky Lanterns */}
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
          {/* Bottom Flickering Diyas */}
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
        @keyframes festCarriageRide {
          0% {
            transform: translateX(-160vw);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .fest-carriage-ride {
          animation: festCarriageRide 2.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes festWheelSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .fest-wheel-spin {
          animation: festWheelSpin 0.55s linear infinite;
        }

        @keyframes festLegForward {
          0%, 100% { transform: rotate(-22deg); }
          50% { transform: rotate(22deg); }
        }
        @keyframes festLegBack {
          0%, 100% { transform: rotate(22deg); }
          50% { transform: rotate(-22deg); }
        }
        .fest-leg-f1, .fest-leg-b2 {
          animation: festLegForward 0.42s ease-in-out infinite;
        }
        .fest-leg-f2, .fest-leg-b1 {
          animation: festLegBack 0.42s ease-in-out infinite;
        }

        @keyframes festHorseHead {
          0%, 100% { transform: rotate(0deg) translateY(0); }
          50% { transform: rotate(-5deg) translateY(-2px); }
        }
        .fest-horse-head {
          animation: festHorseHead 0.5s ease-in-out infinite;
        }

        @keyframes festTailWag {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(18deg); }
        }
        .fest-tail-wag {
          animation: festTailWag 0.6s ease-in-out infinite;
        }

        @keyframes festSantaBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .fest-santa-bob {
          animation: festSantaBob 0.4s ease-in-out infinite;
        }

        @keyframes festSantaHopDown {
          0% { transform: translate(-120px, -68px) scale(0.95); opacity: 0.9; }
          45% { transform: translate(-145px, -92px) scale(1.04); opacity: 1; }
          85% { transform: translate(-165px, 4px) scale(1.05, 0.92); opacity: 1; }
          100% { transform: translate(-165px, 0) scale(1, 1); opacity: 1; }
        }
        .fest-santa-hop-down {
          animation: festSantaHopDown 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        @keyframes festSantaIdleBounce {
          0%, 100% { transform: translate(-165px, 0); }
          50% { transform: translate(-165px, -6px); }
        }
        .fest-santa-idle-bounce {
          animation: festSantaIdleBounce 1.1s ease-in-out infinite;
        }

        @media (max-width: 639px) {
          @keyframes festSantaHopDown {
            0% { transform: translate(-90px, -48px) scale(0.95); opacity: 0.9; }
            45% { transform: translate(-106px, -66px) scale(1.04); opacity: 1; }
            100% { transform: translate(-115px, 0) scale(1, 1); opacity: 1; }
          }
          @keyframes festSantaIdleBounce {
            0%, 100% { transform: translate(-115px, 0); }
            50% { transform: translate(-115px, -5px); }
          }
        }

        @keyframes festSantaWave {
          0%, 100% { transform: rotate(-12deg); }
          50% { transform: rotate(22deg); }
        }
        .fest-santa-wave {
          animation: festSantaWave 0.55s ease-in-out infinite;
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

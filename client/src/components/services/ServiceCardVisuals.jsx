import React from 'react';
import {
  Heart,
  Play,
  Send,
  Sparkles,
  MapPin,
  Search,
  Code2,
  Layers,
  Share2,
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedInIcon } from '../common/SocialIcons';

/**
 * Luxury, continuously animated, minimal editorial visuals — zero SaaS dashboard clutter.
 * Every visual floats freely inside its tall jewel-toned card with cinematic lighting.
 */

function SocialMediaVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[235px] flex items-center justify-center overflow-hidden">
      {/* Ambient orbital halo */}
      <div className="absolute w-44 h-44 rounded-full bg-[#18D5E8]/20 blur-3xl animate-pulse" />
      <div className="absolute w-36 h-36 rounded-full border border-white/15 svc-ring-spin" />
      <div className="absolute w-52 h-52 rounded-full border border-dashed border-[#18D5E8]/25 svc-ring-spin-rev" />

      {/* Center glowing play / heart prism */}
      <div className="relative z-10 w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#0866F5] via-indigo-500 to-[#18D5E8] p-[1.5px] shadow-[0_0_45px_rgba(24,213,232,0.5)] svc-levitate">
        <div className="w-full h-full rounded-[22px] bg-[#0B1433]/85 backdrop-blur-md flex items-center justify-center">
          <Play className="w-8 h-8 text-white fill-white/90 ml-1" />
        </div>
      </div>

      {/* Orbiting sleek social glass orbs */}
      <div className="absolute top-6 left-6 w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-400 flex items-center justify-center shadow-[0_10px_28px_rgba(236,72,153,0.45)] border border-white/30 svc-orbit-a">
        <InstagramIcon className="w-6 h-6 text-white" />
      </div>
      <div className="absolute bottom-7 left-9 w-11 h-11 rounded-2xl bg-[#1877F2] flex items-center justify-center shadow-[0_10px_26px_rgba(24,119,242,0.5)] border border-white/30 svc-orbit-b">
        <FacebookIcon className="w-5 h-5 text-white" />
      </div>
      <div className="absolute top-8 right-6 w-11 h-11 rounded-2xl bg-[#0A66C2] flex items-center justify-center shadow-[0_10px_26px_rgba(10,102,194,0.45)] border border-white/30 svc-orbit-c">
        <LinkedInIcon className="w-5 h-5 text-white" />
      </div>
      <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-rose-500/90 flex items-center justify-center shadow-[0_0_25px_rgba(244,63,94,0.6)] border border-white/30 svc-pulse-pop">
        <Heart className="w-4.5 h-4.5 text-white fill-white" />
      </div>
      <div className="absolute top-1/2 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center svc-orbit-a">
        <Send className="w-3.5 h-3.5 text-cyan-200" />
      </div>
      <div className="absolute top-1/2 left-2 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center svc-orbit-b">
        <Share2 className="w-3.5 h-3.5 text-amber-200" />
      </div>
    </div>
  );
}

function WebsiteDevVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[235px] flex items-center justify-center overflow-hidden">
      <div className="absolute w-48 h-48 rounded-full bg-sky-400/20 blur-3xl" />

      {/* Back floating mobile frame */}
      <div className="absolute right-6 bottom-6 w-14 h-24 rounded-xl bg-white/[0.08] border border-cyan-300/35 backdrop-blur-md p-1.5 flex flex-col gap-1.5 shadow-xl svc-orbit-c z-20">
        <div className="w-4 h-1 rounded-full bg-white/40 mx-auto" />
        <div className="flex-1 rounded-lg bg-gradient-to-b from-cyan-400/40 to-blue-600/20 border border-white/15" />
        <div className="h-2 w-3/4 rounded-full bg-white/40" />
      </div>

      {/* Main morphing glass browser window */}
      <div className="relative z-10 w-[235px] h-[148px] rounded-2xl bg-[#07152E]/90 border border-cyan-300/40 backdrop-blur-xl shadow-[0_20px_60px_rgba(8,102,245,0.45)] overflow-hidden svc-browser-breathe">
        {/* Top bar */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-white/[0.04]">
          <span className="w-2 h-2 rounded-full bg-rose-400/90" />
          <span className="w-2 h-2 rounded-full bg-amber-300/90" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
          <span className="ml-2 h-1.5 w-24 rounded-full bg-white/15" />
        </div>
        {/* Animated wireframe canvas */}
        <div className="p-3.5 space-y-2.5">
          <div className="h-12 rounded-xl bg-gradient-to-r from-[#0866F5]/45 via-[#18D5E8]/30 to-transparent border border-cyan-300/25 relative overflow-hidden">
            <div className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] svc-scanline" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-10 rounded-lg bg-white/10 border border-white/10 svc-tile-glow" />
            <div className="h-10 rounded-lg bg-cyan-400/20 border border-cyan-300/25 svc-tile-glow" style={{ animationDelay: '0.4s' }} />
            <div className="h-10 rounded-lg bg-blue-500/20 border border-blue-300/25 svc-tile-glow" style={{ animationDelay: '0.8s' }} />
          </div>
        </div>
      </div>

      {/* Subtle ambient left glass chip */}
      <div className="absolute top-6 left-5 w-16 h-10 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg svc-orbit-a flex items-center justify-center">
        <span className="text-[10px] font-mono font-bold text-cyan-200 tracking-wider">60 FPS</span>
      </div>
    </div>
  );
}

function PerformanceMarketingVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[235px] flex items-center justify-center overflow-hidden px-3">
      <div className="absolute w-48 h-48 rounded-full bg-[#FFC629]/18 blur-3xl animate-pulse" />

      <svg viewBox="0 0 280 180" className="w-full max-w-[270px] h-auto overflow-visible relative z-10" aria-hidden="true">
        <defs>
          <linearGradient id="luxArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFC629" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#0866F5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="luxLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#18D5E8" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#FFC629" />
          </linearGradient>
          <filter id="luxGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Minimal depth bars */}
        {[
          { x: 26, h: 32, d: '0s' },
          { x: 68, h: 52, d: '0.18s' },
          { x: 110, h: 46, d: '0.32s' },
          { x: 152, h: 78, d: '0.46s' },
          { x: 194, h: 102, d: '0.6s' },
          { x: 236, h: 132, d: '0.74s' },
        ].map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={156 - b.h}
            width="16"
            height={b.h}
            rx="6"
            fill={i === 5 ? '#FFC629' : 'rgba(255,255,255,0.14)'}
            className="svc-bar-breathe"
            style={{ transformOrigin: `${b.x + 8}px 156px`, animationDelay: b.d }}
          />
        ))}

        {/* Luminous smooth rising curve */}
        <path
          d="M16 140 C58 124, 96 126, 134 90 C172 56, 208 58, 248 18 L248 156 L16 156 Z"
          fill="url(#luxArea)"
        />
        <path
          d="M16 140 C58 124, 96 126, 134 90 C172 56, 208 58, 248 18"
          fill="none"
          stroke="url(#luxLine)"
          strokeWidth="4.5"
          strokeLinecap="round"
          filter="url(#luxGlow)"
          className="svc-curve-draw"
        />

        {/* Radiant peak star orb */}
        <circle cx="248" cy="18" r="14" fill="#FFC629" opacity="0.25" className="animate-ping" />
        <circle cx="248" cy="18" r="7" fill="#FFC629" stroke="#FFFFFF" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

function SeoVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[235px] flex flex-col items-center justify-center gap-4 overflow-hidden px-4">
      <div className="absolute w-44 h-44 rounded-full bg-emerald-400/20 blur-3xl animate-pulse" />

      {/* Minimal glowing search pill */}
      <div className="relative z-10 w-full max-w-[235px] h-11 rounded-full bg-white/12 border border-emerald-300/40 backdrop-blur-md flex items-center gap-2.5 px-4 shadow-[0_12px_32px_rgba(16,185,129,0.22)]">
        <Search className="w-4 h-4 text-emerald-300 flex-shrink-0 svc-pulse-pop" />
        <div className="h-2 w-28 rounded-full bg-white/60 svc-typing-bar" />
        <MapPin className="w-4 h-4 text-amber-300 ml-auto flex-shrink-0 svc-levitate" />
      </div>

      {/* Abstract climbing ranking bars */}
      <div className="relative z-10 w-full max-w-[225px] space-y-2.5">
        {/* Top winner ribbon */}
        <div className="h-11 rounded-2xl bg-gradient-to-r from-emerald-400/35 via-cyan-400/25 to-transparent border border-emerald-300/55 flex items-center gap-3 px-3 shadow-[0_10px_28px_rgba(16,185,129,0.28)] svc-rank-float">
          <span className="w-7 h-7 rounded-full bg-emerald-400 text-navy-950 font-mono font-black text-xs flex items-center justify-center shadow-md">
            #1
          </span>
          <div className="space-y-1.5 flex-1">
            <div className="h-2 w-3/4 rounded-full bg-white/90" />
            <div className="h-1.5 w-1/2 rounded-full bg-emerald-200/75" />
          </div>
        </div>

        {/* Lower recessed bars */}
        <div className="h-8 rounded-xl bg-white/[0.06] border border-white/10 flex items-center gap-3 px-3 opacity-55">
          <span className="w-5 h-5 rounded-full bg-white/10" />
          <div className="h-1.5 w-1/2 rounded-full bg-white/30" />
        </div>
        <div className="h-8 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center gap-3 px-3 opacity-35">
          <span className="w-5 h-5 rounded-full bg-white/10" />
          <div className="h-1.5 w-1/3 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}

function CreativeAiVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[235px] flex items-center justify-center overflow-hidden">
      {/* Anamorphic light streak */}
      <div className="absolute w-[140%] h-8 bg-gradient-to-r from-transparent via-[#18D5E8]/35 to-transparent blur-md rotate-[-12deg] svc-flare-glide" />
      <div className="absolute w-44 h-44 rounded-full bg-violet-500/30 blur-3xl animate-pulse" />

      {/* Rotating multi-ring cinema lens iris */}
      <div className="relative z-10 w-40 h-40 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-white/20" />
        <div className="absolute inset-2 rounded-full border-2 border-dashed border-[#18D5E8]/55 svc-ring-spin" />
        <div className="absolute inset-6 rounded-full border border-violet-300/50 bg-gradient-to-tr from-[#0B1033] via-[#2E1065]/90 to-[#0866F5]/45 shadow-[0_0_50px_rgba(167,139,250,0.45)]" />
        <div className="absolute inset-10 rounded-full border-2 border-amber-300/60 svc-ring-spin-rev" />
        <div className="relative w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-fuchsia-500 flex items-center justify-center shadow-[0_0_32px_rgba(24,213,232,0.8)]">
          <Sparkles className="w-5 h-5 text-white animate-pulse" />
        </div>
      </div>

      {/* Drifting luminous AI particles */}
      {[
        'top-7 left-10 bg-cyan-300 w-2.5 h-2.5',
        'bottom-9 left-8 bg-amber-300 w-2 h-2',
        'top-11 right-9 bg-fuchsia-400 w-3 h-3',
        'bottom-7 right-11 bg-blue-300 w-2 h-2',
      ].map((cls, i) => (
        <span
          key={i}
          className={`absolute rounded-full shadow-[0_0_14px_currentColor] svc-orbit-${i % 2 === 0 ? 'a' : 'b'} ${cls}`}
        />
      ))}
    </div>
  );
}

function SoftwareDevVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[235px] flex items-center justify-center overflow-hidden">
      <div className="absolute w-48 h-48 rounded-full bg-[#0866F5]/30 blur-3xl animate-pulse" />

      {/* Stacked isometric glass app planes */}
      <div className="relative z-10 w-48 h-36 flex items-center justify-center">
        <div className="absolute w-36 h-24 rounded-2xl bg-blue-500/15 border border-cyan-300/25 -rotate-12 -translate-x-5 translate-y-4 backdrop-blur-xs svc-orbit-b" />
        <div className="absolute w-36 h-24 rounded-2xl bg-[#0866F5]/25 border border-white/25 rotate-6 translate-x-5 -translate-y-4 backdrop-blur-sm svc-orbit-c" />

        {/* Front glowing code glass prism */}
        <div className="relative z-10 w-44 h-28 rounded-2xl bg-[#051026]/90 border border-[#18D5E8]/50 backdrop-blur-xl p-3.5 shadow-[0_20px_50px_rgba(8,102,245,0.5)] svc-levitate flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <Code2 className="w-4 h-4 text-[#18D5E8]" />
            <Layers className="w-4 h-4 text-amber-300" />
          </div>
          <div className="space-y-1.5 font-mono text-[10px] text-left">
            <div className="text-cyan-300">{'<App scale="∞" />'}</div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-14 rounded-full bg-blue-400/70" />
              <span className="h-1.5 w-8 rounded-full bg-amber-300/80" />
              <span className="w-1.5 h-3 bg-emerald-300 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating minimalist syntax badges */}
      <span className="absolute top-7 left-7 px-2.5 py-1 rounded-full bg-white/10 border border-cyan-300/30 font-mono text-[10px] text-cyan-200 font-bold svc-orbit-a">
        {'{ api }'}
      </span>
      <span className="absolute bottom-7 right-6 px-2.5 py-1 rounded-full bg-white/10 border border-amber-300/30 font-mono text-[10px] text-amber-200 font-bold svc-orbit-c">
        {'</>'}
      </span>
    </div>
  );
}

export default function ServiceCardVisual({ type }) {
  switch (type) {
    case 'social':
      return <SocialMediaVisual />;
    case 'website':
      return <WebsiteDevVisual />;
    case 'performance':
      return <PerformanceMarketingVisual />;
    case 'seo':
      return <SeoVisual />;
    case 'creative-ai':
      return <CreativeAiVisual />;
    case 'software':
    default:
      return <SoftwareDevVisual />;
  }
}

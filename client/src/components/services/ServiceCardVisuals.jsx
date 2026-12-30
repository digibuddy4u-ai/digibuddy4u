import React from 'react';
import {
  Heart,
  MessageCircle,
  Send,
  ThumbsUp,
  Search,
  MapPin,
  Sparkles,
  TrendingUp,
  Code2,
  Terminal,
  Database,
  Cloud,
  Smartphone,
  Monitor,
  Tablet,
  Play,
  Star,
  ArrowUpRight,
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedInIcon } from '../common/SocialIcons';

/**
 * 1. Social Media Marketing — Floating 3D Social Icons & Engagement Bubbles
 */
function SocialMediaVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[240px] flex items-center justify-center overflow-hidden rounded-2xl bg-navy-950/50 border border-white/10">
      {/* Glowing radial backdrop */}
      <div className="absolute w-44 h-44 rounded-full bg-blue-500/25 blur-3xl animate-pulse" />
      <div className="absolute top-6 right-8 w-28 h-28 rounded-full bg-cyan-400/20 blur-2xl" />

      {/* Center Mini Reel Card */}
      <div className="relative z-10 w-[132px] sm:w-[152px] rounded-2xl bg-gradient-to-b from-white/15 to-white/5 border border-white/25 backdrop-blur-md p-3 shadow-2xl svc-float-slow">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-pink-500 via-red-500 to-amber-400 flex items-center justify-center">
              <InstagramIcon className="w-3 h-3 text-white" />
            </span>
            <span className="h-2 w-14 rounded-full bg-white/40" />
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div className="h-24 sm:h-28 rounded-xl bg-gradient-to-br from-[#0866F5] via-indigo-600 to-cyan-500 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="w-9 h-9 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center border border-white/40">
            <Play className="w-4 h-4 text-white fill-white ml-0.5" />
          </div>
          <span className="mt-2 text-[9px] font-mono uppercase tracking-wider text-white/90 font-bold">
            Viral Reel
          </span>
        </div>
        <div className="flex items-center justify-between mt-2.5 text-white/80">
          <div className="flex items-center gap-2">
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
            <MessageCircle className="w-3.5 h-3.5 text-cyan-300" />
            <Send className="w-3.5 h-3.5 text-blue-200" />
          </div>
          <span className="text-[9px] font-mono text-amber-300 font-bold">4.8x</span>
        </div>
      </div>

      {/* Floating Social Platform Orbs */}
      <div className="absolute top-5 left-5 sm:left-7 w-11 h-11 rounded-2xl bg-gradient-to-tr from-pink-600 via-rose-500 to-amber-400 flex items-center justify-center shadow-lg shadow-pink-500/30 border border-white/25 svc-orbit-1">
        <InstagramIcon className="w-5 h-5 text-white" />
      </div>
      <div className="absolute bottom-6 left-6 sm:left-9 w-10 h-10 rounded-2xl bg-[#1877F2] flex items-center justify-center shadow-lg shadow-blue-500/35 border border-white/25 svc-orbit-2">
        <FacebookIcon className="w-5 h-5 text-white" />
      </div>
      <div className="absolute top-6 right-5 sm:right-7 w-10 h-10 rounded-2xl bg-[#0A66C2] flex items-center justify-center shadow-lg shadow-sky-500/35 border border-white/25 svc-orbit-3">
        <LinkedInIcon className="w-4.5 h-4.5 text-white" />
      </div>
      <div className="absolute bottom-5 right-5 sm:right-7 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center gap-1 shadow-lg svc-float-fast">
        <ThumbsUp className="w-3 h-3 text-amber-300 fill-amber-300" />
        <span className="text-[10px] font-mono font-bold text-white">+240% Reach</span>
      </div>
      <div className="absolute top-[45%] left-3 w-7 h-7 rounded-full bg-rose-500/90 flex items-center justify-center shadow-md svc-heart-pop">
        <Heart className="w-3.5 h-3.5 text-white fill-white" />
      </div>
    </div>
  );
}

/**
 * 2. Website Development — Animated Browser Window Morphing Responsive Layouts
 */
function WebsiteDevVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[240px] flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-navy-950/50 border border-white/10 p-4">
      <div className="absolute w-48 h-48 rounded-full bg-cyan-400/20 blur-3xl" />

      {/* Responsive Animated Browser Frame */}
      <div className="relative z-10 w-full max-w-[300px] rounded-xl bg-[#0B1730] border border-cyan-400/35 shadow-2xl overflow-hidden svc-browser-morph">
        {/* Browser Chrome Bar */}
        <div className="flex items-center justify-between px-3 py-2 bg-white/5 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          </div>
          <div className="flex-1 mx-3 h-4 rounded-full bg-white/10 flex items-center px-2">
            <span className="text-[8px] font-mono text-cyan-300 truncate">https://yourbrand.com</span>
          </div>
          <span className="text-[8px] font-mono text-emerald-300 font-bold">99</span>
        </div>

        {/* Simulated Responsive UI Layout */}
        <div className="p-3 space-y-2.5">
          {/* Hero block */}
          <div className="h-14 rounded-lg bg-gradient-to-r from-[#0866F5]/40 via-cyan-500/30 to-blue-600/20 border border-cyan-400/25 p-2.5 flex items-center justify-between">
            <div className="space-y-1.5 flex-1">
              <div className="h-2.5 w-3/4 rounded-full bg-white/80 svc-shimmer" />
              <div className="h-1.5 w-1/2 rounded-full bg-cyan-300/70" />
            </div>
            <div className="w-8 h-8 rounded-lg bg-cyan-400/25 border border-cyan-300/40 flex items-center justify-center flex-shrink-0">
              <Monitor className="w-4 h-4 text-cyan-200" />
            </div>
          </div>

          {/* Morphing Responsive Grid */}
          <div className="grid grid-cols-3 gap-2 svc-grid-pulse">
            <div className="h-11 rounded-lg bg-white/10 border border-white/10 p-1.5 flex flex-col justify-between">
              <span className="w-4 h-1.5 rounded-full bg-amber-300/90" />
              <span className="w-full h-1 rounded-full bg-white/30" />
            </div>
            <div className="h-11 rounded-lg bg-white/10 border border-white/10 p-1.5 flex flex-col justify-between">
              <span className="w-4 h-1.5 rounded-full bg-cyan-300/90" />
              <span className="w-full h-1 rounded-full bg-white/30" />
            </div>
            <div className="h-11 rounded-lg bg-white/10 border border-white/10 p-1.5 flex flex-col justify-between">
              <span className="w-4 h-1.5 rounded-full bg-blue-400/90" />
              <span className="w-full h-1 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Device Badges */}
      <div className="relative z-10 mt-3.5 flex items-center gap-2">
        {[
          { icon: Monitor, label: 'Desktop' },
          { icon: Tablet, label: 'Tablet' },
          { icon: Smartphone, label: 'Mobile' },
        ].map((d, i) => {
          const Icon = d.icon;
          return (
            <span
              key={d.label}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-cyan-200 svc-device-cycle"
              style={{ animationDelay: `${i * 0.9}s` }}
            >
              <Icon className="w-3 h-3" />
              <span>{d.label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 3. Performance Marketing — Animated Rising Growth Chart
 */
function PerformanceMarketingVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[240px] flex flex-col justify-between overflow-hidden rounded-2xl bg-navy-950/50 border border-white/10 p-4">
      <div className="absolute -top-6 right-0 w-44 h-44 rounded-full bg-amber-400/15 blur-3xl" />

      {/* Top Live Metrics Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-400/20 border border-amber-300/40 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-amber-300" />
          </div>
          <div>
            <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 block">
              Campaign ROAS
            </span>
            <span className="text-sm font-mono font-extrabold text-white">Meta + Google Ads</span>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-mono font-bold flex items-center gap-0.5">
          <ArrowUpRight className="w-3 h-3" />
          Growth
        </span>
      </div>

      {/* Animated SVG Area Chart + Rising Bars */}
      <div className="relative z-10 mt-2 flex-1 flex items-end">
        <svg viewBox="0 0 280 120" className="w-full h-32 overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="perfAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFC629" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0866F5" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="perfLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#18D5E8" />
              <stop offset="55%" stopColor="#0866F5" />
              <stop offset="100%" stopColor="#FFC629" />
            </linearGradient>
          </defs>

          {/* Subtle grid lines */}
          {[25, 55, 85].map((y) => (
            <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
          ))}

          {/* Animated Rising Columns */}
          {[
            { x: 18, h: 24, d: '0s' },
            { x: 58, h: 38, d: '0.15s' },
            { x: 98, h: 32, d: '0.3s' },
            { x: 138, h: 56, d: '0.45s' },
            { x: 178, h: 68, d: '0.6s' },
            { x: 218, h: 86, d: '0.75s' },
            { x: 254, h: 100, d: '0.9s' },
          ].map((b, i) => (
            <rect
              key={i}
              x={b.x}
              y={112 - b.h}
              width="14"
              height={b.h}
              rx="4"
              fill={i >= 5 ? '#FFC629' : 'rgba(24,213,232,0.35)'}
              className="svc-bar-rise"
              style={{ transformOrigin: `${b.x + 7}px 112px`, animationDelay: b.d }}
            />
          ))}

          {/* Area fill */}
          <path
            d="M12 96 L65 76 L105 80 L145 56 L185 44 L225 26 L262 12 L262 112 L12 112 Z"
            fill="url(#perfAreaGrad)"
          />
          {/* Animated stroke line */}
          <path
            d="M12 96 L65 76 L105 80 L145 56 L185 44 L225 26 L262 12"
            stroke="url(#perfLineGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            className="svc-line-draw"
          />
          {/* Target beacon at peak */}
          <circle cx="262" cy="12" r="5" fill="#FFC629" className="animate-ping" opacity="0.6" />
          <circle cx="262" cy="12" r="4.5" fill="#FFC629" stroke="#071A38" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}

/**
 * 4. SEO & Local SEO — Search Bar & Ranking Climb Animation
 */
function SeoVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[240px] flex flex-col justify-center gap-3 overflow-hidden rounded-2xl bg-navy-950/50 border border-white/10 p-4">
      <div className="absolute -bottom-8 left-8 w-44 h-44 rounded-full bg-emerald-400/15 blur-3xl" />

      {/* Search Bar */}
      <div className="relative z-10 flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white/10 border border-cyan-300/35 backdrop-blur-md shadow-lg">
        <Search className="w-4 h-4 text-cyan-300 flex-shrink-0" />
        <span className="text-[11px] font-mono text-white/95 truncate svc-typing">
          best digital agency ahmedabad
        </span>
        <span className="w-[2px] h-3.5 bg-amber-300 animate-pulse ml-auto flex-shrink-0" />
      </div>

      {/* Ranking Results Stack */}
      <div className="relative z-10 space-y-2">
        {/* #1 Rising Winner Card */}
        <div className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-500/25 via-cyan-500/20 to-blue-600/20 border border-emerald-400/50 flex items-center justify-between shadow-lg svc-rank-climb">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-emerald-400 text-navy-950 font-mono font-black text-xs flex items-center justify-center flex-shrink-0 shadow-md">
              #1
            </span>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">Your Brand Website</div>
              <div className="flex items-center gap-1 text-[9px] text-emerald-200 font-mono">
                <MapPin className="w-2.5 h-2.5" />
                <span>Local Pack • Verified</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-0.5 flex-shrink-0">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-2.5 h-2.5 text-amber-300 fill-amber-300" />
            ))}
          </div>
        </div>

        {/* Lower faded competitor slots */}
        <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between opacity-65">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-white/10 text-slate-300 font-mono text-[10px] font-bold flex items-center justify-center">
              #2
            </span>
            <span className="h-2 w-24 rounded-full bg-white/25" />
          </div>
          <span className="h-2 w-10 rounded-full bg-white/15" />
        </div>

        <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between opacity-45">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-white/10 text-slate-300 font-mono text-[10px] font-bold flex items-center justify-center">
              #3
            </span>
            <span className="h-2 w-20 rounded-full bg-white/20" />
          </div>
          <span className="h-2 w-8 rounded-full bg-white/15" />
        </div>
      </div>
    </div>
  );
}

/**
 * 5. Creative & AI Production — Animated Camera Lens, Light Beam & AI Particles
 */
function CreativeAiVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[240px] flex items-center justify-center overflow-hidden rounded-2xl bg-navy-950/60 border border-white/10">
      {/* Light Flare Sweeps */}
      <div className="absolute -inset-y-10 w-24 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent skew-x-[-20deg] svc-flare-sweep pointer-events-none" />
      <div className="absolute w-52 h-52 rounded-full bg-indigo-500/25 blur-3xl animate-pulse" />

      {/* Camera Viewfinder Frame Corners */}
      <div className="absolute inset-4 pointer-events-none opacity-65">
        <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-300 rounded-tl-md" />
        <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-300 rounded-tr-md" />
        <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-300 rounded-bl-md" />
        <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-300 rounded-br-md" />
        <div className="absolute top-0.5 right-6 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span className="text-[9px] font-mono font-bold text-rose-300 tracking-widest">REC 4K</span>
        </div>
      </div>

      {/* Rotating Aperture Camera Lens */}
      <div className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/50 svc-lens-spin-slow" />
        <div className="absolute inset-2.5 rounded-full border border-blue-300/40 bg-gradient-to-tr from-[#071A38] via-[#0B357A] to-[#0866F5]/40 shadow-[0_0_40px_rgba(24,213,232,0.35)]" />
        <div className="absolute inset-6 rounded-full border-2 border-amber-300/50 svc-lens-spin-rev" />
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 flex items-center justify-center shadow-[0_0_28px_rgba(24,213,232,0.75)]">
          <div className="w-6 h-6 rounded-full bg-navy-950/80 border border-white/60 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </div>
        </div>
      </div>

      {/* Orbiting AI Sparkle Particles */}
      {[
        { cls: 'top-7 left-10 bg-amber-300', d: '0s' },
        { cls: 'bottom-8 left-12 bg-cyan-300', d: '0.6s' },
        { cls: 'top-10 right-12 bg-pink-400', d: '1.1s' },
        { cls: 'bottom-7 right-10 bg-blue-300', d: '0.3s' },
      ].map((dot, idx) => (
        <span
          key={idx}
          className={`absolute w-2.5 h-2.5 rounded-full shadow-lg svc-ai-dot ${dot.cls}`}
          style={{ animationDelay: dot.d }}
        />
      ))}
    </div>
  );
}

/**
 * 6. Software & App Development — Floating Code Elements & App Interface
 */
function SoftwareDevVisual() {
  return (
    <div className="relative w-full h-full min-h-[210px] sm:min-h-[240px] flex items-center justify-center overflow-hidden rounded-2xl bg-navy-950/60 border border-white/10 p-4">
      <div className="absolute w-48 h-48 rounded-full bg-[#0866F5]/25 blur-3xl" />

      {/* Center Code / Terminal Window */}
      <div className="relative z-10 w-full max-w-[265px] rounded-xl bg-[#071124] border border-blue-400/35 shadow-2xl overflow-hidden svc-float-slow">
        <div className="flex items-center justify-between px-3 py-1.5 bg-white/5 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-cyan-300" />
            <span className="text-[9px] font-mono text-slate-300">app.engine.ts</span>
          </div>
          <span className="text-[8px] font-mono text-emerald-300 font-bold">● LIVE</span>
        </div>
        <div className="p-3 font-mono text-[10px] leading-relaxed space-y-1 text-left">
          <div>
            <span className="text-purple-300">const</span>{' '}
            <span className="text-cyan-300">growth</span>{' '}
            <span className="text-white">=</span>{' '}
            <span className="text-amber-300">await</span>{' '}
            <span className="text-blue-300">build</span>();
          </div>
          <div>
            <span className="text-purple-300">return</span>{' '}
            <span className="text-emerald-300">{'{ scale: "∞", api: "200" }'}</span>
          </div>
          <div className="pt-1 flex items-center gap-1.5">
            <span className="text-cyan-400">{'>'}</span>
            <span className="text-slate-300">Deploying cloud app...</span>
            <span className="w-1.5 h-3 bg-cyan-300 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Floating Tech Chips */}
      <div className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-blue-500/20 border border-blue-400/40 text-cyan-200 text-[10px] font-mono font-bold flex items-center gap-1 shadow-md svc-orbit-1">
        <Code2 className="w-3 h-3" />
        <span>{'</>'}</span>
      </div>
      <div className="absolute bottom-4 left-5 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[10px] font-mono font-bold flex items-center gap-1 shadow-md svc-orbit-2">
        <Database className="w-3 h-3" />
        <span>DB</span>
      </div>
      <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-[10px] font-mono font-bold flex items-center gap-1 shadow-md svc-orbit-3">
        <Cloud className="w-3 h-3" />
        <span>Cloud</span>
      </div>
      <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[10px] font-mono font-bold flex items-center gap-1 shadow-md svc-float-fast">
        <Smartphone className="w-3 h-3" />
        <span>iOS • Android</span>
      </div>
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

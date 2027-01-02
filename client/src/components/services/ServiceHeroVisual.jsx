import React, { Suspense, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Heart,
  MessageCircle,
  Share2,
  Play,
  TrendingUp,
  Search,
  MapPin,
  Monitor,
  Smartphone,
  Camera,
  Sparkles,
  Code2,
  Workflow,
  CheckCircle2,
  Zap,
  Globe,
  BarChart3,
  ArrowUpRight,
} from 'lucide-react';

import { lazyWithRetry } from '../../utils/lazyWithRetry';

const ServiceOrb3D = lazyWithRetry(() => import('./ServiceOrb3D'));

function SocialMediaStage() {
  return (
    <div className="relative w-full max-w-[340px] mx-auto flex items-center justify-center py-6">
      {/* Floating glossy heart badge */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-3 sm:-left-6 top-12 z-20 px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-[0_18px_36px_-12px_rgba(7,26,56,0.18)] flex items-center gap-2"
        style={{ transform: 'translateZ(56px)' }}
      >
        <span className="w-7 h-7 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
          <Heart className="w-3.5 h-3.5 fill-current" />
        </span>
        <span className="text-xs font-bold text-navy-900">Engaging Reels</span>
      </motion.div>

      {/* Floating WhatsApp/DM bubble */}
      <motion.div
        animate={{ y: [0, 9, 0], rotate: [3, -3, 3] }}
        transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="absolute -right-2 sm:-right-7 bottom-16 z-20 px-3.5 py-2.5 rounded-2xl bg-navy-900 text-white shadow-[0_18px_36px_-12px_rgba(7,26,56,0.28)] flex items-center gap-2"
        style={{ transform: 'translateZ(64px)' }}
      >
        <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center">
          <MessageCircle className="w-3.5 h-3.5 fill-current" />
        </span>
        <span className="text-xs font-semibold">Direct Enquiries</span>
      </motion.div>

      {/* Floating Share accent */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute -right-1 top-6 z-20 w-10 h-10 rounded-full bg-accent-yellow text-navy-950 shadow-lg flex items-center justify-center"
        style={{ transform: 'translateZ(48px)' }}
      >
        <Share2 className="w-4 h-4" />
      </motion.div>

      {/* 3D Smartphone Frame */}
      <div
        className="relative w-[228px] sm:w-[248px] rounded-[2.6rem] bg-navy-950 p-2.5 shadow-[0_38px_70px_-20px_rgba(7,26,56,0.38)] border-[3px] border-slate-700/60"
        style={{ transform: 'translateZ(20px)' }}
      >
        {/* Dynamic notch */}
        <div className="w-20 h-4 bg-black rounded-full mx-auto mb-2" />
        {/* Screen */}
        <div className="rounded-[2rem] bg-white overflow-hidden aspect-[9/16] relative flex flex-col justify-between p-4">
          {/* Vibrant gradient reel preview background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-[#0B3AA6] to-navy-950" />
          <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-cyan-accent/40 blur-2xl" />
          <div className="absolute bottom-8 -left-10 w-32 h-32 rounded-full bg-accent-yellow/35 blur-2xl" />

          {/* Top reel bar */}
          <div className="relative z-10 flex items-center justify-between text-white/90 text-[10px] font-semibold">
            <span className="px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-sm">Reels</span>
            <span className="w-2 h-2 rounded-full bg-accent-yellow animate-pulse" />
          </div>

          {/* Center play emblem */}
          <div className="relative z-10 flex flex-col items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-lg"
            >
              <Play className="w-6 h-6 fill-white ml-0.5" />
            </motion.div>
            <div className="text-center text-white">
              <div className="text-xs font-bold tracking-wide">Scroll-Stopping</div>
              <div className="text-[10px] text-white/75 mt-0.5">Brand Storytelling</div>
            </div>
          </div>

          {/* Bottom brand profile & progress bar */}
          <div className="relative z-10 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-accent-yellow text-navy-950 text-[9px] font-black flex items-center justify-center">
                DB
              </span>
              <div className="text-white text-[10px] font-semibold leading-tight">
                Your Brand Feed
                <div className="text-[9px] text-white/65 font-normal">Consistent Monthly Presence</div>
              </div>
            </div>
            <div className="h-1 w-full rounded-full bg-white/25 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
                className="h-full w-full bg-gradient-to-r from-cyan-accent to-accent-yellow rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PerformanceStage() {
  const bars = [34, 48, 42, 62, 58, 76, 89];
  return (
    <div className="relative w-full max-w-[440px] mx-auto py-4">
      <div
        className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_32px_65px_-22px_rgba(7,26,56,0.2)] p-6 sm:p-7 space-y-6"
        style={{ transform: 'translateZ(24px)' }}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              Campaign Momentum
            </span>
            <h3 className="font-heading font-bold text-lg text-navy-900 mt-0.5">
              Ad Funnel Performance
            </h3>
          </div>
          <span className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </span>
        </div>

        {/* Animated bar chart */}
        <div className="h-36 flex items-end justify-between gap-2.5 px-1 pt-4 border-b border-slate-100 pb-3">
          {bars.map((pct, i) => (
            <motion.div
              key={i}
              initial={{ height: '12%' }}
              animate={{ height: [`${pct * 0.65}%`, `${pct}%`, `${pct * 0.85}%`, `${pct}%`] }}
              transition={{ duration: 3.8, repeat: Infinity, delay: i * 0.14, ease: 'easeInOut' }}
              className={`flex-1 rounded-t-xl ${
                i === bars.length - 1
                  ? 'bg-gradient-to-t from-primary to-cyan-accent'
                  : i >= bars.length - 3
                  ? 'bg-primary'
                  : 'bg-primary/25'
              }`}
            />
          ))}
        </div>

        {/* Clean funnel pills */}
        <div className="grid grid-cols-3 gap-2.5 text-center">
          {[
            { label: 'Prospecting', tone: 'bg-surface-light text-navy-900' },
            { label: 'Retargeting', tone: 'bg-primary-light text-primary' },
            { label: 'Enquiries', tone: 'bg-accent-yellow/20 text-navy-900' },
          ].map((item) => (
            <div key={item.label} className={`py-2.5 px-2 rounded-xl text-[11px] font-bold ${item.tone}`}>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Floating channel chip */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-2 -right-2 sm:-right-5 px-3.5 py-2 rounded-full bg-navy-900 text-white text-xs font-semibold shadow-lg flex items-center gap-2"
        style={{ transform: 'translateZ(52px)' }}
      >
        <BarChart3 className="w-3.5 h-3.5 text-accent-yellow" />
        <span>Meta &amp; Google Ads</span>
      </motion.div>
    </div>
  );
}

function WebsiteStage() {
  const [view, setView] = useState('desktop');

  return (
    <div className="relative w-full max-w-[460px] mx-auto py-4">
      {/* Interactive view toggle */}
      <div className="flex items-center justify-center gap-1.5 mb-4">
        {[
          { id: 'desktop', label: 'Desktop', icon: Monitor },
          { id: 'mobile', label: 'Mobile', icon: Smartphone },
        ].map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                active
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-primary/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Browser / Mobile Mockup */}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className={`mx-auto bg-white border border-slate-200/90 shadow-[0_32px_68px_-22px_rgba(7,26,56,0.22)] overflow-hidden ${
          view === 'desktop' ? 'w-full rounded-2xl' : 'w-[228px] rounded-[2rem] border-2 border-navy-900/15'
        }`}
        style={{ transform: 'translateZ(26px)' }}
      >
        {/* Browser Chrome */}
        <div className="px-4 py-2.5 bg-surface-light border-b border-slate-100 flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-accent-yellow" />
          </div>
          <div className="flex-1 mx-2 px-3 py-1 rounded-full bg-white border border-slate-200/70 text-[10px] font-mono text-slate-400 truncate flex items-center gap-1.5">
            <Globe className="w-3 h-3 text-primary flex-shrink-0" />
            <span>yourbrand.com</span>
          </div>
        </div>

        {/* Layout Wireframe */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className={`grid gap-4 items-center ${view === 'desktop' ? 'grid-cols-12' : 'grid-cols-1'}`}>
            <div className={view === 'desktop' ? 'col-span-7 space-y-2.5' : 'space-y-2.5 text-center'}>
              <div className={`h-2 w-16 rounded-full bg-accent-yellow ${view === 'mobile' ? 'mx-auto' : ''}`} />
              <div className="h-4 w-full rounded-md bg-navy-900" />
              <div className="h-4 w-4/5 rounded-md bg-primary" style={view === 'mobile' ? { margin: '0 auto' } : undefined} />
              <div className="h-2 w-full rounded-full bg-slate-100 mt-3" />
              <div className="h-2 w-3/4 rounded-full bg-slate-100" style={view === 'mobile' ? { margin: '0 auto' } : undefined} />
              <div className={`pt-2 flex gap-2 ${view === 'mobile' ? 'justify-center' : ''}`}>
                <span className="h-7 px-3.5 rounded-full bg-primary text-white text-[10px] font-bold inline-flex items-center">
                  Start Now
                </span>
                <span className="h-7 w-16 rounded-full bg-slate-100" />
              </div>
            </div>
            <div className={view === 'desktop' ? 'col-span-5' : 'w-full'}>
              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary-light via-cyan-light to-white border border-primary/15 p-3 flex flex-col justify-end"
              >
                <div className="h-2 w-10 rounded-full bg-primary/40 mb-1.5" />
                <div className="h-2 w-16 rounded-full bg-navy-900/20" />
              </motion.div>
            </div>
          </div>

          <div className={`grid gap-2.5 pt-2 border-t border-slate-100 ${view === 'desktop' ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {[1, 2, 3].slice(0, view === 'desktop' ? 3 : 2).map((n) => (
              <div key={n} className="p-2.5 rounded-xl bg-surface-light space-y-1.5">
                <div className="w-5 h-5 rounded-md bg-primary/15" />
                <div className="h-2 w-4/5 rounded-full bg-navy-900/15" />
                <div className="h-1.5 w-full rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Speed chip */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:flex absolute -bottom-2 -right-3 px-3.5 py-2 rounded-2xl bg-white border border-slate-200 shadow-lg items-center gap-2 text-xs font-bold text-navy-900"
        style={{ transform: 'translateZ(50px)' }}
      >
        <Zap className="w-3.5 h-3.5 text-accent-yellow fill-accent-yellow" />
        <span>Fast &amp; Responsive</span>
      </motion.div>
    </div>
  );
}

function SeoStage() {
  return (
    <div className="relative w-full max-w-[440px] mx-auto py-4 space-y-3.5">
      {/* Search Bar */}
      <div
        className="rounded-full bg-white border border-slate-200 shadow-[0_18px_40px_-14px_rgba(7,26,56,0.14)] px-5 py-3.5 flex items-center gap-3"
        style={{ transform: 'translateZ(36px)' }}
      >
        <Search className="w-4 h-4 text-primary flex-shrink-0" />
        <span className="text-xs sm:text-sm font-medium text-navy-900 truncate">
          digital marketing agency ahmedabad
        </span>
        <span className="w-0.5 h-4 bg-primary animate-pulse ml-auto flex-shrink-0" />
      </div>

      {/* Featured Search Card */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-3xl bg-white border-2 border-primary/25 shadow-[0_28px_56px_-18px_rgba(8,102,245,0.2)] p-5 space-y-2.5"
        style={{ transform: 'translateZ(48px)' }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-primary flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            <span>yourbusiness.com</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-accent-yellow/25 text-navy-900 text-[10px] font-bold uppercase tracking-wider">
            High Visibility
          </span>
        </div>
        <div className="h-3.5 w-3/4 rounded-md bg-navy-900" />
        <div className="h-2.5 w-full rounded-full bg-slate-100" />
        <div className="h-2.5 w-5/6 rounded-full bg-slate-100" />
      </motion.div>

      {/* Local Maps Card */}
      <div
        className="rounded-2xl bg-navy-900 text-white p-4 shadow-xl flex items-center justify-between gap-3"
        style={{ transform: 'translateZ(26px)' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-xl bg-accent-yellow text-navy-950 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-bold truncate">Google Business Profile</div>
            <div className="text-[11px] text-slate-300 truncate">Local Maps Discovery &amp; Reviews</div>
          </div>
        </div>
        <ArrowUpRight className="w-4 h-4 text-cyan-accent flex-shrink-0" />
      </div>
    </div>
  );
}

function CreativeStage() {
  return (
    <div className="relative w-full max-w-[400px] mx-auto py-6 flex items-center justify-center">
      {/* Rotating studio lens ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="w-[260px] h-[260px] sm:w-[290px] sm:h-[290px] rounded-full border border-dashed border-primary/25 flex items-center justify-center relative"
      >
        <span className="absolute -top-2 w-4 h-4 rounded-full bg-accent-yellow shadow" />
        <span className="absolute -bottom-1.5 w-3 h-3 rounded-full bg-cyan-accent shadow" />
      </motion.div>

      {/* Center Creative Frame */}
      <div
        className="absolute w-[220px] sm:w-[244px] rounded-3xl bg-white border border-slate-200 shadow-[0_32px_68px_-20px_rgba(7,26,56,0.24)] p-4 space-y-3.5"
        style={{ transform: 'translateZ(40px)' }}
      >
        <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-navy-900 via-primary to-cyan-accent p-4 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="flex items-center justify-between">
            <Camera className="w-5 h-5 text-accent-yellow" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">
              Studio
            </span>
          </div>
          <div>
            <div className="font-heading font-extrabold text-xl leading-none">Aa</div>
            <div className="text-[10px] text-white/80 mt-1">Visual Identity &amp; Video</div>
          </div>
        </div>

        {/* Brand color palette swatches */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {['#071A38', '#0866F5', '#18D5E8', '#FFC629'].map((hex) => (
              <span
                key={hex}
                className="w-6 h-6 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <Sparkles className="w-4 h-4 text-accent-yellow" />
        </div>
      </div>
    </div>
  );
}

function SoftwareStage() {
  return (
    <div className="relative w-full max-w-[440px] mx-auto py-4 space-y-3.5">
      {/* Main App Card */}
      <div
        className="rounded-3xl bg-navy-950 text-white p-5 sm:p-6 shadow-[0_32px_64px_-20px_rgba(7,26,56,0.34)] border border-slate-800 space-y-4"
        style={{ transform: 'translateZ(26px)' }}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-cyan-accent">
            <Code2 className="w-4 h-4" />
            <span>system.workflow()</span>
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>

        <pre className="text-[11px] sm:text-xs font-mono leading-relaxed text-slate-300 m-0 overflow-hidden">
          <code>
            <span className="text-cyan-accent">const</span> pipeline = {'{\n'}
            {'  '}trigger: <span className="text-accent-yellow">&quot;new_lead&quot;</span>,{'\n'}
            {'  '}automate: <span className="text-emerald-300">true</span>,{'\n'}
            {'  '}sync: [<span className="text-accent-yellow">&quot;CRM&quot;</span>, <span className="text-accent-yellow">&quot;WhatsApp&quot;</span>]{'\n'}
            {'};'}
          </code>
        </pre>
      </div>

      {/* Connected Automation Nodes */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-2xl bg-white border border-slate-200 shadow-xl p-4 flex items-center justify-between gap-2"
        style={{ transform: 'translateZ(50px)' }}
      >
        {[
          { label: 'Trigger', icon: Zap, color: 'bg-accent-yellow/20 text-navy-900' },
          { label: 'Process', icon: Workflow, color: 'bg-primary-light text-primary' },
          { label: 'Synced', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600' },
        ].map((node, i) => {
          const Icon = node.icon;
          return (
            <React.Fragment key={node.label}>
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${node.color}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-[11px] font-bold text-navy-900">{node.label}</span>
              </div>
              {i < 2 && <span className="w-5 h-0.5 bg-gradient-to-r from-primary to-cyan-accent rounded-full" />}
            </React.Fragment>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function ServiceHeroVisual({ serviceSlug, visualType = 'website' }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const renderStage = () => {
    switch (visualType) {
      case 'social-media':
        return <SocialMediaStage />;
      case 'performance':
        return <PerformanceStage />;
      case 'seo':
        return <SeoStage />;
      case 'creative':
        return <CreativeStage />;
      case 'software':
        return <SoftwareStage />;
      case 'website':
      default:
        return <WebsiteStage />;
    }
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full min-h-[280px] sm:min-h-[330px] lg:min-h-[370px] flex items-center justify-center"
      style={{ perspective: 1200 }}
    >
      {/* Subtle studio glow directly on pure white canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-br from-primary/[0.06] via-cyan-accent/[0.06] to-accent-yellow/[0.07] blur-3xl"
      />

      {/* Lazy-loaded Three.js ambient geometric studio sculpture unique per service */}
      <Suspense fallback={null}>
        <ServiceOrb3D serviceSlug={serviceSlug} visualType={visualType} />
      </Suspense>

      {/* Interactive 3D perspective stage */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative z-10 w-full px-3 sm:px-6"
      >
        {renderStage()}
      </motion.div>
    </div>
  );
}

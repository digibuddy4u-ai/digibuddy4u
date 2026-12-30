import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Share2,
  Layout,
  TrendingUp,
  Search,
  Video,
  Cpu,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';
import ServiceCardVisual from '../components/services/ServiceCardVisuals';

gsap.registerPlugin(ScrollTrigger);

// Exactly six flagship service categories — clean, visual-first, minimal editorial copy
const SERVICES_DECK = [
  {
    id: 'social-media-marketing',
    slug: 'social-media-marketing',
    visualType: 'social',
    icon: Share2,
    title: 'Social Media Marketing',
    summary: 'Consistent reels, curated feeds, and storytelling that turn attention into loyal buyers.',
    gradient: 'linear-gradient(155deg, #191342 0%, #241C63 55%, #0B1948 100%)',
    ambient: 'rgba(24, 213, 232, 0.24)',
    accent: '#18D5E8',
    border: 'rgba(24, 213, 232, 0.35)',
    restTilt: -4,
  },
  {
    id: 'website-development',
    slug: 'website-development',
    visualType: 'website',
    icon: Layout,
    title: 'Website Development',
    summary: 'Fast, responsive, luxury web experiences engineered to convert visitors into enquiries.',
    gradient: 'linear-gradient(155deg, #07204D 0%, #0A3A82 55%, #051636 100%)',
    ambient: 'rgba(8, 102, 245, 0.28)',
    accent: '#38BDF8',
    border: 'rgba(56, 189, 248, 0.35)',
    restTilt: 3.5,
  },
  {
    id: 'performance-marketing',
    slug: 'performance-marketing',
    visualType: 'performance',
    icon: TrendingUp,
    title: 'Performance Marketing',
    summary: 'Precision Meta and Google Ads crafted for high-intent leads and measurable growth.',
    gradient: 'linear-gradient(155deg, #081C40 0%, #103275 55%, #06122B 100%)',
    ambient: 'rgba(255, 198, 41, 0.22)',
    accent: '#FFC629',
    border: 'rgba(255, 198, 41, 0.36)',
    restTilt: -3,
  },
  {
    id: 'seo-online-presence',
    slug: 'seo-online-presence',
    visualType: 'seo',
    icon: Search,
    title: 'SEO & Local SEO',
    summary: 'Search authority and Google Maps visibility that keep your brand on page one.',
    gradient: 'linear-gradient(155deg, #042532 0%, #084D5F 55%, #041724 100%)',
    ambient: 'rgba(52, 211, 153, 0.22)',
    accent: '#34D399',
    border: 'rgba(52, 211, 153, 0.35)',
    restTilt: 4,
  },
  {
    id: 'video-production-content-creation',
    slug: 'video-production-content-creation',
    visualType: 'creative-ai',
    icon: Video,
    title: 'Creative & AI Production',
    summary: 'Cinema-grade shoots fused with AI video reels, motion graphics, and bold visual identity.',
    gradient: 'linear-gradient(155deg, #24104A 0%, #3A1A78 55%, #120B30 100%)',
    ambient: 'rgba(167, 139, 250, 0.28)',
    accent: '#C084FC',
    border: 'rgba(192, 132, 252, 0.35)',
    restTilt: -3.5,
  },
  {
    id: 'custom-software-development',
    slug: 'custom-software-development',
    visualType: 'software',
    icon: Cpu,
    title: 'Software & App Development',
    summary: 'Custom web platforms, mobile apps, and smart automations built to scale your operations.',
    gradient: 'linear-gradient(155deg, #05132E 0%, #0B326B 55%, #030B1D 100%)',
    ambient: 'rgba(24, 213, 232, 0.25)',
    accent: '#18D5E8',
    border: 'rgba(24, 213, 232, 0.35)',
    restTilt: 3,
  },
];

function EditorialServiceCard({ service, index, isActive, registerRef }) {
  const innerRef = useRef(null);
  const glowRef = useRef(null);
  const Icon = service.icon;

  const handleMouseMove = useCallback(
    (e) => {
      if (!isActive) return;
      const el = innerRef.current;
      if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = -((y - rect.height / 2) / (rect.height / 2)) * 6;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 7;

      el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (glowRef.current) {
        glowRef.current.style.opacity = '1';
        glowRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, ${service.ambient}, transparent 68%)`;
      }
    },
    [isActive, service.ambient]
  );

  const handleMouseLeave = useCallback(() => {
    if (innerRef.current) {
      innerRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  }, []);

  return (
    <article
      ref={(el) => registerRef(el, index)}
      className="svc-deck-card flex-shrink-0 w-[82vw] xs:w-[76vw] sm:w-[390px] lg:w-[410px] xl:w-[440px] h-[490px] sm:h-[520px] xl:h-[550px] snap-center will-change-transform"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <Link
        to={`/services/${service.slug}`}
        ref={innerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex flex-col justify-between h-full w-full rounded-[32px] p-7 sm:p-8 overflow-hidden transition-[transform,box-shadow,border-color] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        style={{
          backgroundImage: service.gradient,
          border: `1px solid ${service.border}`,
          boxShadow: isActive
            ? `0 38px 90px -18px rgba(0,0,0,0.9), 0 0 60px -20px ${service.ambient}, inset 0 1px 0 rgba(255,255,255,0.22)`
            : `0 24px 60px -20px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.1)`,
        }}
      >
        {/* Dynamic Cursor Spotlight */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-0"
        />

        {/* Subtle Top Edge Light */}
        <div
          className="pointer-events-none absolute top-0 left-10 right-10 h-[1.5px] opacity-75 group-hover:opacity-100 transition-opacity"
          style={{ background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)` }}
        />

        {/* Top: Crisp Iconic White Circle Badge (Studio 909 signature look) */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="w-12 h-12 rounded-full bg-white text-navy-950 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.35)] group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-5 h-5" />
          </div>
          <span
            className="w-9 h-9 rounded-full border border-white/20 bg-white/[0.08] flex items-center justify-center text-white group-hover:bg-white group-hover:text-navy-950 transition-all duration-300"
            aria-hidden="true"
          >
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>

        {/* Middle: Generous Full-Bleed Animated Visual */}
        <div className="relative z-10 flex-1 flex items-center justify-center my-2">
          <ServiceCardVisual type={service.visualType} />
        </div>

        {/* Bottom: Clean Editorial Title & Single Concise Sentence */}
        <div className="relative z-10 space-y-2.5">
          <h3 className="font-heading text-2xl sm:text-[1.75rem] xl:text-[2rem] font-black uppercase tracking-tight leading-[1.06] text-white">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-200/85 leading-relaxed font-medium line-clamp-2">
            {service.summary}
          </p>
        </div>
      </Link>
    </article>
  );
}

export default function ServicesOverviewSection() {
  const { settings } = useSiteSettings();
  const sectionRef = useRef(null);
  const trackWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const registerCardRef = useCallback((el, idx) => {
    cardRefs.current[idx] = el;
  }, []);

  // GSAP ScrollTrigger — Centered Pinned 3D Deck Sweeping Right → Left (Desktop >= 1024px)
  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = trackWrapperRef.current;
    const track = trackRef.current;
    if (!section || !wrapper || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = cardRefs.current.filter(Boolean);
      const count = cards.length;
      if (!count) return;

      // Helper to compute exact track X so card `i` lands DEAD CENTER in the viewport
      const getCenterX = (index) => {
        const vw = wrapper.clientWidth;
        const card = cards[index];
        if (!card) return 0;
        return vw / 2 - (card.offsetLeft + card.offsetWidth / 2);
      };

      const startX = () => getCenterX(0);
      const endX = () => getCenterX(count - 1);
      const totalDistance = () => Math.max(window.innerHeight * 3.8, Math.abs(startX() - endX()) * 1.45);

      // Apply initial fan & perspective state immediately so Card 1 starts razor-sharp center
      const applyDeckTransforms = (progress) => {
        const activeFloat = progress * (count - 1);
        const roundedIdx = Math.min(count - 1, Math.max(0, Math.round(activeFloat)));
        setActiveIndex((prev) => (prev !== roundedIdx ? roundedIdx : prev));

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${Math.max(0.08, progress)})`;
        }

        cards.forEach((card, i) => {
          const offset = i - activeFloat; // 0 = center, -1 = left neighbor, +1 = right neighbor
          const absOff = Math.abs(offset);
          const clamped = Math.max(-2.2, Math.min(2.2, offset));

          // Studio 909 signature alternating slight tilt that straightens crisp in center focus
          const rotateZ = clamped === 0 ? 0 : clamped * 5 + (SERVICES_DECK[i].restTilt * Math.min(absOff, 1));
          const rotateY = Math.max(-24, Math.min(24, clamped * -18));
          const scale = absOff < 0.01 ? 1.06 : Math.max(0.8, 1.06 - absOff * 0.17);
          const yShift = Math.min(36, absOff * absOff * 14);
          const opacity = Math.max(0.28, 1 - absOff * 0.44);

          gsap.set(card, {
            rotateZ,
            rotateY,
            scale,
            y: yShift,
            opacity,
            zIndex: Math.round(20 - absOff * 5),
            transformPerspective: 1500,
          });
        });
      };

      gsap.set(track, { x: startX() });
      applyDeckTransforms(0);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalDistance()}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyDeckTransforms(self.progress),
          onRefresh: () => {
            gsap.set(track, { x: startX() });
            applyDeckTransforms(0);
          },
        },
      });

      // Smooth linear glide from Card 0 dead-center → Card 5 dead-center
      tl.fromTo(
        track,
        { x: startX },
        { x: endX, ease: 'none', duration: 1 }
      );

      // Cinematic unpin exit transition veil fading into the pure white section below
      const exitVeil = section.querySelector('.svc-cinematic-exit');
      if (exitVeil) {
        gsap.fromTo(
          exitVeil,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'power2.in',
            scrollTrigger: {
              trigger: section,
              start: () => `top+=${totalDistance() * 0.86} top`,
              end: () => `top+=${totalDistance()} top`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        cards.forEach((c) => gsap.set(c, { clearProps: 'transform,opacity,zIndex' }));
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    return () => mm.revert();
  }, []);

  // Track active card during native swipe on mobile / tablet (< 1024px)
  useEffect(() => {
    const wrapper = trackWrapperRef.current;
    if (!wrapper) return;

    const handleScroll = () => {
      if (window.innerWidth >= 1024) return;
      const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
      if (maxScroll <= 0) return;
      const ratio = wrapper.scrollLeft / maxScroll;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.max(0.12, ratio)})`;
      }
      setActiveIndex(
        Math.min(SERVICES_DECK.length - 1, Math.round(ratio * (SERVICES_DECK.length - 1)))
      );
    };

    wrapper.addEventListener('scroll', handleScroll, { passive: true });
    return () => wrapper.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollMobile = (dir) => {
    const wrapper = trackWrapperRef.current;
    if (!wrapper) return;
    wrapper.scrollBy({ left: dir * wrapper.clientWidth * 0.8, behavior: 'smooth' });
  };

  if (settings?.servicesSettings?.showMainServicesSection === false) {
    return null;
  }

  const activeService = SERVICES_DECK[activeIndex] || SERVICES_DECK[0];

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Our Services 3D Showcase"
      className="relative w-full bg-[#03060F] text-white overflow-hidden lg:h-screen lg:flex lg:flex-col lg:justify-center py-16 sm:py-20 lg:py-0"
    >
      {/* Dynamic Ambient Spotlight shifting smoothly to match centered card */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[540px] rounded-full blur-[150px] transition-all duration-700"
        style={{ background: activeService.ambient }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#03060F_92%)]" />

      {/* Minimal Editorial Heading */}
      <div className="relative z-20 text-center px-4 mb-6 sm:mb-8 lg:mb-6 pt-2 lg:pt-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight text-white">
          What We{' '}
          <span className="bg-gradient-to-r from-[#18D5E8] via-[#0866F5] to-[#FFC629] bg-clip-text text-transparent">
            Craft & Scale
          </span>
        </h2>
      </div>

      {/* Centered 3D Horizontal Card Deck */}
      <div
        ref={trackWrapperRef}
        className="relative z-10 w-full overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] py-6 sm:py-8"
        style={{ perspective: '1600px' }}
      >
        <div
          ref={trackRef}
          className="flex items-center gap-6 sm:gap-9 lg:gap-12 xl:gap-14 px-[9vw] sm:px-[calc((100vw-390px)/2)] lg:px-0 w-max"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {SERVICES_DECK.map((service, index) => (
            <EditorialServiceCard
              key={service.id}
              service={service}
              index={index}
              isActive={index === activeIndex}
              registerRef={registerCardRef}
            />
          ))}
        </div>
      </div>

      {/* Minimal Bottom Progress & Mobile Controls */}
      <div className="relative z-20 flex items-center justify-center gap-4 mt-4 sm:mt-6 px-6">
        <button
          type="button"
          onClick={() => scrollMobile(-1)}
          aria-label="Previous service"
          className="lg:hidden w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white active:scale-95"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="w-44 sm:w-56 h-[3px] rounded-full bg-white/15 overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#0866F5] via-[#18D5E8] to-[#FFC629] transition-transform duration-150 ease-out"
            style={{ transform: 'scaleX(0.16)' }}
          />
        </div>

        <button
          type="button"
          onClick={() => scrollMobile(1)}
          aria-label="Next service"
          className="lg:hidden w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white active:scale-95"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Seamless Cinematic Exit Transition into White Platforms Section */}
      <div
        aria-hidden="true"
        className="svc-cinematic-exit pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white via-white/45 to-transparent opacity-0 z-30"
      />

      {/* Scoped Continuous Luxury Motion Keyframes */}
      <style>{`
        @keyframes svcLevitate {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes svcOrbitA {
          0%, 100% { transform: translate(0, 0) rotate(-4deg); }
          50% { transform: translate(8px, -12px) rotate(6deg); }
        }
        @keyframes svcOrbitB {
          0%, 100% { transform: translate(0, 0) rotate(3deg); }
          50% { transform: translate(-7px, -9px) rotate(-6deg); }
        }
        @keyframes svcOrbitC {
          0%, 100% { transform: translate(0, 0) rotate(-3deg); }
          50% { transform: translate(-8px, 9px) rotate(6deg); }
        }
        @keyframes svcRingSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes svcRingSpinRev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes svcPulsePop {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.18); }
        }
        @keyframes svcBrowserBreathe {
          0%, 100% { width: 235px; }
          50% { width: 205px; }
        }
        @keyframes svcScanline {
          0% { transform: translateX(-140%) skewX(-20deg); }
          100% { transform: translateX(340%) skewX(-20deg); }
        }
        @keyframes svcTileGlow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes svcBarBreathe {
          0%, 100% { transform: scaleY(0.86); }
          50% { transform: scaleY(1.06); }
        }
        @keyframes svcCurveDraw {
          0% { stroke-dashoffset: 380; }
          55%, 100% { stroke-dashoffset: 0; }
        }
        @keyframes svcTypingBar {
          0%, 100% { width: 42%; opacity: 0.6; }
          50% { width: 72%; opacity: 1; }
        }
        @keyframes svcRankFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes svcFlareGlide {
          0% { transform: translateX(-100%) rotate(-12deg); opacity: 0; }
          35% { opacity: 0.85; }
          70%, 100% { transform: translateX(100%) rotate(-12deg); opacity: 0; }
        }

        .svc-levitate { animation: svcLevitate 4.4s ease-in-out infinite; }
        .svc-orbit-a { animation: svcOrbitA 5.2s ease-in-out infinite; }
        .svc-orbit-b { animation: svcOrbitB 5.8s ease-in-out infinite; }
        .svc-orbit-c { animation: svcOrbitC 5.4s ease-in-out infinite; }
        .svc-ring-spin { animation: svcRingSpin 18s linear infinite; }
        .svc-ring-spin-rev { animation: svcRingSpinRev 12s linear infinite; }
        .svc-pulse-pop { animation: svcPulsePop 2s ease-in-out infinite; }
        .svc-browser-breathe { animation: svcBrowserBreathe 5.6s ease-in-out infinite; }
        .svc-scanline { animation: svcScanline 3.4s ease-in-out infinite; }
        .svc-tile-glow { animation: svcTileGlow 2.4s ease-in-out infinite; }
        .svc-bar-breathe { animation: svcBarBreathe 2.8s ease-in-out infinite; }
        .svc-curve-draw { stroke-dasharray: 380; animation: svcCurveDraw 4.2s ease-in-out infinite; }
        .svc-typing-bar { animation: svcTypingBar 3.2s ease-in-out infinite; }
        .svc-rank-float { animation: svcRankFloat 2.8s ease-in-out infinite; }
        .svc-flare-glide { animation: svcFlareGlide 5s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .svc-levitate, .svc-orbit-a, .svc-orbit-b, .svc-orbit-c,
          .svc-ring-spin, .svc-ring-spin-rev, .svc-pulse-pop,
          .svc-browser-breathe, .svc-scanline, .svc-tile-glow,
          .svc-bar-breathe, .svc-curve-draw, .svc-typing-bar,
          .svc-rank-float, .svc-flare-glide {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

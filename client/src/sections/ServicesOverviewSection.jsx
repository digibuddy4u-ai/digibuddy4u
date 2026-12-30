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

gsap.registerPlugin(ScrollTrigger);

// Exactly six flagship service categories with full-bleed luxury 3D editorial artwork
const SERVICES_DECK = [
  {
    id: 'social-media-marketing',
    slug: 'social-media-marketing',
    image: '/images/services/svc-social.webp',
    icon: Share2,
    title: 'Social Media Marketing',
    summary: 'Consistent reels, curated feeds, and storytelling that turn attention into loyal buyers.',
    ambient: 'rgba(24, 213, 232, 0.28)',
    accent: '#18D5E8',
    border: 'rgba(24, 213, 232, 0.4)',
    restTilt: -4,
  },
  {
    id: 'website-development',
    slug: 'website-development',
    image: '/images/services/svc-website.webp',
    icon: Layout,
    title: 'Website Development',
    summary: 'Fast, responsive, luxury web experiences engineered to convert visitors into enquiries.',
    ambient: 'rgba(8, 102, 245, 0.34)',
    accent: '#38BDF8',
    border: 'rgba(56, 189, 248, 0.4)',
    restTilt: 3.5,
  },
  {
    id: 'performance-marketing',
    slug: 'performance-marketing',
    image: '/images/services/svc-performance.webp',
    icon: TrendingUp,
    title: 'Performance Marketing',
    summary: 'Precision Meta and Google Ads crafted for high-intent leads and measurable growth.',
    ambient: 'rgba(255, 198, 41, 0.26)',
    accent: '#FFC629',
    border: 'rgba(255, 198, 41, 0.4)',
    restTilt: -3,
  },
  {
    id: 'seo-online-presence',
    slug: 'seo-online-presence',
    image: '/images/services/svc-seo.webp',
    icon: Search,
    title: 'SEO & Local SEO',
    summary: 'Search authority and Google Maps visibility that keep your brand on page one.',
    ambient: 'rgba(52, 211, 153, 0.26)',
    accent: '#34D399',
    border: 'rgba(52, 211, 153, 0.4)',
    restTilt: 4,
  },
  {
    id: 'video-production-content-creation',
    slug: 'video-production-content-creation',
    image: '/images/services/svc-creative-ai.webp',
    icon: Video,
    title: 'Creative & AI Production',
    summary: 'Cinema-grade shoots fused with AI video reels, motion graphics, and bold visual identity.',
    ambient: 'rgba(167, 139, 250, 0.3)',
    accent: '#C084FC',
    border: 'rgba(192, 132, 252, 0.4)',
    restTilt: -3.5,
  },
  {
    id: 'custom-software-development',
    slug: 'custom-software-development',
    image: '/images/services/svc-software.webp',
    icon: Cpu,
    title: 'Software & App Development',
    summary: 'Custom web platforms, mobile apps, and smart automations built to scale your operations.',
    ambient: 'rgba(24, 213, 232, 0.3)',
    accent: '#18D5E8',
    border: 'rgba(24, 213, 232, 0.4)',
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
        glowRef.current.style.background = `radial-gradient(380px circle at ${x}px ${y}px, ${service.ambient}, transparent 68%)`;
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
      className="svc-deck-card flex-shrink-0 w-[82vw] xs:w-[76vw] sm:w-[390px] lg:w-[415px] xl:w-[445px] h-[500px] sm:h-[530px] xl:h-[565px] snap-center will-change-transform"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <Link
        to={`/services/${service.slug}`}
        ref={innerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex flex-col justify-between h-full w-full rounded-[32px] p-6 sm:p-8 overflow-hidden bg-[#050C1F] transition-[transform,box-shadow,border-color] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        style={{
          border: `1px solid ${isActive ? service.border : 'rgba(255,255,255,0.14)'}`,
          boxShadow: isActive
            ? `0 40px 95px -18px rgba(0,0,0,0.95), 0 0 70px -18px ${service.ambient}, inset 0 1px 0 rgba(255,255,255,0.28)`
            : `0 24px 60px -20px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.12)`,
        }}
      >
        {/* Full-Bleed Luxury 3D Editorial Artwork with Subtle Live Ken Burns Motion */}
        <img
          src={service.image}
          alt={service.title}
          loading={index < 2 ? 'eager' : 'lazy'}
          decoding="async"
          draggable="false"
          className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none transition-transform duration-700 ${
            isActive ? 'svc-ken-burns' : 'scale-105'
          }`}
        />

        {/* Cinematic Gradient Scrim for Razor-Sharp Typography Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(3,7,18,0.42) 0%, rgba(3,7,18,0.06) 36%, rgba(3,7,18,0.52) 68%, rgba(3,7,18,0.94) 100%)',
          }}
        />

        {/* Sweeping Subtle Glass Light Sheen on Active Card */}
        {isActive && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-y-20 w-28 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg] svc-glass-sheen z-10"
          />
        )}

        {/* Dynamic Cursor Spotlight */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-10"
        />

        {/* Subtle Top Edge Light */}
        <div
          className="pointer-events-none absolute top-0 left-10 right-10 h-[1.5px] opacity-85 z-20"
          style={{ background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)` }}
        />

        {/* Top: Clean Iconic White Circle Badge + Arrow */}
        <div className="relative z-20 flex items-center justify-between">
          <div className="w-12 h-12 rounded-full bg-white text-navy-950 flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-5 h-5" />
          </div>
          <span
            className="w-9 h-9 rounded-full border border-white/25 bg-black/30 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-navy-950 transition-all duration-300"
            aria-hidden="true"
          >
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>

        {/* Bottom: Clean Bold Editorial Title & One Concise Sentence */}
        <div className="relative z-20 space-y-2.5 mt-auto">
          <h3 className="font-heading text-2xl sm:text-[1.85rem] xl:text-[2.1rem] font-black uppercase tracking-tight leading-[1.04] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-100/90 leading-relaxed font-medium line-clamp-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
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

      const getCenterX = (index) => {
        const vw = wrapper.clientWidth;
        const card = cards[index];
        if (!card) return 0;
        return vw / 2 - (card.offsetLeft + card.offsetWidth / 2);
      };

      const startX = () => getCenterX(0);
      const endX = () => getCenterX(count - 1);
      const totalDistance = () =>
        Math.max(window.innerHeight * 2.15, Math.abs(startX() - endX()) * 0.92);

      const applyDeckTransforms = (progress) => {
        const activeFloat = progress * (count - 1);
        const roundedIdx = Math.min(count - 1, Math.max(0, Math.round(activeFloat)));
        setActiveIndex((prev) => (prev !== roundedIdx ? roundedIdx : prev));

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${Math.max(0.08, progress)})`;
        }

        cards.forEach((card, i) => {
          const offset = i - activeFloat;
          const absOff = Math.abs(offset);
          const clamped = Math.max(-2.2, Math.min(2.2, offset));

          const rotateZ =
            clamped === 0 ? 0 : clamped * 5 + SERVICES_DECK[i].restTilt * Math.min(absOff, 1);
          const rotateY = Math.max(-24, Math.min(24, clamped * -18));
          const scale = absOff < 0.01 ? 1.06 : Math.max(0.8, 1.06 - absOff * 0.17);
          const yShift = Math.min(36, absOff * absOff * 14);
          const opacity = Math.max(0.32, 1 - absOff * 0.42);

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

      tl.fromTo(track, { x: startX }, { x: endX, ease: 'none', duration: 1 });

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

  // Track active card on mobile/tablet swipe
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
      {/* Cinematic Flowing Aurora Ribbon Backdrop (brand-matched electric blue, cyan, violet & amber) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[20%] left-[-10%] w-[120%] h-[70%] opacity-60 blur-[95px] svc-aurora-drift"
        style={{
          background:
            'radial-gradient(ellipse at 28% 45%, rgba(8, 102, 245, 0.55) 0%, transparent 55%), radial-gradient(ellipse at 72% 40%, rgba(124, 58, 237, 0.48) 0%, transparent 55%), radial-gradient(ellipse at 50% 60%, rgba(24, 213, 232, 0.28) 0%, transparent 50%)',
        }}
      />
      {/* Dynamic Center Spotlight shifting smoothly to active card's signature accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[860px] h-[560px] rounded-full blur-[160px] transition-all duration-700"
        style={{ background: activeService.ambient }}
      />
      {/* Subtle Blueprint Dot Grid for Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_35%,transparent_100%)]"
      />
      {/* Soft Edge Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_32%,#03060F_95%)]"
      />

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

      {/* Scoped Luxury Motion Keyframes */}
      <style>{`
        @keyframes svcKenBurns {
          0% { transform: scale(1.03) translate3d(0, 0, 0); }
          50% { transform: scale(1.11) translate3d(-1.5%, -1.5%, 0); }
          100% { transform: scale(1.03) translate3d(0, 0, 0); }
        }
        @keyframes svcGlassSheen {
          0% { transform: translateX(-180%) skewX(-20deg); opacity: 0; }
          30% { opacity: 0.7; }
          65%, 100% { transform: translateX(360%) skewX(-20deg); opacity: 0; }
        }
        @keyframes svcAuroraDrift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(3%, 4%, 0) scale(1.08); }
        }

        .svc-ken-burns { animation: svcKenBurns 11s ease-in-out infinite; }
        .svc-glass-sheen { animation: svcGlassSheen 5.5s ease-in-out infinite; }
        .svc-aurora-drift { animation: svcAuroraDrift 12s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .svc-ken-burns, .svc-glass-sheen, .svc-aurora-drift {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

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
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';
import ServiceCardVisual from '../components/services/ServiceCardVisuals';

gsap.registerPlugin(ScrollTrigger);

// Exactly six flagship service cards matching DigiBuddy4U brand colors
const SERVICES_SHOWCASE = [
  {
    id: 'social-media-marketing',
    number: '01',
    slug: 'social-media-marketing',
    visualType: 'social',
    icon: Share2,
    category: 'Brand Growth & Content',
    title: 'Social Media Marketing',
    headline: 'Turn Scrollers Into Loyal Brand Fans.',
    description:
      'Strategic monthly content calendars, scroll-stopping reels, curated Instagram feeds, and community management designed to build familiarity and drive warm enquiries.',
    deliverables: [
      'Instagram & Facebook Monthly Strategy',
      'Scroll-Stopping Reels & Story Cadence',
      'Branded Carousels & Graphic Systems',
      'DM Management & Lead Routing',
    ],
    gradient: 'linear-gradient(135deg, #07193B 0%, #0A2E6E 55%, #174199 100%)',
    accent: '#18D5E8',
    glow: 'rgba(24, 213, 232, 0.35)',
    border: 'rgba(24, 213, 232, 0.32)',
  },
  {
    id: 'website-development',
    number: '02',
    slug: 'website-development',
    visualType: 'website',
    icon: Layout,
    category: 'Modern Web Engineering',
    title: 'Website Development',
    headline: 'High-Speed Websites Built To Convert.',
    description:
      'Responsive, mobile-first business websites engineered with clean React & Tailwind architecture, fast Core Web Vitals, SEO structure, and direct WhatsApp lead flows.',
    deliverables: [
      'Responsive Desktop, Tablet & Mobile UI',
      'Blazing-Fast Performance & Clean Code',
      'SEO-Ready Architecture & Metadata',
      'Direct WhatsApp & Enquiry Funnels',
    ],
    gradient: 'linear-gradient(135deg, #05182B 0%, #083B66 55%, #0369A1 100%)',
    accent: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.35)',
    border: 'rgba(56, 189, 248, 0.32)',
  },
  {
    id: 'performance-marketing',
    number: '03',
    slug: 'performance-marketing',
    visualType: 'performance',
    icon: TrendingUp,
    category: 'Paid Ads & Acquisition',
    title: 'Performance Marketing',
    headline: 'Scalable Meta & Google Ads That Perform.',
    description:
      'Data-backed paid social and search campaigns across Instagram, Facebook, and Google. Precision audience targeting, retargeting funnels, and transparent ROAS tracking.',
    deliverables: [
      'Meta Ads (Instagram & Facebook)',
      'Google Search & Intent PPC Ads',
      'Retargeting & Conversion Funnels',
      'Transparent CPL & Spend Reporting',
    ],
    gradient: 'linear-gradient(135deg, #071A38 0%, #0D3575 55%, #1E40AF 100%)',
    accent: '#FFC629',
    glow: 'rgba(255, 198, 41, 0.32)',
    border: 'rgba(255, 198, 41, 0.34)',
  },
  {
    id: 'seo-online-presence',
    number: '04',
    slug: 'seo-online-presence',
    visualType: 'seo',
    icon: Search,
    category: 'Organic & Maps Discovery',
    title: 'SEO & Local SEO',
    headline: 'Own Page One & Google Maps Locally.',
    description:
      'Technical SEO audits, keyword-focused content optimization, and Google Business Profile management engineered to capture high-intent searches across Ahmedabad & India.',
    deliverables: [
      'Technical & On-Page SEO Optimization',
      'Google Business Profile & Maps Ranking',
      'Local Keyword & Citation Strategy',
      'Search Visibility & Growth Audits',
    ],
    gradient: 'linear-gradient(135deg, #041926 0%, #074454 55%, #0F766E 100%)',
    accent: '#34D399',
    glow: 'rgba(52, 211, 153, 0.34)',
    border: 'rgba(52, 211, 153, 0.32)',
  },
  {
    id: 'video-production-content-creation',
    number: '05',
    slug: 'video-production-content-creation',
    visualType: 'creative-ai',
    icon: Video,
    category: 'Studio & AI Creativity',
    title: 'Creative & AI Production',
    headline: 'Cinema Reels Meets AI Video Storytelling.',
    description:
      'From on-site camera shoots and brand identity systems to high-retention AI video reels, kinetic captions, and scriptwriting crafted to stand out in crowded feeds.',
    deliverables: [
      'AI Video Reels & Kinetic Editing',
      'Commercial & Product Shoots',
      'Logo Design & Visual Identity',
      'Scriptwriting, Hooks & Voiceovers',
    ],
    gradient: 'linear-gradient(135deg, #0B1033 0%, #1E1B5E 55%, #1D4ED8 100%)',
    accent: '#A78BFA',
    glow: 'rgba(167, 139, 250, 0.35)',
    border: 'rgba(167, 139, 250, 0.32)',
  },
  {
    id: 'custom-software-development',
    number: '06',
    slug: 'custom-software-development',
    visualType: 'software',
    icon: Cpu,
    category: 'Custom Apps & Automation',
    title: 'Software & App Development',
    headline: 'Bespoke Apps & Digital Business Systems.',
    description:
      'Custom web applications, Android/iOS mobile apps, CRM dashboards, and workflow automations tailored to eliminate manual work and scale daily operations cleanly.',
    deliverables: [
      'Custom Web Apps & Admin Dashboards',
      'Android & iOS Mobile Applications',
      'CRM, Billing & Lead Automation',
      'Secure APIs & Cloud Infrastructure',
    ],
    gradient: 'linear-gradient(135deg, #040E24 0%, #0A2952 55%, #0866F5 100%)',
    accent: '#18D5E8',
    glow: 'rgba(8, 102, 245, 0.4)',
    border: 'rgba(24, 213, 232, 0.35)',
  },
];

/**
 * Interactive 3D Tilt Service Card with Dynamic Cursor Spotlight Glow
 */
function ServiceCard3D({ service, index, total, registerRef }) {
  const innerRef = useRef(null);
  const glowRef = useRef(null);
  const Icon = service.icon;

  const handleMouseMove = useCallback((e) => {
    const el = innerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 6.5;
    const rotateX = -((y - centerY) / centerY) * 5.5;

    el.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(420px circle at ${x}px ${y}px, ${service.glow}, transparent 65%)`;
    }
  }, [service.glow]);

  const handleMouseLeave = useCallback(() => {
    const el = innerRef.current;
    if (el) {
      el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  }, []);

  return (
    <article
      ref={(el) => registerRef(el, index)}
      className="svc-h-card flex-shrink-0 w-[86vw] xs:w-[82vw] sm:w-[70vw] md:w-[62vw] lg:w-[760px] xl:w-[860px] 2xl:w-[920px] snap-center will-change-transform"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        ref={innerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full min-h-[500px] sm:min-h-[520px] lg:h-[min(66vh,540px)] rounded-[28px] sm:rounded-[36px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-hidden transition-[transform,box-shadow,border-color] duration-300 ease-out"
        style={{
          backgroundImage: service.gradient,
          border: `1px solid ${service.border}`,
          boxShadow: `0 30px 80px -20px rgba(2, 6, 23, 0.85), inset 0 1px 0 rgba(255,255,255,0.16)`,
        }}
      >
        {/* Dynamic Cursor-Tracking Spotlight Glow */}
        <div
          ref={glowRef}
          className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300 rounded-[inherit] z-0"
        />

        {/* Giant Watermark Background Number with Parallax Class */}
        <div
          aria-hidden="true"
          className="svc-parallax-num absolute -bottom-10 right-4 sm:right-8 text-[9rem] sm:text-[13rem] lg:text-[15rem] font-black font-mono leading-none text-transparent select-none pointer-events-none opacity-25 z-0"
          style={{ WebkitTextStroke: `2px ${service.accent}` }}
        >
          {service.number}
        </div>

        {/* Top Accent Edge Beam */}
        <div
          className="absolute top-0 left-10 right-10 h-[2px] rounded-full opacity-70 group-hover:opacity-100 transition-opacity z-10"
          style={{
            background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)`,
          }}
        />

        {/* Two-Column Card Body */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center flex-1">
          {/* Left: Service Copy & Deliverables */}
          <div className="lg:col-span-7 flex flex-col h-full justify-between space-y-4">
            <div className="space-y-3 sm:space-y-4">
              {/* Top Meta Badge */}
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center border border-white/20 bg-white/10 backdrop-blur-md shadow-inner flex-shrink-0"
                    style={{ color: service.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span
                      className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.18em] block"
                      style={{ color: service.accent }}
                    >
                      {service.category}
                    </span>
                    <span className="text-xs font-bold text-white/90">
                      {service.number} / {String(total).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Service Title */}
              <h3 className="font-heading text-2xl sm:text-3xl lg:text-[2.45rem] xl:text-[2.7rem] font-black text-white tracking-tight leading-[1.08]">
                {service.title}
              </h3>

              {/* Punchy Headline */}
              <p
                className="text-sm sm:text-base font-heading font-bold tracking-tight"
                style={{ color: service.accent }}
              >
                {service.headline}
              </p>

              {/* Supporting Description */}
              <p className="text-xs sm:text-sm lg:text-[15px] text-slate-200/90 leading-relaxed max-w-xl font-medium">
                {service.description}
              </p>
            </div>

            {/* 4 Key Deliverables Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.07] border border-white/10 text-xs text-slate-100 font-medium backdrop-blur-xs hover:bg-white/[0.12] transition-colors"
                >
                  <CheckCircle2
                    className="w-3.5 h-3.5 flex-shrink-0"
                    style={{ color: service.accent }}
                  />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dedicated Animated Service Visual Panel */}
          <div className="lg:col-span-5 h-full flex items-center svc-parallax-visual">
            <ServiceCardVisual type={service.visualType} />
          </div>
        </div>

        {/* Bottom CTA Row */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-navy-950 hover:bg-amber-300 font-heading font-extrabold text-xs sm:text-sm shadow-lg transition-all duration-200 hover:scale-[1.03] active:scale-95"
          >
            <span>Explore {service.title}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white/80 hover:text-white transition-colors"
          >
            <span>All Services</span>
            <ArrowUpRight className="w-3.5 h-3.5" style={{ color: service.accent }} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ServicesOverviewSection() {
  const { settings } = useSiteSettings();
  const sectionRef = useRef(null);
  const trackWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const registerCardRef = useCallback((el, idx) => {
    cardRefs.current[idx] = el;
  }, []);

  // GSAP ScrollTrigger Pinned 3D Horizontal Showcase (Desktop >= 1024px)
  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = trackWrapperRef.current;
    const track = trackRef.current;
    if (!section || !wrapper || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = cardRefs.current.filter(Boolean);
      const getScrollAmount = () => Math.max(0, track.scrollWidth - wrapper.clientWidth + 48);

      // Horizontal glide timeline linked 1:1 to vertical scroll
      const horizontalTween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(getScrollAmount() * 1.18, window.innerHeight * 2.4)}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, progress)})`;
            }
            const nextIdx = Math.min(
              SERVICES_SHOWCASE.length - 1,
              Math.floor(progress * SERVICES_SHOWCASE.length)
            );
            setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));

            // Subtle velocity/position-based 3D perspective twist & staggered wave per card
            cards.forEach((card, i) => {
              const cardCenter = (i + 0.5) / SERVICES_SHOWCASE.length;
              const dist = progress - cardCenter;
              const clamped = Math.max(-1, Math.min(1, dist * 2.2));
              const rotY = clamped * -11;
              const scale = 1 - Math.abs(clamped) * 0.055;
              const yShift = Math.sin(clamped * Math.PI) * 14;
              const opacity = 1 - Math.abs(clamped) * 0.22;

              gsap.set(card, {
                rotateY: rotY,
                scale,
                y: yShift,
                opacity: Math.max(0.72, opacity),
                transformPerspective: 1600,
              });

              const numEl = card.querySelector('.svc-parallax-num');
              if (numEl) {
                gsap.set(numEl, { x: clamped * -36 });
              }
              const visEl = card.querySelector('.svc-parallax-visual');
              if (visEl) {
                gsap.set(visEl, { x: clamped * -18 });
              }
            });
          },
        },
      });

      // Cinematic unpin exit transition veil fading into the white section below
      const exitVeil = section.querySelector('.svc-exit-veil');
      if (exitVeil) {
        gsap.fromTo(
          exitVeil,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'power2.in',
            scrollTrigger: {
              trigger: section,
              start: () => `top+=${Math.max(getScrollAmount() * 0.96, window.innerHeight * 1.9)} top`,
              end: () => `top+=${Math.max(getScrollAmount() * 1.18, window.innerHeight * 2.4)} top`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      return () => {
        horizontalTween.scrollTrigger?.kill();
        horizontalTween.kill();
        cards.forEach((c) => gsap.set(c, { clearProps: 'transform,opacity' }));
      };
    });

    return () => mm.revert();
  }, []);

  // Track active swipeable card on mobile/tablet (< 1024px)
  useEffect(() => {
    const wrapper = trackWrapperRef.current;
    if (!wrapper) return;

    const handleScroll = () => {
      if (window.innerWidth >= 1024) return;
      const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
      if (maxScroll <= 0) return;
      const ratio = wrapper.scrollLeft / maxScroll;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.12, ratio)})`;
      }
      const idx = Math.min(
        SERVICES_SHOWCASE.length - 1,
        Math.round(ratio * (SERVICES_SHOWCASE.length - 1))
      );
      setActiveIndex(idx);
    };

    wrapper.addEventListener('scroll', handleScroll, { passive: true });
    return () => wrapper.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollMobileCard = (dir) => {
    const wrapper = trackWrapperRef.current;
    if (!wrapper) return;
    const step = wrapper.clientWidth * 0.85;
    wrapper.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  if (settings?.servicesSettings?.showMainServicesSection === false) {
    return null;
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Our Core Services 3D Showcase"
      className="relative w-full bg-[#030711] text-white overflow-hidden lg:h-screen lg:flex lg:flex-col lg:justify-center py-16 sm:py-20 lg:py-0 border-t border-white/5"
    >
      {/* Ambient Brand Glows */}
      <div className="absolute top-[-12%] left-[12%] w-[460px] h-[460px] bg-[#0866F5]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-12%] right-[10%] w-[440px] h-[440px] bg-[#18D5E8]/14 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_55%,transparent_100%)] pointer-events-none" />

      {/* Top Section Header Bar */}
      <div className="site-container relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8 lg:mb-7 pt-2 lg:pt-14">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-cyan-300 text-[11px] font-mono font-bold uppercase tracking-[0.18em] mb-3 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Our Core Services</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight leading-[1.08]">
            Capabilities Engineered for{' '}
            <span className="bg-gradient-to-r from-[#18D5E8] via-[#0866F5] to-[#FFC629] bg-clip-text text-transparent">
              Digital Growth
            </span>
          </h2>
        </div>

        {/* Live Counter + Scroll Hint */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-slate-300 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5 backdrop-blur-xs">
            <span className="w-2 h-2 rounded-full bg-[#18D5E8] animate-pulse" />
            <span>Scroll to explore</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#FFC629]" />
          </div>

          <div className="flex items-center gap-2">
            <span
              className="text-3xl sm:text-4xl lg:text-5xl font-mono font-light text-transparent leading-none"
              style={{
                WebkitTextStroke: '1.8px #18D5E8',
                textShadow: '0 0 28px rgba(24, 213, 232, 0.35)',
              }}
            >
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-xs font-mono text-slate-400 font-bold">
              / {String(SERVICES_SHOWCASE.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal 3D Card Track Wrapper */}
      <div
        ref={trackWrapperRef}
        className="relative z-10 w-full overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] py-3 sm:py-4"
        style={{ perspective: '1600px' }}
      >
        <div
          ref={trackRef}
          className="flex items-stretch gap-5 sm:gap-7 lg:gap-9 px-4 sm:px-8 lg:px-[calc((100vw-min(92vw,1600px))/2)] pr-8 lg:pr-24 w-max"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {SERVICES_SHOWCASE.map((service, index) => (
            <ServiceCard3D
              key={service.id}
              service={service}
              index={index}
              total={SERVICES_SHOWCASE.length}
              registerRef={registerCardRef}
            />
          ))}
        </div>
      </div>

      {/* Bottom Progress Bar + Quick Indicators + Mobile Swipe Buttons */}
      <div className="site-container relative z-20 mt-6 sm:mt-8 lg:mt-6 flex items-center justify-between gap-4">
        {/* Progress Track */}
        <div className="flex-1 flex items-center gap-3 max-w-md">
          <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#0866F5] via-[#18D5E8] to-[#FFC629] transition-transform duration-150 ease-out"
              style={{ transform: 'scaleX(0.16)' }}
            />
          </div>
          <span className="text-[11px] font-mono text-slate-300 font-semibold hidden sm:inline whitespace-nowrap">
            {SERVICES_SHOWCASE[activeIndex]?.title}
          </span>
        </div>

        {/* Dot Indicators */}
        <div className="hidden md:flex items-center gap-1.5">
          {SERVICES_SHOWCASE.map((s, idx) => (
            <span
              key={s.id}
              title={s.title}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-7 bg-gradient-to-r from-[#18D5E8] to-[#FFC629]'
                  : 'w-1.5 bg-white/25'
              }`}
            />
          ))}
        </div>

        {/* Mobile Arrow Buttons */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => scrollMobileCard(-1)}
            aria-label="Previous service card"
            className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollMobileCard(1)}
            aria-label="Next service card"
            className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cinematic Unpin Transition Veil blending cleanly into the White Platforms section below */}
      <div
        aria-hidden="true"
        className="svc-exit-veil pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-white via-white/35 to-transparent opacity-0 lg:opacity-0 z-30"
      />
      {/* Crisp Bottom Curve Accent into PlatformsTechnologiesSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-4 sm:h-6 bg-gradient-to-t from-white/10 to-transparent z-10"
      />

      {/* Scoped Card Visual Keyframe Animations (Respects prefers-reduced-motion) */}
      <style>{`
        @keyframes svcFloatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes svcFloatFast {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes svcOrbit1 {
          0%, 100% { transform: translate(0, 0) rotate(-4deg); }
          50% { transform: translate(6px, -10px) rotate(5deg); }
        }
        @keyframes svcOrbit2 {
          0%, 100% { transform: translate(0, 0) rotate(3deg); }
          50% { transform: translate(-5px, -8px) rotate(-6deg); }
        }
        @keyframes svcOrbit3 {
          0%, 100% { transform: translate(0, 0) rotate(-3deg); }
          50% { transform: translate(-7px, 7px) rotate(6deg); }
        }
        @keyframes svcHeartPop {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.22); }
        }
        @keyframes svcBrowserMorph {
          0%, 100% { max-width: 300px; }
          45% { max-width: 245px; }
          72% { max-width: 195px; }
        }
        @keyframes svcShimmer {
          0%, 100% { opacity: 0.65; }
          50% { opacity: 1; }
        }
        @keyframes svcDeviceCycle {
          0%, 100% { border-color: rgba(255,255,255,0.15); background: rgba(255,255,255,0.08); }
          33% { border-color: rgba(24,213,232,0.75); background: rgba(24,213,232,0.22); }
        }
        @keyframes svcBarRise {
          0%, 100% { transform: scaleY(0.88); }
          50% { transform: scaleY(1.06); }
        }
        @keyframes svcLineDraw {
          0% { stroke-dashoffset: 380; }
          55%, 100% { stroke-dashoffset: 0; }
        }
        @keyframes svcRankClimb {
          0%, 100% { transform: translateY(0px); box-shadow: 0 8px 24px rgba(52,211,153,0.15); }
          50% { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(52,211,153,0.32); }
        }
        @keyframes svcLensSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes svcLensSpinRev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes svcFlareSweep {
          0% { transform: translateX(-160%) skewX(-20deg); opacity: 0; }
          25% { opacity: 0.9; }
          60%, 100% { transform: translateX(260%) skewX(-20deg); opacity: 0; }
        }
        @keyframes svcAiDot {
          0%, 100% { transform: scale(0.85) translateY(0); opacity: 0.55; }
          50% { transform: scale(1.35) translateY(-8px); opacity: 1; }
        }

        .svc-float-slow { animation: svcFloatSlow 4.2s ease-in-out infinite; }
        .svc-float-fast { animation: svcFloatFast 2.9s ease-in-out infinite; }
        .svc-orbit-1 { animation: svcOrbit1 4.6s ease-in-out infinite; }
        .svc-orbit-2 { animation: svcOrbit2 5.1s ease-in-out infinite; }
        .svc-orbit-3 { animation: svcOrbit3 4.8s ease-in-out infinite; }
        .svc-heart-pop { animation: svcHeartPop 1.8s ease-in-out infinite; }
        .svc-browser-morph { animation: svcBrowserMorph 6s ease-in-out infinite; }
        .svc-shimmer { animation: svcShimmer 2.4s ease-in-out infinite; }
        .svc-device-cycle { animation: svcDeviceCycle 2.7s ease-in-out infinite; }
        .svc-bar-rise { animation: svcBarRise 2.6s ease-in-out infinite; }
        .svc-line-draw { stroke-dasharray: 380; animation: svcLineDraw 4.2s ease-in-out infinite; }
        .svc-rank-climb { animation: svcRankClimb 2.8s ease-in-out infinite; }
        .svc-lens-spin-slow { animation: svcLensSpin 14s linear infinite; }
        .svc-lens-spin-rev { animation: svcLensSpinRev 9s linear infinite; }
        .svc-flare-sweep { animation: svcFlareSweep 4.8s ease-in-out infinite; }
        .svc-ai-dot { animation: svcAiDot 2.6s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .svc-float-slow, .svc-float-fast, .svc-orbit-1, .svc-orbit-2, .svc-orbit-3,
          .svc-heart-pop, .svc-browser-morph, .svc-shimmer, .svc-device-cycle,
          .svc-bar-rise, .svc-line-draw, .svc-rank-climb, .svc-lens-spin-slow,
          .svc-lens-spin-rev, .svc-flare-sweep, .svc-ai-dot {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

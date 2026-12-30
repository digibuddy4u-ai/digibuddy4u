import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load the preserved interactive glossy 3D Digital Services Cube
const HeroServicesCube3D = lazy(() => import('../components/hero/HeroServicesCube3D'));

const LEFT_SERVICES = [
  {
    label: 'SOCIAL MEDIA',
    route: '/services/social-media-marketing',
    blockId: 'instagram',
    tone: 'navy',
  },
  {
    label: 'META ADS',
    route: '/services/performance-marketing',
    blockId: 'meta',
    tone: 'blue',
  },
  {
    label: 'SEO & BRANDING',
    route: '/services/seo-online-presence',
    blockId: 'google',
    tone: 'navy',
  },
];

const RIGHT_SERVICES = [
  {
    label: 'WEBSITES',
    route: '/services/website-development',
    blockId: 'web',
    tone: 'blue',
  },
  {
    label: 'MOBILE APPS',
    route: '/services/mobile-app-development',
    blockId: 'youtube',
    tone: 'navy',
  },
  {
    label: 'AI & SOFTWARE',
    route: '/services/ai-business-automation',
    blockId: 'software',
    tone: 'blue',
  },
];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const explodeStateRef = useRef({ value: 0 });
  const magneticBtnRef = useRef(null);
  const magneticInnerRef = useRef(null);
  const [activeBlockId, setActiveBlockId] = useState(null);

  // Scroll-driven cube separation into the next section (zero React re-renders)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.45,
        onUpdate: (self) => {
          explodeStateRef.current.value = self.progress;
        },
      });
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      explodeStateRef.current.value = 0;
    });

    return () => mm.revert();
  }, []);

  // Magnetic hover pull for primary Start Your Project button
  useEffect(() => {
    const btn = magneticBtnRef.current;
    const inner = magneticInnerRef.current;
    if (!btn || !inner) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (prefersReduced || !hasFinePointer) return;

    const bx = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
    const by = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
    const ix = gsap.quickTo(inner, 'x', { duration: 0.35, ease: 'power3.out' });
    const iy = gsap.quickTo(inner, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const rx = e.clientX - (rect.left + rect.width / 2);
      const ry = e.clientY - (rect.top + rect.height / 2);
      bx(rx * 0.24);
      by(ry * 0.24);
      ix(rx * 0.12);
      iy(ry * 0.12);
    };
    const onLeave = () => {
      bx(0);
      by(0);
      ix(0);
      iy(0);
    };

    btn.addEventListener('pointermove', onMove);
    btn.addEventListener('pointerleave', onLeave);
    return () => {
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const renderEditorialLink = (item, side, idx) => {
    const isActive = activeBlockId === item.blockId;
    const isLeft = side === 'left';
    const baseColor = item.tone === 'blue' ? 'text-primary' : 'text-navy-950';

    return (
      <motion.div
        key={item.label}
        initial={{ opacity: 0, x: isLeft ? -48 : 48 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.65,
          delay: 0.08 + idx * 0.09,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`flex ${isLeft ? 'lg:justify-end' : 'lg:justify-start'}`}
      >
        <Link
          to={item.route}
          onMouseEnter={() => setActiveBlockId(item.blockId)}
          onMouseLeave={() => setActiveBlockId(null)}
          onFocus={() => setActiveBlockId(item.blockId)}
          onBlur={() => setActiveBlockId(null)}
          className={`group relative inline-flex items-center gap-2.5 py-1 transition-all duration-300 ${
            isLeft ? 'flex-row-reverse lg:flex-row text-left lg:text-right' : 'text-left'
          }`}
        >
          {/* Active golden-yellow dot indicator */}
          <span
            aria-hidden="true"
            className={`hidden lg:block w-2.5 h-2.5 rounded-full bg-accent-yellow transition-all duration-300 flex-shrink-0 ${
              isActive
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100'
            } ${isLeft ? 'order-last ml-1' : 'order-first mr-1'}`}
          />

          <span
            className={`font-heading font-black uppercase tracking-[-0.04em] leading-[0.92] whitespace-nowrap transition-all duration-300 text-[1.05rem] xs:text-[1.2rem] sm:text-3xl lg:text-[2.25rem] xl:text-[3.0rem] 2xl:text-[3.55rem] ${
              isActive
                ? 'text-primary scale-[1.03]'
                : `${baseColor} group-hover:text-primary`
            } ${isLeft ? 'origin-right' : 'origin-left'}`}
          >
            {item.label}
          </span>

          {/* Crisp active underline */}
          <span
            aria-hidden="true"
            className={`absolute bottom-0 h-[3px] rounded-full bg-accent-yellow transition-all duration-300 ${
              isLeft ? 'right-0' : 'left-0'
            } ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
          />
        </Link>
      </motion.div>
    );
  };

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="DigiBuddy4U Hero"
        className="relative bg-white text-navy-950 pt-4 pb-6 sm:pt-6 sm:pb-8 lg:pt-5 lg:pb-7 overflow-x-clip"
      >
        {/* Accessible H1 for SEO preserving agency positioning without adding visual clutter */}
        <h1 className="sr-only">
          DigiBuddy4U — Your Digital Growth Partner in Ahmedabad: Social Media Marketing, Meta Ads, SEO &amp; Branding, Websites, Mobile Apps, and AI &amp; Software Solutions.
        </h1>

        <div className="site-container relative z-10">
          {/* ==========================================================
              DESKTOP: 3-ZONE CENTERED EDITORIAL COMPOSITION
              LEFT TYPOGRAPHY  |  CENTER 3D CUBE  |  RIGHT TYPOGRAPHY
              MOBILE: CENTERED 3D CUBE ON TOP + 2-COL TYPOGRAPHY BELOW
             ========================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-2 xl:gap-4">
            {/* LEFT-SIDE OVERSIZED TYPOGRAPHY (Desktop col 1-4) */}
            <div className="hidden lg:flex lg:col-span-4 flex-col justify-center gap-5 xl:gap-7 pr-2">
              {LEFT_SERVICES.map((item, idx) => renderEditorialLink(item, 'left', idx))}
            </div>

            {/* EXACT CENTER: INTERACTIVE GLOSSY 3D DIGITAL SERVICES CUBE (Desktop col 5-8) */}
            <div className="lg:col-span-4 flex items-center justify-center w-full relative z-10">
              <div className="w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[480px] xl:max-w-[520px] mx-auto">
                <Suspense
                  fallback={
                    <div className="w-full h-[300px] sm:h-[380px] lg:h-[460px] flex items-center justify-center">
                      <div className="w-44 h-44 rounded-3xl bg-slate-100 animate-pulse" />
                    </div>
                  }
                >
                  <HeroServicesCube3D
                    explodeStateRef={explodeStateRef}
                    activeBlockId={activeBlockId}
                    onBlockHover={setActiveBlockId}
                  />
                </Suspense>
              </div>
            </div>

            {/* RIGHT-SIDE OVERSIZED TYPOGRAPHY (Desktop col 9-12) */}
            <div className="hidden lg:flex lg:col-span-4 flex-col justify-center gap-5 xl:gap-7 pl-2">
              {RIGHT_SERVICES.map((item, idx) => renderEditorialLink(item, 'right', idx))}
            </div>

            {/* MOBILE & TABLET TYPOGRAPHY GRID (Below Centered Cube) */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 lg:hidden pt-1 pb-2 border-y border-slate-100 py-4">
              <div className="flex flex-col gap-2.5">
                {LEFT_SERVICES.map((item, idx) => renderEditorialLink(item, 'right', idx))}
              </div>
              <div className="flex flex-col gap-2.5">
                {RIGHT_SERVICES.map((item, idx) => renderEditorialLink(item, 'right', idx))}
              </div>
            </div>
          </div>

          {/* BOTTOM CENTER — TAGLINE & PROMINENT CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 sm:mt-5 lg:mt-4 flex flex-col items-center text-center gap-4"
          >
            <p className="inline-flex items-center gap-2.5 text-sm sm:text-base lg:text-lg font-heading font-bold tracking-[0.04em] text-navy-900">
              <span className="w-2 h-2 rounded-full bg-accent-yellow" aria-hidden="true" />
              <span>Your Digital Growth Partner</span>
              <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
            </p>

            <Link
              ref={magneticBtnRef}
              to="/contact"
              className="group inline-flex items-center gap-3 bg-navy-900 hover:bg-primary text-white pl-7 pr-2.5 py-2.5 rounded-full font-heading font-bold text-sm sm:text-base transition-colors duration-300 shadow-[0_14px_32px_-10px_rgba(7,26,56,0.42)] hover:shadow-[0_18px_36px_-10px_rgba(8,102,245,0.48)] will-change-transform"
            >
              <span
                ref={magneticInnerRef}
                className="inline-flex items-center gap-3 will-change-transform"
              >
                <span>Start Your Project</span>
                <span className="w-9 h-9 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Subtle Crisp Blue Marquee Ribbon leading cleanly into next section */}
      <div className="overflow-hidden py-3 bg-white" aria-hidden="true">
        <div className="bg-primary text-white -rotate-1 -mx-8 py-2.5 sm:py-3 overflow-hidden shadow-sm">
          <div className="flex w-max animate-[ribbonScroll_32s_linear_infinite] will-change-transform transform-gpu">
            {Array.from({ length: 4 }).map((_, blockIdx) => (
              <div key={blockIdx} className="flex items-center gap-8 sm:gap-12 pl-8 sm:pl-12">
                <span className="flex items-center gap-8 sm:gap-12 whitespace-nowrap uppercase font-heading font-extrabold text-base sm:text-xl tracking-wide">
                  <span>Social Media</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span className="stroke-text">Meta Ads</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span>SEO &amp; Branding</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span className="stroke-text">Websites</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span>Mobile Apps</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span className="stroke-text">AI &amp; Software</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ribbonScroll {
          to { transform: translateX(-50%); }
        }
        .stroke-text {
          color: transparent;
          -webkit-text-stroke: 1.4px #FFFFFF;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[ribbonScroll_32s_linear_infinite\\] {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </>
  );
}

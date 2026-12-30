import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load interactive 3D cube so kinetic headline paints immediately
const HeroServicesCube3D = lazy(() => import('../components/hero/HeroServicesCube3D'));

const HEADLINE_TOP = ['WE', "DON'T", 'JUST', 'MARKET.'];
const HEADLINE_ACCENT = ['WE', 'BUILD', 'BRANDS'];

const FLOATING_TAGS = [
  {
    label: 'Reels & Video',
    className: 'hidden sm:inline-flex top-8 left-2 lg:-left-2',
    dot: 'bg-accent-yellow',
    delay: 0,
  },
  {
    label: 'Meta & Google Ads',
    className: 'hidden sm:inline-flex top-16 right-2 lg:right-0',
    dot: 'bg-primary',
    delay: 0.6,
  },
  {
    label: 'SEO & Maps',
    className: 'hidden sm:inline-flex bottom-20 left-2 lg:left-0',
    dot: 'bg-cyan-accent',
    delay: 1.1,
  },
  {
    label: 'Web & Software',
    className: 'hidden sm:inline-flex bottom-14 right-3 lg:right-1',
    dot: 'bg-navy-900',
    delay: 1.6,
  },
];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const explodeStateRef = useRef({ value: 0 });
  const magneticBtnRef = useRef(null);
  const magneticInnerRef = useRef(null);

  // Smooth mouse-responsive parallax for background mesh & subtle grid
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 120, damping: 24 });
  const meshX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const meshY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);
  const gridX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const gridY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handleHeroPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // Scroll-driven block separation fed directly to the 3D cube (zero React re-renders)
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

  // Magnetic hover pull for primary CTA button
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
      bx(rx * 0.25);
      by(ry * 0.25);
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

  return (
    <>
      <section
        ref={sectionRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative bg-white text-navy-950 pt-3 pb-4 sm:pt-5 sm:pb-6 lg:pt-3 lg:pb-5 overflow-x-clip"
      >
        {/* Faint Architectural Grid with Edge Fade & Subtle Parallax */}
        <motion.div
          aria-hidden="true"
          style={{
            x: gridX,
            y: gridY,
            backgroundImage:
              'linear-gradient(to right, rgba(7,26,56,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,26,56,0.045) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
            maskImage: 'radial-gradient(ellipse 78% 72% at 62% 50%, #000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 78% 72% at 62% 50%, #000 35%, transparent 100%)',
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Subtle Animated Blue & Golden-Yellow Gradient Mesh Behind the 3D Cube */}
        <motion.div
          aria-hidden="true"
          style={{ x: meshX, y: meshY }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="hero-mesh-blue absolute right-[8%] top-[8%] w-[26rem] h-[26rem] rounded-full bg-primary/[0.09] blur-[95px]" />
          <div className="hero-mesh-yellow absolute right-[20%] bottom-[6%] w-[18rem] h-[18rem] rounded-full bg-accent-yellow/[0.11] blur-[85px]" />
          <div className="absolute right-[3%] bottom-[18%] w-[16rem] h-[16rem] rounded-full bg-cyan-accent/[0.08] blur-[80px]" />
        </motion.div>

        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 xl:gap-8 items-center">
            {/* LEFT COLUMN — Bold Kinetic Typography & Magnetic CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start text-left py-4 sm:py-6 lg:py-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-navy-900/75 mb-4"
              >
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
                </span>
                <span>Creative &amp; Tech Agency &middot; Ahmedabad</span>
              </motion.div>

              {/* Kinetic Word-by-Word Reveal Headline */}
              <h1 className="font-heading font-black uppercase tracking-[-0.04em] leading-[0.98] text-[2.35rem] xs:text-[2.75rem] sm:text-5xl lg:text-[3.45rem] xl:text-[4.15rem] text-navy-950 max-w-2xl">
                <span className="sr-only">
                  We Don&apos;t Just Market. We Build Brands. DigiBuddy4U Digital Marketing Agency in Ahmedabad.
                </span>

                <span aria-hidden="true" className="block">
                  {HEADLINE_TOP.map((word, idx) => (
                    <span
                      key={word}
                      className="inline-block overflow-hidden mr-[0.26em] align-bottom"
                    >
                      <motion.span
                        initial={{ y: '108%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.62,
                          delay: 0.05 + idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>

                <span aria-hidden="true" className="block mt-1">
                  {HEADLINE_ACCENT.map((word, idx) => (
                    <span
                      key={word}
                      className="inline-block overflow-hidden mr-[0.26em] align-bottom"
                    >
                      <motion.span
                        initial={{ y: '108%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.32 + idx * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block text-primary"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                  <span className="inline-block overflow-hidden align-bottom -ml-[0.2em]">
                    <motion.span
                      initial={{ y: '108%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.54,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block text-accent-yellow"
                    >
                      .
                    </motion.span>
                  </span>
                </span>
              </h1>

              {/* Short, Confident Supporting Description */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm sm:text-base lg:text-[17px] text-slate-600 max-w-md mt-4 sm:mt-5 mb-6 leading-relaxed"
              >
                Social media, Meta ads, reels, high-speed websites, and custom software—built in Ahmedabad for brands ready to stand out.
              </motion.p>

              {/* Magnetic Primary CTA + Secondary CTA */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 w-full sm:w-auto"
              >
                <Link
                  ref={magneticBtnRef}
                  to="/contact"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-navy-900 hover:bg-primary text-white pl-6 pr-2.5 py-2.5 rounded-full font-heading font-bold text-sm sm:text-[15px] transition-colors duration-300 shadow-[0_14px_30px_-10px_rgba(7,26,56,0.45)] hover:shadow-[0_18px_36px_-10px_rgba(8,102,245,0.5)] will-change-transform"
                >
                  <span
                    ref={magneticInnerRef}
                    className="inline-flex items-center gap-3 will-change-transform"
                  >
                    <span>Let&apos;s Build Your Brand</span>
                    <span className="w-8 h-8 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                      <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </span>
                  </span>
                </Link>

                <Link
                  to="/portfolio"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-white/90 text-navy-900 hover:text-primary hover:bg-primary-light px-6 py-3 rounded-full font-heading font-bold text-sm sm:text-[15px] border border-slate-200 hover:border-primary/40 transition-all duration-200"
                >
                  Explore Our Work
                </Link>
              </motion.div>
            </div>

            {/* RIGHT COLUMN — Preserved Interactive 3D Cube + Lightweight Floating Labels */}
            <div className="lg:col-span-6 relative w-full flex items-center justify-center">
              {/* Subtle Floating Service Labels */}
              {FLOATING_TAGS.map((tag) => (
                <motion.span
                  key={tag.label}
                  aria-hidden="true"
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 3.8,
                    delay: tag.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`pointer-events-none absolute z-20 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-[0_10px_24px_-10px_rgba(7,26,56,0.16)] text-[11px] font-bold text-navy-900 ${tag.className}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${tag.dot}`} />
                  <span>{tag.label}</span>
                </motion.span>
              ))}

              <div className="w-full max-w-[540px] mx-auto">
                <Suspense
                  fallback={
                    <div className="w-full h-[360px] sm:h-[440px] lg:h-[480px] flex items-center justify-center">
                      <div className="w-48 h-48 rounded-3xl bg-primary-light/60 animate-pulse" />
                    </div>
                  }
                >
                  <HeroServicesCube3D explodeStateRef={explodeStateRef} />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Tilted Animated Marquee Ribbon */}
      <div className="overflow-hidden py-3 sm:py-3.5 bg-white" aria-hidden="true">
        <div className="bg-primary text-white -rotate-1 sm:-rotate-1.5 -mx-8 py-2.5 sm:py-3 overflow-hidden shadow-md">
          <div className="flex w-max animate-[ribbonScroll_32s_linear_infinite] will-change-transform transform-gpu">
            {Array.from({ length: 4 }).map((_, blockIdx) => (
              <div key={blockIdx} className="flex items-center gap-8 sm:gap-12 pl-8 sm:pl-12">
                <span className="flex items-center gap-8 sm:gap-12 whitespace-nowrap uppercase font-heading font-extrabold text-base sm:text-xl tracking-wide">
                  <span>Social Media</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span className="stroke-text">Performance Ads</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span>SEO &amp; Content</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span className="stroke-text">Branding</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span>Websites</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span className="stroke-text">Custom Software</span>
                  <span className="text-[#FFC629] text-sm">&#10022;</span>
                  <span>Mobile Apps</span>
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
        @keyframes heroMeshDrift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-18px, 14px) scale(1.06); }
        }
        .hero-mesh-blue { animation: heroMeshDrift 11s ease-in-out infinite; }
        .hero-mesh-yellow { animation: heroMeshDrift 13s ease-in-out infinite reverse; }
        .stroke-text {
          color: transparent;
          -webkit-text-stroke: 1.4px #FFFFFF;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-mesh-blue,
          .hero-mesh-yellow,
          .animate-\\[ribbonScroll_32s_linear_infinite\\] {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </>
  );
}

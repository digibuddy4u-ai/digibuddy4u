import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Three.js Digital Services Cube so headline LCP paints instantly
const HeroServicesCube3D = lazy(() => import('../components/hero/HeroServicesCube3D'));

// Dynamic typewriter phrases for the hero headline
const HERO_TYPEWRITER_PHRASES = [
  'Deliver Real Results',
  'Build Powerful Brands',
  'Turn Clicks Into Customers',
  'Create Digital Experiences',
  'Drive Business Growth',
  'Make Brands Stand Out',
  'Turn Ideas Into Reality',
  'Grow Your Business',
];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const explodeStateRef = useRef({ value: 0 });

  const [typewriterIndex, setTypewriterIndex] = useState(0);
  const [typewriterText, setTypewriterText] = useState(HERO_TYPEWRITER_PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Reduced motion preference listener
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Typewriter loop
  useEffect(() => {
    if (prefersReducedMotion) {
      setTypewriterText(HERO_TYPEWRITER_PHRASES[0]);
      return;
    }

    const currentPhrase = HERO_TYPEWRITER_PHRASES[typewriterIndex];
    let timeoutId;

    if (!isDeleting) {
      if (typewriterText.length < currentPhrase.length) {
        timeoutId = setTimeout(() => {
          setTypewriterText(currentPhrase.slice(0, typewriterText.length + 1));
        }, 70);
      } else {
        timeoutId = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else if (typewriterText.length > 0) {
      timeoutId = setTimeout(() => {
        setTypewriterText(currentPhrase.slice(0, typewriterText.length - 1));
      }, 38);
    } else {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setTypewriterIndex((prev) => (prev + 1) % HERO_TYPEWRITER_PHRASES.length);
      }, 300);
    }

    return () => clearTimeout(timeoutId);
  }, [typewriterText, isDeleting, typewriterIndex, prefersReducedMotion]);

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

  return (
    <>
      <section
        ref={sectionRef}
        className="relative bg-white text-navy-950 pt-6 pb-8 sm:pt-10 sm:pb-12 lg:pt-8 lg:pb-10 overflow-x-clip"
      >
        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center lg:min-h-[calc(100vh-156px)] lg:max-h-[760px]">
            {/* LEFT COLUMN — Bold Impactful Typography & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4">
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
                </span>
                <span>Ahmedabad &middot; Gujarat &middot; India</span>
              </div>

              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[3.45rem] xl:text-[4.25rem] font-extrabold font-heading text-navy-950 leading-[1.06] tracking-[-0.035em] max-w-2xl grid break-words">
                {/* Invisible sizers prevent layout shift across all 8 typewriter phrases */}
                {HERO_TYPEWRITER_PHRASES.map((phrase) => (
                  <span
                    key={phrase}
                    className="invisible pointer-events-none select-none col-start-1 row-start-1 text-left break-words"
                    aria-hidden="true"
                  >
                    <span>We </span>
                    <span>{phrase}</span>
                    <span className="inline-block w-[3px] sm:w-[4px] ml-1.5" />
                  </span>
                ))}

                <span className="col-start-1 row-start-1 text-left break-words" aria-hidden="true">
                  <span className="text-navy-950">We </span>
                  <span className="text-primary inline">
                    {typewriterText}
                    {!prefersReducedMotion && (
                      <span
                        className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-primary ml-1.5 align-baseline animate-pulse"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </span>

                <span className="sr-only">
                  DigiBuddy4U Digital Marketing Agency and Website Development Company in Ahmedabad: We Deliver Real Results, Build Powerful Brands, Turn Clicks Into Customers, Create Digital Experiences, Drive Business Growth, Make Brands Stand Out, Turn Ideas Into Reality, and Grow Your Business.
                </span>
              </h1>

              {/* Signature Yellow Accent Bar */}
              <div className="w-24 sm:w-32 h-2 bg-accent-yellow rounded-full mt-4 sm:mt-5" />

              {/* Business Description */}
              <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 max-w-lg mt-4 sm:mt-5 mb-6 sm:mb-7 leading-relaxed">
                As a dedicated digital marketing agency in Ahmedabad, we help brands stand out with strategic social media marketing, Meta ads, creative reels, high-performing websites, and innovative IT solutions.
              </p>

              {/* CTA Action Buttons */}
              <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 sm:gap-3.5 w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-navy-900 hover:bg-primary text-white pl-6 pr-2.5 py-2.5 rounded-full font-heading font-bold text-sm sm:text-base transition-all duration-250 shadow-[0_12px_28px_-10px_rgba(7,26,56,0.45)] hover:shadow-[0_16px_34px_-10px_rgba(8,102,245,0.5)] hover:-translate-y-0.5"
                >
                  <span>Start your project</span>
                  <span className="w-8 h-8 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                </Link>

                <Link
                  to="/services"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-primary hover:bg-primary-light px-6 py-3.5 rounded-full font-heading font-bold text-sm sm:text-base border-2 border-primary/25 hover:border-primary transition-all duration-200 hover:-translate-y-0.5"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN — Large Interactive 3D Modular Digital Services Cube */}
            <div className="lg:col-span-6 w-full flex items-center justify-center">
              <Suspense
                fallback={
                  <div className="w-full h-[330px] sm:h-[400px] lg:h-[460px] flex items-center justify-center">
                    <div className="w-44 h-44 rounded-3xl bg-primary-light/60 animate-pulse" />
                  </div>
                }
              >
                <HeroServicesCube3D explodeStateRef={explodeStateRef} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Tilted Animated Marquee Ribbon */}
      <div className="overflow-hidden py-4 sm:py-5 bg-white" aria-hidden="true">
        <div className="bg-primary text-white -rotate-1 sm:-rotate-1.5 -mx-8 py-3 sm:py-3.5 overflow-hidden shadow-md">
          <div className="flex w-max animate-[ribbonScroll_32s_linear_infinite] will-change-transform transform-gpu">
            {Array.from({ length: 4 }).map((_, blockIdx) => (
              <div key={blockIdx} className="flex items-center gap-8 sm:gap-12 pl-8 sm:pl-12">
                <span className="flex items-center gap-8 sm:gap-12 whitespace-nowrap uppercase font-heading font-extrabold text-lg sm:text-2xl tracking-wide">
                  <span>Social Media</span>
                  <span className="text-[#FFC629] text-base">&#10022;</span>
                  <span className="stroke-text">Performance Ads</span>
                  <span className="text-[#FFC629] text-base">&#10022;</span>
                  <span>SEO &amp; Content</span>
                  <span className="text-[#FFC629] text-base">&#10022;</span>
                  <span className="stroke-text">Branding</span>
                  <span className="text-[#FFC629] text-base">&#10022;</span>
                  <span>Websites</span>
                  <span className="text-[#FFC629] text-base">&#10022;</span>
                  <span className="stroke-text">Custom Software</span>
                  <span className="text-[#FFC629] text-base">&#10022;</span>
                  <span>Mobile Apps</span>
                  <span className="text-[#FFC629] text-base">&#10022;</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ribbonScroll {
          to {
            transform: translateX(-50%);
          }
        }
        .stroke-text {
          color: transparent;
          -webkit-text-stroke: 1.5px #FFFFFF;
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

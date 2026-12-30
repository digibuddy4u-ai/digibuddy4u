import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Compass, Palette, Rocket, ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    step: '01',
    icon: Search,
    iconAnimClass: 'roadmap-icon-scan',
    title: 'Discover',
    subtitle: 'Discovery & Audit',
    description:
      'We analyze your current digital presence, competitor landscape, target audience pain points, and technical or conversion bottlenecks.',
    deliverable: 'Comprehensive audit & strategic gap analysis',
  },
  {
    step: '02',
    icon: Compass,
    iconAnimClass: 'roadmap-icon-compass',
    title: 'Plan',
    subtitle: 'Strategy & Architecture',
    description:
      'We formulate data-driven content pillars, video shoot shot-lists, advertising funnels, or web/software engineering specifications.',
    deliverable: 'Monthly roadmap & execution sprint plan',
  },
  {
    step: '03',
    icon: Palette,
    iconAnimClass: 'roadmap-icon-palette',
    title: 'Create',
    subtitle: 'Production & Engineering',
    description:
      'Our team shoots and edits dynamic vertical reels, designs brand collateral, and writes clean code, submitting all assets for your pre-approval.',
    deliverable: 'Batched creatives & software builds ready for review',
  },
  {
    step: '04',
    icon: Rocket,
    iconAnimClass: 'roadmap-icon-rocket',
    title: 'Optimize',
    subtitle: 'Launch, Measure & Iterate',
    description:
      'We publish, monitor ad spend, track Core Web Vitals, manage community interactions, and refine campaigns based on real-world data.',
    deliverable: 'Transparent reporting & continuous growth iteration',
  },
];

export default function WorkProcessSection() {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);
  const stageRefs = useRef([]);
  const ctaRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Staggered editorial entrance for sticky left heading column
      const leftItems = leftColRef.current?.querySelectorAll('[data-left-reveal]');
      if (leftItems?.length) {
        gsap.fromTo(
          leftItems,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      // 2. Scrubbed vertical blue progress line synchronized with scroll
      if (progressLineRef.current && timelineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 62%',
              end: 'bottom 58%',
              scrub: 0.45,
            },
          }
        );
      }

      // 3. Per-stage staggered text reveal + active step tracking
      stageRefs.current.forEach((stageEl, index) => {
        if (!stageEl) return;

        const revealNodes = stageEl.querySelectorAll('[data-stage-reveal]');
        if (revealNodes.length) {
          gsap.fromTo(
            revealNodes,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: stageEl,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: stageEl,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => setActiveStep(index),
          onEnterBack: () => setActiveStep(index),
          onLeaveBack: index === 0 ? () => setActiveStep(0) : undefined,
        });
      });

      // 4. Reveal CTA smoothly after the 4th stage releases the sticky column
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => cancelAnimationFrame(rafId);
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      if (progressLineRef.current) {
        gsap.set(progressLineRef.current, { scaleY: 1 });
      }
      setActiveStep(STEPS.length - 1);
    });

    return () => mm.revert();
  }, []);

  const handleJumpToStep = (index) => {
    const el = stageRefs.current[index];
    if (!el) return;
    setActiveStep(index);
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      ref={sectionRef}
      id="work-process"
      aria-labelledby="work-process-heading"
      className="relative bg-white text-navy-950 border-t border-slate-100 py-16 sm:py-24 lg:py-28 xl:py-32 overflow-x-clip"
    >
      {/* Scoped subtle stage icon micro-animations (disabled automatically on reduced motion) */}
      <style>{`
        @keyframes roadmapScan {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          35% { transform: translate(1.5px, -1.5px) rotate(-6deg); }
          70% { transform: translate(-1.5px, 1px) rotate(5deg); }
        }
        @keyframes roadmapCompass {
          0%, 100% { transform: rotate(0deg); }
          30% { transform: rotate(18deg); }
          70% { transform: rotate(-14deg); }
        }
        @keyframes roadmapPalette {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-2.5px) rotate(-6deg); }
        }
        @keyframes roadmapRocket {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(2px, -2.5px); }
        }
        .roadmap-icon-scan { animation: roadmapScan 3.2s ease-in-out infinite; }
        .roadmap-icon-compass { animation: roadmapCompass 4.2s ease-in-out infinite; }
        .roadmap-icon-palette { animation: roadmapPalette 3s ease-in-out infinite; }
        .roadmap-icon-rocket { animation: roadmapRocket 2.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .roadmap-icon-scan,
          .roadmap-icon-compass,
          .roadmap-icon-palette,
          .roadmap-icon-rocket {
            animation: none !important;
          }
        }
      `}</style>

      <div className="site-container">
        {/* Two-column sticky editorial timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-20 items-start">
          {/* LEFT COLUMN — Sticky Bold Heading */}
          <div
            ref={leftColRef}
            className="lg:col-span-5 lg:sticky lg:top-28 xl:top-32 lg:self-start"
          >
            <div
              data-left-reveal
              className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary mb-5 sm:mb-6"
            >
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
              </span>
              <span>How We Work</span>
            </div>

            <h2
              id="work-process-heading"
              data-left-reveal
              className="font-heading font-extrabold text-navy-900 tracking-[-0.035em] leading-[1.06] text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[4rem]"
            >
              <span className="block">Our 4-Step</span>
              <span className="block text-primary mt-1">
                Execution
              </span>
              <span className="block text-primary">
                Roadmap<span className="text-accent-yellow">.</span>
              </span>
            </h2>

            <p
              data-left-reveal
              className="mt-5 sm:mt-6 text-base sm:text-[17px] text-content-muted leading-relaxed max-w-md"
            >
              From initial brand discovery to performance tuning, our disciplined process balances creative intuition with pre-approval and transparent tracking.
            </p>

            {/* Minimalist active step indicator & quick jump bars */}
            <div
              data-left-reveal
              className="mt-8 sm:mt-10 pt-6 border-t border-slate-200/80 max-w-sm"
            >
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] mb-3">
                <span className="text-navy-900 font-mono tabular-nums">
                  {STEPS[activeStep].step}{' '}
                  <span className="text-slate-300 font-normal">/ 04</span>
                </span>
                <span className="text-primary transition-colors duration-300">
                  {STEPS[activeStep].title}
                </span>
              </div>

              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Execution roadmap steps"
              >
                {STEPS.map((item, idx) => {
                  const isActive = idx === activeStep;
                  const isPassed = idx < activeStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Jump to step ${item.step}: ${item.title}`}
                      onClick={() => handleJumpToStep(idx)}
                      className="group flex-1 py-2 -my-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                    >
                      <span
                        className={`block h-[3px] w-full rounded-full transition-all duration-500 ${
                          isActive
                            ? 'bg-primary'
                            : isPassed
                            ? 'bg-cyan-accent'
                            : 'bg-slate-200 group-hover:bg-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Vertically Stacked Editorial Timeline */}
          <div ref={timelineRef} className="lg:col-span-7 relative">
            {/* Base vertical timeline track */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[13px] top-0 bottom-0 w-[2px] bg-slate-200/90 rounded-full"
            />

            {/* Animated vertical blue progress line */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[13px] top-0 bottom-0 w-[2px] origin-top rounded-full bg-gradient-to-b from-primary via-primary to-cyan-accent will-change-transform"
              style={{ transform: 'scaleY(0)' }}
            />

            <ol className="m-0 p-0 list-none">
              {STEPS.map((item, index) => {
                const Icon = item.icon;
                const isActive = index === activeStep;
                const isPassed = index < activeStep;
                const isReached = index <= activeStep;
                const isLast = index === STEPS.length - 1;

                return (
                  <li
                    key={item.step}
                    ref={(el) => {
                      stageRefs.current[index] = el;
                    }}
                    className={`relative pl-9 sm:pl-12 lg:pl-14 py-10 sm:py-12 lg:py-16 border-t border-slate-200/90 ${
                      isLast ? 'border-b border-slate-200/90' : ''
                    } transition-colors duration-500`}
                  >
                    {/* Timeline node dot directly on the vertical rail */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-[11px] sm:left-[13px] top-[3.1rem] sm:top-[3.7rem] lg:top-[4.7rem] -translate-x-1/2 flex items-center justify-center rounded-full border-2 transition-all duration-500 z-10 ${
                        isActive
                          ? 'w-5 h-5 bg-primary border-primary ring-[6px] ring-primary/15'
                          : isPassed
                          ? 'w-4 h-4 bg-cyan-accent border-cyan-accent ring-4 ring-cyan-accent/15'
                          : 'w-3.5 h-3.5 bg-white border-slate-300'
                      }`}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] xl:grid-cols-[152px_1fr] gap-5 sm:gap-8 lg:gap-10 items-start">
                      {/* Stage Number + Subtle Animated Icon */}
                      <div
                        data-stage-reveal
                        className="flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-4"
                      >
                        <div>
                          <span
                            className={`block font-heading font-black text-5xl sm:text-6xl xl:text-7xl leading-none tracking-tight tabular-nums transition-colors duration-500 select-none ${
                              isActive
                                ? 'text-primary'
                                : isPassed
                                ? 'text-navy-900/35'
                                : 'text-slate-200'
                            }`}
                          >
                            {item.step}
                          </span>

                          <div className="mt-2 flex items-center gap-2">
                            <span
                              className={`text-[11px] font-bold uppercase tracking-[0.18em] transition-colors duration-500 ${
                                isActive
                                  ? 'text-primary'
                                  : isReached
                                  ? 'text-navy-900/60'
                                  : 'text-content-subtle'
                              }`}
                            >
                              Step {item.step}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`h-[2px] rounded-full transition-all duration-500 ${
                                isActive
                                  ? 'w-5 bg-accent-yellow'
                                  : isPassed
                                  ? 'w-3 bg-cyan-accent'
                                  : 'w-0 bg-transparent'
                              }`}
                            />
                          </div>
                        </div>

                        <div
                          className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-500 sm:mt-2 ${
                            isActive
                              ? 'border-primary/30 bg-primary-light/70 text-primary'
                              : isPassed
                              ? 'border-cyan-accent/40 bg-cyan-light/50 text-navy-900/75'
                              : 'border-slate-200 bg-white text-slate-400'
                          }`}
                          aria-hidden="true"
                        >
                          <Icon
                            className={`w-5 h-5 transition-transform duration-500 ${
                              isActive ? item.iconAnimClass : ''
                            }`}
                            strokeWidth={1.85}
                          />
                        </div>
                      </div>

                      {/* Stage Copy & Deliverable */}
                      <div className="min-w-0">
                        <div data-stage-reveal>
                          <h3
                            className={`font-heading font-bold text-2xl sm:text-3xl xl:text-[2.15rem] tracking-tight leading-tight transition-colors duration-500 ${
                              isActive || isPassed
                                ? 'text-navy-900'
                                : 'text-navy-900/55'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`mt-1.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ${
                              isActive
                                ? 'text-primary'
                                : isPassed
                                ? 'text-cyan-hover'
                                : 'text-content-subtle'
                            }`}
                          >
                            {item.subtitle}
                          </p>
                        </div>

                        <p
                          data-stage-reveal
                          className="mt-4 sm:mt-5 text-[15px] sm:text-base xl:text-[17px] text-content-muted leading-relaxed max-w-xl"
                        >
                          {item.description}
                        </p>

                        <div
                          data-stage-reveal
                          className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3"
                        >
                          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-navy-900 shrink-0">
                            <span
                              aria-hidden="true"
                              className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                                isActive
                                  ? 'bg-accent-yellow'
                                  : isPassed
                                  ? 'bg-cyan-accent'
                                  : 'bg-slate-300'
                              }`}
                            />
                            Deliverable
                          </span>
                          <p className="text-sm sm:text-[15px] font-medium text-navy-900/80 m-0">
                            {item.deliverable}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Sticky releases cleanly above, revealing the existing CTA button */}
        <div
          ref={ctaRef}
          className="mt-14 sm:mt-16 lg:mt-20 text-center"
        >
          <Button
            to="/contact"
            variant="yellow"
            size="lg"
            icon={ArrowRight}
          >
            Start Your Growth Journey With Us
          </Button>
        </div>
      </div>
    </section>
  );
}

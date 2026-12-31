import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import {
  getOrganizationSchema,
  getProfessionalServiceSchema,
  getBreadcrumbSchema,
} from '../utils/seoConfig';

const MANIFESTO_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@700;800;900&display=swap';

const DISPLAY_FONT_STYLE = {
  fontFamily: "'Anton', 'Barlow Condensed', Impact, sans-serif",
};

const PAPER_GRAIN_BG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

const DIGIBUDDY_WAY = [
  {
    id: 'think',
    num: '01',
    word: 'Think.',
    desc: 'Research, strategy and understanding your business.',
    collage: [
      {
        src: '/images/about/about-story-studio.webp',
        alt: 'Creative strategy collaboration at DigiBuddy4U studio',
        className: 'w-[74%] aspect-[16/10] top-0 left-0 z-20',
      },
      {
        src: '/images/addons/seo-basic-on-page.webp',
        alt: 'Search research and optimization blueprint',
        className: 'w-[56%] aspect-[16/10] bottom-0 right-0 z-30',
      },
    ],
  },
  {
    id: 'create',
    num: '02',
    word: 'Create.',
    desc: 'Content production, branding, website development and software solutions.',
    collage: [
      {
        src: '/images/packages/model-reels.webp',
        alt: 'Studio commercial video shoot production',
        className: 'w-[60%] aspect-[16/10] top-0 right-0 z-20',
      },
      {
        src: '/images/packages/founder-reels.webp',
        alt: 'Founder-led reel filming with camera and mic',
        className: 'w-[54%] aspect-[16/10] top-[34%] left-0 z-30',
      },
      {
        src: '/images/addons/website-advance.webp',
        alt: 'Custom website and software interface design',
        className: 'w-[56%] aspect-[16/10] bottom-0 right-[8%] z-10',
      },
    ],
  },
  {
    id: 'grow',
    num: '03',
    word: 'Grow.',
    desc: 'Performance marketing, SEO, automation and sustainable business growth.',
    collage: [
      {
        src: '/images/addons/meta-ads.webp',
        alt: 'Meta and Instagram advertising visuals',
        className: 'w-[64%] aspect-[16/10] top-0 left-0 z-20',
      },
      {
        src: '/images/about/about-bento-ai-automation.webp',
        alt: 'AI workflow and business automation system',
        className: 'w-[62%] aspect-[16/10] bottom-0 right-0 z-30',
      },
    ],
  },
];

const JEWELLERY_BRANDS = [
  {
    name: 'Zam Zam Jewellers',
    meta: 'Instagram · Sarkhej, Ahmedabad',
    logo: '/images/clients/zam-zam-jewellers.png',
    href: 'https://www.instagram.com/zam_zam_jewellers428/',
  },
  {
    name: 'Lutf Jewellers',
    meta: 'Google Business Profile · Est. 1996',
    logo: '/images/clients/lutf-jewellers.png',
    href: 'https://share.google/JNYv8RzAqdyDbNLcJ',
  },
  {
    name: 'Al Hamd Jewellers',
    meta: 'Google Business Profile · Bridal Gold',
    logo: '/images/clients/al-hamd-jewellers.png',
    href: 'https://share.google/ozRBjHWwiKZGfk8Wa',
  },
];

function HeroCollage() {
  const containerRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 120, damping: 20 });
  const y = useSpring(rawY, { stiffness: 120, damping: 20 });

  const layer1X = useTransform(x, [-1, 1], [-12, 12]);
  const layer1Y = useTransform(y, [-1, 1], [-10, 10]);
  const layer2X = useTransform(x, [-1, 1], [16, -16]);
  const layer2Y = useTransform(y, [-1, 1], [12, -12]);
  const layer3X = useTransform(x, [-1, 1], [-22, 22]);
  const layer3Y = useTransform(y, [-1, 1], [14, -14]);
  const layer4X = useTransform(x, [-1, 1], [10, -10]);
  const layer4Y = useTransform(y, [-1, 1], [-16, 16]);

  const handleMove = (e) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full h-[360px] sm:h-[430px] lg:h-[490px] select-none"
      aria-label="Creative cinematography, branding, web and marketing collage"
    >
      {/* Layer 1 — Cinematography (Top Left) */}
      <motion.div
        initial={{ opacity: 0, y: 28, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: layer1X, y: layer1Y }}
        className="absolute top-[2%] left-[2%] w-[56%] aspect-[16/10] overflow-hidden bg-[#08172F] shadow-[0_24px_48px_-20px_rgba(8,23,47,0.38)] border-2 border-white z-20"
      >
        <img
          src="/images/addons/corporate-videos-shoot-on-camera.webp"
          alt="Professional cinematography camera on gimbal"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Layer 2 — Web Development (Middle Right) */}
      <motion.div
        initial={{ opacity: 0, y: 36, rotate: 3 }}
        animate={{ opacity: 1, y: 0, rotate: 2 }}
        transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: layer2X, y: layer2Y }}
        className="absolute top-[22%] right-0 w-[55%] aspect-[16/10] overflow-hidden bg-white shadow-[0_28px_56px_-22px_rgba(8,23,47,0.3)] border-2 border-white z-30"
      >
        <img
          src="/images/addons/website-basic.webp"
          alt="Responsive web development mockup"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Layer 3 — Branding Flat Lay (Bottom Left) */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: 2 }}
        animate={{ opacity: 1, y: 0, rotate: 1.5 }}
        transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: layer3X, y: layer3Y }}
        className="absolute bottom-[4%] left-[5%] w-[52%] aspect-[16/10] overflow-hidden bg-white shadow-[0_24px_48px_-20px_rgba(8,23,47,0.28)] border-2 border-white z-40"
      >
        <img
          src="/images/addons/logo-design.webp"
          alt="Brand identity sketchbook and color swatches"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Layer 4 — Digital Marketing (Bottom Right Accent) */}
      <motion.div
        initial={{ opacity: 0, y: 34, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -2.5 }}
        transition={{ duration: 0.65, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: layer4X, y: layer4Y }}
        className="absolute bottom-[0%] right-[4%] w-[44%] aspect-[16/10] overflow-hidden bg-white shadow-[0_20px_44px_-18px_rgba(8,23,47,0.26)] border-2 border-white z-10"
      >
        <img
          src="/images/addons/meta-ads.webp"
          alt="Digital marketing and social advertising campaign visual"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Minimal Yellow Editorial Accent Square */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.45, delay: 0.52 }}
        className="hidden sm:block absolute top-[10%] right-[14%] w-5 h-5 bg-[#FFC82C] z-50"
      />
    </div>
  );
}

export default function AboutPage() {
  const [activeWay, setActiveWay] = useState(0);
  const wayRefs = useRef([]);

  // Load Anton & Barlow Condensed exclusively while viewing /about (leaves all other pages untouched)
  useEffect(() => {
    if (!document.getElementById('about-manifesto-fonts')) {
      const link = document.createElement('link');
      link.id = 'about-manifesto-fonts';
      link.rel = 'stylesheet';
      link.href = MANIFESTO_FONTS_HREF;
      document.head.appendChild(link);
    }
  }, []);

  // Scroll-linked active step switcher for "The DigiBuddy Way"
  useEffect(() => {
    const observers = wayRefs.current.map((el, idx) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveWay(idx);
        },
        { rootMargin: '-32% 0px -42% 0px', threshold: 0.1 }
      );
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  const currentWay = DIGIBUDDY_WAY[activeWay] || DIGIBUDDY_WAY[0];

  return (
    <div className="bg-[#F8F7F3] text-[#08172F] overflow-x-clip">
      <SEO
        title="About DigiBuddy4U | Digital Marketing Agency Ahmedabad"
        description="Meet DigiBuddy4U, your digital growth partner in Ahmedabad, Gujarat. Creative minds, digital innovation, content production, branding, SEO & custom tech."
        keywords="Digital Marketing Agency in Ahmedabad, Branding Agency Ahmedabad, Video Production Agency Ahmedabad, DigiBuddy4U"
        canonical="/about"
        schema={[
          getOrganizationSchema(),
          getProfessionalServiceSchema(),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />

      {/* =================================================================
          1. HERO — Textured Off-White Editorial Canvas + Layered Collage
          ================================================================= */}
      <section className="relative bg-[#F8F7F3] pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-22 overflow-hidden">
        {/* Subtle tactile paper grain overlay */}
        <div
          aria-hidden="true"
          style={{ backgroundImage: PAPER_GRAIN_BG }}
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
        />

        <div className="site-container max-w-[1320px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Oversized Condensed Editorial Headline */}
            <div className="lg:col-span-7 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#08172F]/65 m-0"
              >
                The Creative Manifesto &mdash; Ahmedabad, India
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={DISPLAY_FONT_STYLE}
                className="uppercase tracking-[-0.01em] leading-[0.9] text-[#08172F] text-[clamp(3.6rem,11vw,8.2rem)] m-0"
              >
                Good Ideas.
                <br />
                Better <span className="text-[#0866FF]">Impact</span>
                <span className="text-[#FFC82C]">.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-base sm:text-xl font-medium text-[#08172F]/75 max-w-lg leading-relaxed m-0"
              >
                Creative minds. Digital innovation. Real growth.
              </motion.p>
            </div>

            {/* Layered Animated Photography Collage */}
            <div className="lg:col-span-5">
              <HeroCollage />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. BRAND STATEMENT — Full-Width Electric Blue Manifesto Band
          ================================================================= */}
      <section className="bg-[#0866FF] text-white py-12 sm:py-16 lg:py-20">
        <div className="site-container max-w-[1320px] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <motion.h2
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={DISPLAY_FONT_STYLE}
            className="uppercase text-white tracking-[-0.005em] leading-[0.92] text-[clamp(2.8rem,7.8vw,6.4rem)] m-0"
          >
            Not a Vendor.
            <br />
            <span className="text-[#FFC82C]">A Partner.</span>
          </motion.h2>

          <Link
            to="/contact"
            aria-label="Start a conversation with DigiBuddy4U"
            className="group self-start lg:self-center flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FFC82C] text-[#08172F] flex items-center justify-center shadow-[0_18px_40px_-14px_rgba(8,23,47,0.45)] transition-transform duration-300 hover:scale-110 hover:rotate-12 active:scale-95"
          >
            <ArrowUpRight className="w-10 h-10 sm:w-12 sm:h-12 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={2.2} />
          </Link>
        </div>
      </section>

      {/* =================================================================
          3. THE DIGIBUDDY WAY — Asymmetric Split Typography & Collage
          ================================================================= */}
      <section className="relative bg-[#F8F7F3] py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          style={{ backgroundImage: PAPER_GRAIN_BG }}
          className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
        />

        <div className="site-container max-w-[1320px] relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#08172F]/60 mb-8">
            The DigiBuddy Way
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left — Three Oversized Typography Rows */}
            <div className="lg:col-span-6 divide-y divide-[#08172F]/15 border-y border-[#08172F]/15">
              {DIGIBUDDY_WAY.map((item, idx) => {
                const isActive = activeWay === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    ref={(el) => {
                      wayRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveWay(idx)}
                    onClick={() => setActiveWay(idx)}
                    className="w-full text-left py-8 sm:py-10 flex items-start gap-5 sm:gap-7 group focus:outline-none cursor-pointer"
                  >
                    <span
                      className={`font-mono text-xs font-bold mt-2.5 transition-colors ${
                        isActive ? 'text-[#0866FF]' : 'text-[#08172F]/40'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="space-y-2 min-w-0">
                      <h3
                        style={DISPLAY_FONT_STYLE}
                        className={`uppercase leading-[0.9] text-[clamp(3rem,6.5vw,5.2rem)] transition-colors duration-300 m-0 ${
                          isActive
                            ? 'text-[#0866FF]'
                            : 'text-[#08172F] group-hover:text-[#0866FF]/75'
                        }`}
                      >
                        {item.word}
                      </h3>
                      <p className="text-sm sm:text-base text-[#08172F]/75 max-w-md leading-relaxed m-0">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right — Sticky Scroll-Transitioning Photography Collage */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[430px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentWay.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full h-full"
                  >
                    {currentWay.collage.map((img, i) => (
                      <motion.div
                        key={img.src}
                        initial={{ opacity: 0, scale: 0.94, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: i * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`absolute overflow-hidden bg-white shadow-[0_24px_50px_-20px_rgba(8,23,47,0.3)] border-2 border-white ${img.className}`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. WORK THAT SPEAKS — Cinematic Showcase of Existing Clients
          ================================================================= */}
      <section className="bg-[#08172F] text-white py-16 sm:py-20 lg:py-24">
        <div className="site-container max-w-[1320px] space-y-10 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/15">
            <h2
              style={DISPLAY_FONT_STYLE}
              className="uppercase tracking-[-0.005em] leading-[0.9] text-[clamp(2.8rem,6.8vw,5.6rem)] m-0"
            >
              Work That <span className="text-[#FFC82C]">Speaks</span>.
            </h2>

            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/80 hover:text-[#FFC82C] transition-colors"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Cinematic Asymmetric Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* RotiWala — Wide Featured Editorial Frame */}
            <motion.a
              href="https://www.instagram.com/rotiwaladelivery/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="group lg:col-span-8 relative overflow-hidden bg-[#0E2244] block border border-white/10"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/images/portfolio/rotiwala-instagram-profile.png"
                  alt="RotiWala managed Instagram presence"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src="/images/clients/rotiwala-logo.png"
                    alt="RotiWala logo"
                    loading="lazy"
                    className="w-12 h-12 bg-white object-contain p-1 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <h3
                      style={DISPLAY_FONT_STYLE}
                      className="text-2xl sm:text-3xl uppercase tracking-wide text-white m-0"
                    >
                      RotiWala
                    </h3>
                    <p className="text-xs text-slate-300 m-0 mt-0.5">
                      Food Branding &middot; AI Video Reels &middot; WhatsApp Ordering
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-6 h-6 text-[#FFC82C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>

            {/* Right Stack: Chapa Kazi + Zahra Physiotherapy */}
            <div className="lg:col-span-4 flex flex-col gap-6 sm:gap-8">
              <motion.a
                href="https://www.instagram.com/chapakazi.in/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="group flex-1 bg-[#0E2244] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#0866FF] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <img
                    src="/images/clients/chapa-kazi.png"
                    alt="Chapa Kazi Business Services logo"
                    loading="lazy"
                    className="h-14 w-auto max-w-[160px] object-contain bg-white p-2"
                  />
                  <ArrowUpRight className="w-5 h-5 text-[#FFC82C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <h3
                    style={DISPLAY_FONT_STYLE}
                    className="text-2xl sm:text-3xl uppercase tracking-wide text-white leading-none m-0"
                  >
                    Chapa Kazi Business Services
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 m-0">
                    UAE Business Setup &middot; Corporate Tax &middot; B2B Content
                  </p>
                </div>
              </motion.a>

              {/* Zahra Physiotherapy — Clean Honest Typographic Frame (no fabricated assets) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="flex-1 bg-[#0866FF] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/80">
                  Client Partner
                </span>
                <div>
                  <h3
                    style={DISPLAY_FONT_STYLE}
                    className="text-2xl sm:text-3xl uppercase tracking-wide text-white leading-none m-0"
                  >
                    Zahra Physiotherapy
                  </h3>
                  <p className="text-xs text-blue-100 mt-2 m-0">
                    Healthcare &amp; Physiotherapy
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Jewellery Brands Strip */}
          <div className="pt-4 border-t border-white/15">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#FFC82C] mb-5">
              Jewellery Brands
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {JEWELLERY_BRANDS.map((brand) => (
                <a
                  key={brand.name}
                  href={brand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 border-b border-white/15 hover:border-[#FFC82C] flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} official logo`}
                      loading="lazy"
                      className="w-14 h-14 object-contain bg-white p-1.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="min-w-0">
                      <div
                        style={DISPLAY_FONT_STYLE}
                        className="text-xl uppercase tracking-wide text-white truncate"
                      >
                        {brand.name}
                      </div>
                      <div className="text-[11px] text-slate-300 truncate mt-0.5">
                        {brand.meta}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-[#FFC82C] flex-shrink-0 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. FINAL CTA — Minimal Oversized Manifesto Close
          ================================================================= */}
      <section className="relative bg-[#F8F7F3] py-18 sm:py-24 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          style={{ backgroundImage: PAPER_GRAIN_BG }}
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
        />

        <div className="site-container max-w-[1320px] relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={DISPLAY_FONT_STYLE}
            className="uppercase tracking-[-0.01em] leading-[0.88] text-[#08172F] text-[clamp(3.2rem,9.5vw,7.8rem)] m-0"
          >
            Let&apos;s Make
            <br />
            Something <span className="text-[#0866FF]">Matter</span>
            <span className="text-[#FFC82C]">.</span>
          </motion.h2>

          <Link
            to="/contact"
            aria-label="Contact DigiBuddy4U"
            className="group self-start md:self-end flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#FFC82C] text-[#08172F] flex items-center justify-center shadow-[0_20px_44px_-16px_rgba(8,23,47,0.3)] transition-transform duration-300 hover:scale-110 active:scale-95"
          >
            <ArrowRight className="w-10 h-10 sm:w-14 sm:h-14 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.2} />
          </Link>
        </div>
      </section>
    </div>
  );
}

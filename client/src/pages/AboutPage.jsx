import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Lightbulb,
  Target,
  Rocket,
  ShieldCheck,
  Palette,
  TrendingUp,
  Code2,
  Cpu,
  MessageCircle,
  ExternalLink,
  MapPin,
  Check,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { InstagramIcon, GoogleIcon } from '../components/common/SocialIcons';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { BRAND } from '../utils/brandConstants';
import { CLIENT_BRANDS } from '../utils/clientsData';
import { PORTFOLIO_PROJECTS } from '../utils/portfolioData';
import {
  getOrganizationSchema,
  getProfessionalServiceSchema,
  getBreadcrumbSchema,
} from '../utils/seoConfig';

const AboutHero3D = lazy(() => import('../components/about/AboutHero3D'));

const BENTO_PILLARS = [
  {
    title: 'Creative Content & Branding',
    desc: 'Reels, shoots, visual identity, and story-led feeds crafted to stand apart.',
    image: '/images/packages/social-posts-carousels.webp',
    icon: Palette,
    href: '/services/video-production-content-creation',
    span: 'lg:col-span-7',
    theme: 'light',
    tag: 'Creative Studio',
  },
  {
    title: 'Digital Marketing & Growth',
    desc: 'Targeted Meta Ads, Google Ads, and SEO built around qualified enquiries.',
    image: '/images/services/svc-performance.webp',
    icon: TrendingUp,
    href: '/services/performance-marketing',
    span: 'lg:col-span-5',
    theme: 'dark',
    tag: 'Performance',
  },
  {
    title: 'Websites & Custom Software',
    desc: 'Fast responsive websites, portals, and tailored apps engineered to convert.',
    image: '/images/services/svc-website.webp',
    icon: Code2,
    href: '/services/website-development',
    span: 'lg:col-span-5',
    theme: 'dark',
    tag: 'Engineering',
  },
  {
    title: 'AI & Business Automation',
    desc: 'AI video workflows, WhatsApp Business automation, and smarter enquiry pipelines.',
    image: '/images/about/about-bento-ai-automation.webp',
    icon: Cpu,
    href: '/services/custom-software-development',
    span: 'lg:col-span-7',
    theme: 'dark',
    tag: 'Automation',
  },
];

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We audit your brand, audience, local competitors, and current digital presence.',
    icon: Compass,
  },
  {
    num: '02',
    title: 'Strategize',
    desc: 'We map clear content pillars, ad funnels, shoot lists, or web architecture.',
    icon: Target,
  },
  {
    num: '03',
    title: 'Create',
    desc: 'Production, editing, design, and builds — reviewed with you before launch.',
    icon: Lightbulb,
    badge: 'Pre-Approval Included',
  },
  {
    num: '04',
    title: 'Grow',
    desc: 'Scheduled publishing, active campaign tuning, and transparent reporting.',
    icon: Rocket,
  },
];

export default function AboutPage() {
  const { settings } = useSiteSettings();
  const whatsappUrl = settings?.whatsappUrl || BRAND.whatsappUrl;

  const rotiwalaProject = PORTFOLIO_PROJECTS.find((p) => p.slug === 'rotiwala');
  const otherProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== 'rotiwala').slice(0, 3);

  return (
    <div className="bg-white text-[#08172F] overflow-x-clip">
      <SEO
        title="About DigiBuddy4U | Digital Marketing Agency Ahmedabad"
        description="Meet DigiBuddy4U, your digital growth partner in Ahmedabad, Gujarat. Direct senior creative strategy, 4K video shoots, pre-approved social media & IT builds."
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
          SECTION 1 — HERO (Dark Navy #08172F Two-Column + Interactive 3D)
          ================================================================= */}
      <section className="relative bg-[#08172F] text-white overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20">
        {/* Ambient Studio Lights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#0866FF]/22 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[-6%] w-[420px] h-[420px] rounded-full bg-[#FFC82C]/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_75%_65%_at_60%_50%,#000_25%,transparent_100%)]"
        />

        <div className="site-container max-w-[1280px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-white/15 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFC82C]">
                <MapPin className="w-3.5 h-3.5" />
                <span>About DigiBuddy4U &bull; Ahmedabad, Gujarat</span>
              </div>

              <h1 className="font-heading font-black text-4xl xs:text-5xl sm:text-6xl lg:text-[4.1rem] tracking-[-0.035em] leading-[1.04]">
                We Build Brands.
                <br />
                <span className="text-[#0866FF]">We Build Digital</span>{' '}
                <span className="text-white">Experiences</span>
                <span className="text-[#FFC82C]">.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                Combining creativity, strategy and technology to help businesses grow.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/portfolio"
                  className="group inline-flex items-center gap-2.5 pl-6 pr-2.5 py-2.5 rounded-full bg-[#FFC82C] hover:bg-yellow-400 text-[#08172F] font-heading font-extrabold text-sm shadow-[0_14px_34px_-12px_rgba(255,200,44,0.55)] transition-all active:scale-95"
                >
                  <span>Explore Our Work</span>
                  <span className="w-7 h-7 rounded-full bg-[#08172F] text-[#FFC82C] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white font-heading font-bold text-sm transition-colors backdrop-blur-sm"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FFC82C]" />
                </Link>
              </div>
            </motion.div>

            {/* Right Interactive 3D Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
            >
              <Suspense
                fallback={
                  <div className="w-full h-[300px] sm:h-[390px] lg:h-[440px] flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full border-4 border-[#0866FF]/50 animate-pulse" />
                  </div>
                }
              >
                <AboutHero3D />
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 2 — OUR STORY (Modern Editorial Split + Mission & Vision)
          ================================================================= */}
      <section className="py-14 sm:py-18 lg:py-20 bg-white border-b border-slate-100">
        <div className="site-container max-w-[1280px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Editorial Agency Photograph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-[30px] overflow-hidden shadow-[0_24px_56px_-22px_rgba(8,23,47,0.22)] border border-slate-200/80 aspect-[14/9] bg-slate-100">
                <img
                  src="/images/about/about-story-studio.webp"
                  alt="DigiBuddy4U creative and technology studio collaboration in Ahmedabad"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="inline-flex items-center gap-2 mt-3.5 px-3.5 py-1.5 rounded-full bg-[#F6F8FC] border border-slate-200 text-xs font-semibold text-[#08172F]">
                <span className="w-2 h-2 rounded-full bg-[#0866FF]" />
                <span>Office 716, Shivalik Shilp, Ahmedabad &bull; Serving Gujarat &amp; India</span>
              </div>
            </motion.div>

            {/* Right Story Copy + Integrated Mission & Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6 space-y-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0866FF] mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#FFC82C]" aria-hidden="true" />
                  <span>Our Story</span>
                </div>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-[#08172F] tracking-[-0.03em] leading-[1.08]">
                  Not Just an Agency.{' '}
                  <span className="text-[#0866FF]">Your Digital Buddy</span>
                  <span className="text-[#FFC82C]">.</span>
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Businesses deserve more than generic templates and slow handoffs. DigiBuddy4U was built around direct collaboration — bringing creative production, performance marketing, and modern engineering together under one agile team that listens closely, shares drafts before anything goes live, and treats every client brand like our own.
              </p>

              {/* Integrated Mission & Vision Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-2xl bg-[#F6F8FC] border border-slate-200/80 p-5 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0866FF]">
                    <Target className="w-3.5 h-3.5" />
                    <span>Our Mission</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#08172F] leading-relaxed font-medium m-0">
                    To make clear, honest, high-craft digital marketing and technology accessible to growing businesses across Ahmedabad, Gujarat, and India.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#08172F] text-white p-5 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FFC82C]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Our Vision</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed font-medium m-0">
                    To be the long-term creative and technology partner Indian brands trust for thoughtful strategy, transparent execution, and lasting momentum.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3 — WHAT MAKES US DIFFERENT (Asymmetric Bento Grid)
          ================================================================= */}
      <section className="py-14 sm:py-18 lg:py-20 bg-[#F6F8FC] border-b border-slate-200/70">
        <div className="site-container max-w-[1280px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0866FF] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#FFC82C]" aria-hidden="true" />
                <span>What Makes Us Different</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#08172F] tracking-[-0.03em] leading-[1.08]">
                Creative Craft Meets{' '}
                <span className="text-[#0866FF]">Smart Tech</span>
                <span className="text-[#FFC82C]">.</span>
              </h2>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-bold text-[#0866FF] hover:text-[#08172F] transition-colors"
            >
              <span>Explore All 14 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {BENTO_PILLARS.map((card, idx) => {
              const Icon = card.icon;
              const isDark = card.theme === 'dark';

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={card.span}
                >
                  <Link
                    to={card.href}
                    className={`group relative block rounded-[28px] overflow-hidden h-[290px] sm:h-[320px] border transition-all duration-300 hover:-translate-y-1 ${
                      isDark
                        ? 'bg-[#08172F] border-[#08172F]/10 shadow-[0_18px_42px_-20px_rgba(8,23,47,0.45)]'
                        : 'bg-white border-slate-200/90 shadow-[0_14px_34px_-20px_rgba(8,23,47,0.16)] hover:border-[#0866FF]/40'
                    }`}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Scrim for guaranteed sharp typography */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background: isDark
                          ? 'linear-gradient(180deg, rgba(8,23,47,0.28) 0%, rgba(8,23,47,0.38) 42%, rgba(8,23,47,0.92) 100%)'
                          : 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.18) 38%, rgba(8,23,47,0.88) 100%)',
                      }}
                    />

                    <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#08172F] text-[10px] font-extrabold uppercase tracking-[0.14em] shadow-xs">
                          <Icon className="w-3 h-3 text-[#0866FF]" />
                          <span>{card.tag}</span>
                        </span>

                        <span className="w-9 h-9 rounded-full bg-white/90 group-hover:bg-[#FFC82C] text-[#08172F] flex items-center justify-center transition-colors shadow-xs">
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <div className="space-y-1.5 max-w-md">
                        <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-tight drop-shadow-sm">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed m-0">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4 — HOW WE WORK (Connected 4-Step Horizontal Timeline)
          ================================================================= */}
      <section className="py-14 sm:py-18 lg:py-20 bg-white border-b border-slate-100">
        <div className="site-container max-w-[1280px]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0866FF] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#FFC82C]" aria-hidden="true" />
              <span>How We Work</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#08172F] tracking-[-0.03em] leading-[1.08]">
              Clear Steps. <span className="text-[#0866FF]">Zero Surprises</span>
              <span className="text-[#FFC82C]">.</span>
            </h2>
          </div>

          <div className="relative">
            {/* Animated Desktop Horizontal Connector Line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[34px] left-[12%] right-[12%] h-[3px] bg-slate-200 rounded-full overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-[#0866FF] via-[#0866FF] to-[#FFC82C]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {WORKFLOW_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.42, delay: idx * 0.1 }}
                    className="flex flex-col items-start lg:items-center lg:text-center"
                  >
                    <div
                      className={`w-[68px] h-[68px] rounded-2xl flex items-center justify-center mb-5 shadow-md border-4 border-white ${
                        step.badge
                          ? 'bg-[#FFC82C] text-[#08172F]'
                          : 'bg-[#08172F] text-white'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#0866FF]">
                      STEP {step.num}
                    </span>

                    <h3 className="font-heading font-extrabold text-xl text-[#08172F] mt-1">
                      {step.title}
                    </h3>

                    {step.badge && (
                      <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        <span>{step.badge}</span>
                      </span>
                    )}

                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-2.5 max-w-[260px] m-0">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Concise Pre-Approval Reassurance Bar */}
            <div className="mt-10 rounded-2xl bg-[#F6F8FC] border border-slate-200/80 px-5 py-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-[#08172F]">
              <span className="inline-flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0866FF]" strokeWidth={3} />
                <span>Every creative, reel &amp; caption reviewed with you before going live</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0866FF]" strokeWidth={3} />
                <span>Official delegated partner access — passwords never required</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5 — BRANDS WE WORK WITH (Verified Logos + RotiWala Case Study)
          ================================================================= */}
      <section className="py-14 sm:py-18 lg:py-20 bg-[#F6F8FC]">
        <div className="site-container max-w-[1280px] space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0866FF] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#FFC82C]" aria-hidden="true" />
                <span>Brands We Work With</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#08172F] tracking-[-0.03em] leading-[1.08]">
                Real Clients. <span className="text-[#0866FF]">Verified Work</span>
                <span className="text-[#FFC82C]">.</span>
              </h2>
            </div>

            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#08172F] text-[#08172F] hover:text-white border border-slate-200 hover:border-[#08172F] font-heading font-bold text-xs sm:text-sm transition-colors"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4 text-[#0866FF] group-hover:text-[#FFC82C] transition-colors" />
            </Link>
          </div>

          {/* Verified Client Logo Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CLIENT_BRANDS.map((brand) => {
              const targetUrl = brand.googleBusinessUrl || brand.instagramUrl;
              const isGbp = Boolean(brand.googleBusinessUrl);
              return (
                <a
                  key={brand.id}
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white border border-slate-200/85 hover:border-[#0866FF]/40 p-5 flex flex-col items-center justify-between text-center gap-3 shadow-xs hover:shadow-md transition-all hover:-translate-y-0.5"
                >
                  <div className="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-center overflow-hidden">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} official logo`}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-xs sm:text-[13px] text-[#08172F] leading-snug group-hover:text-[#0866FF] transition-colors">
                      {brand.name}
                    </div>
                    <div className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-slate-500">
                      {isGbp ? (
                        <GoogleIcon className="w-3 h-3" />
                      ) : (
                        <InstagramIcon className="w-3 h-3" />
                      )}
                      <span>{isGbp ? 'Google Maps' : 'Instagram'}</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Featured RotiWala Case Study Spotlight (Verified Scope Only — No Unverified Quotes) */}
          {rotiwalaProject && (
            <div className="rounded-[30px] bg-white border border-slate-200/90 shadow-[0_20px_48px_-24px_rgba(8,23,47,0.18)] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFC82C]/20 text-[#08172F] text-[10px] font-extrabold uppercase tracking-[0.15em]">
                      <span>Featured Client Case Study</span>
                    </div>

                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#08172F] leading-tight">
                      {rotiwalaProject.client} &mdash;{' '}
                      <span className="text-[#0866FF]">Food Branding &amp; AI Reels</span>
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                      {rotiwalaProject.overview}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {rotiwalaProject.services.map((svc) => (
                        <span
                          key={svc}
                          className="px-3 py-1 rounded-full bg-[#F6F8FC] border border-slate-200 text-xs font-semibold text-[#08172F]"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={rotiwalaProject.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#08172F] hover:bg-[#0866FF] text-white font-heading font-bold text-xs transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>@{rotiwalaProject.instagramHandle}</span>
                      <ExternalLink className="w-3 h-3 opacity-75" />
                    </a>

                    <Link
                      to="/portfolio"
                      className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#0866FF] hover:text-[#08172F] transition-colors px-2"
                    >
                      <span>See More Client Work</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#08172F] text-white p-7 sm:p-9 flex flex-col justify-between gap-6 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#0866FF]/30 blur-3xl"
                  />

                  <div className="relative z-10 flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-white p-1.5 flex items-center justify-center flex-shrink-0 shadow-md">
                      <img
                        src={rotiwalaProject.logo}
                        alt="RotiWala official logo"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="font-heading font-extrabold text-lg text-white">
                        {rotiwalaProject.client}
                      </div>
                      <div className="text-xs text-[#FFC82C] font-semibold">
                        {rotiwalaProject.location}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 rounded-2xl overflow-hidden border border-white/15 bg-black/30 aspect-[16/10]">
                    <img
                      src="/images/portfolio/rotiwala-instagram-profile.png"
                      alt="RotiWala Instagram profile managed by DigiBuddy4U"
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Compact Portfolio Preview Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherProjects.map((project) => {
              const targetUrl = project.googleBusinessUrl || project.instagramUrl;
              return (
                <a
                  key={project.id}
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white border border-slate-200/85 hover:border-[#0866FF]/40 p-5 flex flex-col justify-between gap-4 shadow-xs hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={project.logo}
                          alt={`${project.client} logo`}
                          loading="lazy"
                          className="w-9 h-9 rounded-lg object-contain bg-slate-50 border border-slate-100 p-1 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-heading font-extrabold text-sm text-[#08172F] truncate group-hover:text-[#0866FF] transition-colors">
                            {project.client}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {project.industry}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0866FF] flex-shrink-0" />
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 m-0">
                      {project.overview}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.services.slice(0, 2).map((s) => (
                      <span
                        key={s}
                        className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#F6F8FC] text-[#08172F] border border-slate-200/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6 — FINAL CTA (Bold Electric Blue #0866FF)
          ================================================================= */}
      <section className="relative bg-[#0866FF] text-white py-14 sm:py-18 lg:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#FFC82C]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#08172F]/35 blur-3xl"
        />

        <div className="site-container max-w-4xl relative z-10 text-center space-y-6">
          <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-[3.4rem] tracking-[-0.03em] leading-[1.06]">
            Let&apos;s Build Something{' '}
            <span className="text-[#FFC82C]">Extraordinary</span> Together.
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              to="/contact"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 pl-6 pr-2.5 py-2.5 rounded-full bg-[#FFC82C] hover:bg-yellow-400 text-[#08172F] font-heading font-extrabold text-sm shadow-lg transition-all active:scale-95"
            >
              <span>Start a Project</span>
              <span className="w-8 h-8 rounded-full bg-[#08172F] text-[#FFC82C] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </span>
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-slate-100 text-[#08172F] font-heading font-extrabold text-sm shadow-md transition-colors active:scale-95"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

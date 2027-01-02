import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Film,
  Globe,
  MapPin,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { BRAND } from '../utils/brandConstants';
import { PORTFOLIO_PROJECTS } from '../utils/portfolioData';
import { api } from '../utils/api';
import { getOrganizationSchema, getBreadcrumbSchema } from '../utils/seoConfig';

const DISPLAY_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@700;800;900&display=swap';

const DISPLAY_FONT_STYLE = {
  fontFamily: "'Anton', 'Barlow Condensed', Impact, sans-serif",
};

const PAPER_GRAIN_BG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

const FILTER_CATEGORIES = [
  'All Work',
  'Social Media',
  'Reels',
  'Websites',
  'Branding',
  'Software',
];

/**
 * Editorial extensions mapped onto verified existing clients.
 * Honest data only — zero fabricated metrics or fake case studies.
 * Drop real .mp4 files into client/public/videos/ and populate `videoSrc`
 * to switch any reel stage directly into native muted/looping HTML5 video playback.
 */
const EDITORIAL_META = {
  rotiwala: {
    index: '01',
    filterCategories: ['Social Media', 'Reels', 'Branding'],
    format: 'reel-feature',
    heroLabel: 'Featured Engagement',
    shortTag: 'Food Branding · Reels · WhatsApp Flow',
    previewImage: '/images/portfolio/rotiwala-instagram-profile.png',
    reelPoster: '/images/packages/founder-reels.webp',
    reelVideoSrc: null, // e.g. '/videos/rotiwala-reel.mp4'
    caseStudyUrl: '/case-studies/rotiwala',
    verifiedHighlights: [
      { label: 'Market', value: 'Ahmedabad & Gandhinagar' },
      { label: 'Primary Channel', value: 'Instagram & WhatsApp' },
      { label: 'Status', value: 'Active Engagement' },
    ],
  },
  'chapa-kazi': {
    index: '02',
    filterCategories: ['Social Media', 'Reels', 'Branding'],
    format: 'wide-editorial',
    shortTag: 'UAE B2B Consulting · Tax Content · Reels',
    reelPoster: '/images/services/svc-creative-ai.webp',
    reelVideoSrc: null, // e.g. '/videos/chapa-kazi-reel.mp4'
    verifiedHighlights: [
      { label: 'Market', value: 'Dubai, UAE & India' },
      { label: 'Focus', value: 'Corporate Tax & VAT' },
      { label: 'Status', value: 'Active Engagement' },
    ],
  },
  'zam-zam-jewellers': {
    index: '03',
    filterCategories: ['Social Media', 'Reels', 'Branding'],
    format: 'vertical-reel',
    shortTag: '916 Hallmarked Jewellery · Gold Rate Reels',
    reelPoster: '/images/services/svc-social.webp',
    reelVideoSrc: null, // e.g. '/videos/zam-zam-reel.mp4'
    verifiedHighlights: [
      { label: 'Location', value: 'Sarkhej, Ahmedabad' },
      { label: 'Format', value: 'Reels & Festive Creatives' },
      { label: 'Status', value: 'Active Engagement' },
    ],
  },
  'lutf-jewellers': {
    index: '04',
    filterCategories: ['Branding', 'Websites'],
    format: 'browser-light',
    shortTag: 'Google Business Profile · Local Maps Discovery',
    browserUrl: 'google.com/maps · Lutf Jewellers',
    verifiedHighlights: [
      { label: 'Heritage', value: 'Established 1996' },
      { label: 'Channel', value: 'Google Search & Maps' },
      { label: 'Status', value: 'Verified Listing' },
    ],
  },
  'al-hamd-jewellers': {
    index: '05',
    filterCategories: ['Branding', 'Websites'],
    format: 'browser-dark',
    shortTag: 'Bridal Gold Showroom · Maps & Lead Flow',
    browserUrl: 'google.com/maps · Al Hamd Jewellers',
    verifiedHighlights: [
      { label: 'Category', value: 'Bridal & Gold Ornaments' },
      { label: 'Lead Path', value: 'Click-to-WhatsApp' },
      { label: 'Status', value: 'Verified Listing' },
    ],
  },
};

/**
 * Additional honest entries using verified agency engagements & in-house builds
 * so every requested filter (Websites, Software, Zahra Physiotherapy) displays
 * authentic, non-fabricated work.
 */
const SUPPLEMENTAL_PROJECTS = [
  {
    id: 'zahra-physiotherapy',
    slug: 'zahra-physiotherapy',
    index: '06',
    client: 'Zahra Physiotherapy',
    title: 'Zahra Physiotherapy – Healthcare Digital Presence',
    tagline: 'Patient-first digital presence and brand communication for a physiotherapy practice.',
    industry: 'Healthcare & Physiotherapy',
    category: 'Healthcare & Wellness',
    location: 'Ahmedabad, India',
    status: 'Client Partner',
    filterCategories: ['Social Media', 'Branding'],
    format: 'type-poster',
    shortTag: 'Healthcare · Digital Branding',
    services: [
      'Digital Brand Direction',
      'Social Media Strategy',
      'Healthcare Content Planning',
    ],
    overview:
      'DigiBuddy4U partners with Zahra Physiotherapy to build a clean, trustworthy digital presence focused on clear patient communication and local discoverability. Out of respect for our verification pledge, campaign assets are published only after formal client sign-off.',
    scope: [
      'Healthcare Brand Positioning',
      'Patient Education Content Strategy',
      'Social Media Communication',
      'Local Trust & Discovery Setup',
    ],
    deliverables: [
      'Clean, reassuring brand voice tailored for physiotherapy and rehabilitation patients',
      'Structured social media content pillars focused on care awareness',
      'Ongoing digital presence guidance and consultation inquiry direction',
    ],
    verifiedHighlights: [
      { label: 'Sector', value: 'Healthcare & Rehab' },
      { label: 'Engagement', value: 'Client Partner' },
      { label: 'Assets', value: 'Typographic Showcase' },
    ],
  },
  {
    id: 'digibuddy-web-platform',
    slug: 'digibuddy-web-platform',
    index: '07',
    client: 'DigiBuddy4U Web Platform',
    title: 'DigiBuddy4U — Editorial Agency Website & SEO Architecture',
    tagline: 'High-speed React & Vite digital agency platform with automated SEO snapshots and interactive service catalog.',
    industry: 'In-House Web Build',
    category: 'Web Development',
    location: 'digibuddy4u.com',
    status: 'Live Production Build',
    filterCategories: ['Websites', 'Branding'],
    format: 'browser-showcase',
    shortTag: 'React · Vite · Tailwind · Technical SEO',
    browserUrl: 'digibuddy4u.com',
    websiteUrl: 'https://digibuddy4u.com',
    previewImage: '/images/services/svc-website.webp',
    secondaryImage: '/images/addons/website-advance.webp',
    services: [
      'UI/UX Editorial Design',
      'React & Vite Engineering',
      'Automated SEO Snapshots',
      'Interactive Package Configurator',
    ],
    overview:
      'Designed and engineered in-house by DigiBuddy4U, our production web platform combines bold editorial typography, lazy-loaded route architecture with automatic chunk-recovery, dynamic package browsing, personalized PDF lead generation, and automated XML sitemap & route snapshot builds.',
    scope: [
      'Responsive Editorial Architecture',
      'Core Web Vitals & Code Splitting',
      'Automated Sitemap & Structured Data',
      'Interactive Service & Add-On Marketplace',
      'WhatsApp Lead Conversion Flows',
    ],
    deliverables: [
      'Custom responsive frontend built with React, Vite, Tailwind CSS & Framer Motion',
      'Automated build-time generation of sitemap.xml, robots.txt & route SEO snapshots',
      'Dynamic multi-tier Packages comparison and instant personalized PDF download flow',
      'Schema.org JSON-LD markup across organization, service, and breadcrumb layers',
    ],
    verifiedHighlights: [
      { label: 'Stack', value: 'React · Vite · Tailwind' },
      { label: 'Live URL', value: 'digibuddy4u.com' },
      { label: 'Type', value: 'In-House Production' },
    ],
  },
  {
    id: 'digibuddy-crm-suite',
    slug: 'digibuddy-crm-suite',
    index: '08',
    client: 'DigiBuddy4U CRM & Automation',
    title: 'Internal CRM, RBAC Admin & WhatsApp Cloud API Engine',
    tagline: 'Custom full-stack operations software powering leads, staff permissions, dynamic packages, and automated PDF delivery.',
    industry: 'In-House Software Build',
    category: 'Custom Software',
    location: 'Node.js · Express · MongoDB',
    status: 'Live Production System',
    filterCategories: ['Software', 'Websites'],
    format: 'software-window',
    shortTag: 'CRM · Staff RBAC · WhatsApp Cloud API',
    browserUrl: 'admin.digibuddy4u.com / dashboard',
    previewImage: '/images/services/svc-software.webp',
    secondaryImage: '/images/about/about-bento-ai-automation.webp',
    services: [
      'Full-Stack CRM Dashboard',
      'Role-Based Access Control',
      'Automated PDF Generation',
      'Meta WhatsApp Webhook API',
    ],
    overview:
      'Purpose-built software engineered to run agency operations end to end — featuring a centralized CRM for enquiries and leads, granular staff RBAC permissions, real-time CMS controls for portfolio and packages, personalized PDF proposal generation, and HMAC-verified Meta WhatsApp Business Cloud API delivery.',
    scope: [
      'Leads & Enquiries Pipeline CRM',
      'Granular Staff RBAC Permissions',
      'Live CMS for Portfolio, Services & Packages',
      'Personalized PDF Generator Service',
      'Meta WhatsApp Cloud API Integration',
    ],
    deliverables: [
      'Dedicated Admin Portal for managing leads, customers, staff roles & live site content',
      'Automated server-side PDF proposal generator triggered on customer enquiry',
      'Secure Meta WhatsApp Cloud API webhook endpoint with HMAC signature verification',
      'Rate-limited REST API backed by MongoDB with CSV lead export tooling',
    ],
    verifiedHighlights: [
      { label: 'Architecture', value: 'Node · Express · MongoDB' },
      { label: 'Automation', value: 'PDF + WhatsApp Cloud API' },
      { label: 'Type', value: 'In-House Software' },
    ],
  },
];

const MOTION_REELS = [
  {
    id: 'reel-rotiwala',
    projectId: 'rotiwala',
    client: 'RotiWala',
    handle: '@rotiwaladelivery',
    label: 'AI Food Storytelling & Kitchen Reels',
    tag: 'Food & Delivery',
    instagramUrl: 'https://www.instagram.com/rotiwaladelivery/',
    logo: '/images/clients/rotiwala-logo.png',
    poster: '/images/packages/founder-reels.webp',
    accentBg: 'from-[#182236] via-[#0B162C] to-[#050A14]',
    accentColor: '#FFC82C',
    videoSrc: null, // Drop '/videos/rotiwala-reel.mp4' when ready
  },
  {
    id: 'reel-chapa-kazi',
    projectId: 'chapa-kazi',
    client: 'Chapa Kazi',
    handle: '@chapakazi.in',
    label: 'UAE Tax & Business Setup Explainers',
    tag: 'Corporate & B2B',
    instagramUrl: 'https://www.instagram.com/chapakazi.in/',
    logo: '/images/clients/chapa-kazi.png',
    poster: '/images/services/svc-creative-ai.webp',
    accentBg: 'from-[#0A2552] via-[#071A38] to-[#030D1C]',
    accentColor: '#18D5E8',
    videoSrc: null, // Drop '/videos/chapa-kazi-reel.mp4' when ready
  },
  {
    id: 'reel-zam-zam',
    projectId: 'zam-zam-jewellers',
    client: 'Zam Zam Jewellers',
    handle: '@zam_zam_jewellers428',
    label: 'Gold Rate Advisory & Festive Showcases',
    tag: 'Jewellery & Retail',
    instagramUrl: 'https://www.instagram.com/zam_zam_jewellers428/',
    logo: '/images/clients/zam-zam-jewellers.png',
    poster: '/images/services/svc-social.webp',
    accentBg: 'from-[#2A1D08] via-[#12110E] to-[#07080B]',
    accentColor: '#F59E0B',
    videoSrc: null, // Drop '/videos/zam-zam-reel.mp4' when ready
  },
];

/**
 * Reusable vertical 9:16 reel viewport.
 * - Uses IntersectionObserver to play muted looping <video> only when visible.
 * - When no videoSrc file is supplied yet, renders an authentic, high-craft
 *   animated motion preview frame with real client assets (no fake metrics).
 */
function VerticalReelStage({
  videoSrc,
  poster,
  logo,
  client,
  handle,
  label,
  tag,
  accentColor = '#FFC82C',
  instagramUrl,
  onOpenProject,
  compact = false,
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    if (inView) {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, videoSrc]);

  const toggleMute = (e) => {
    e.stopPropagation();
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden bg-[#061329] border border-white/15 select-none ${
        compact ? 'aspect-[9/14]' : 'aspect-[9/16]'
      }`}
    >
      {/* Background artwork / Ken Burns motion when visible */}
      <motion.img
        src={poster}
        alt={`${client} — ${label}`}
        loading="lazy"
        decoding="async"
        animate={
          inView && !prefersReducedMotion
            ? { scale: [1.02, 1.1, 1.02], y: [0, -8, 0] }
            : { scale: 1.02, y: 0 }
        }
        transition={
          inView && !prefersReducedMotion
            ? { duration: 14, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.4 }
        }
        className="absolute inset-0 w-full h-full object-cover opacity-75 transition-opacity duration-500 group-hover:opacity-90"
      />

      {/* Native muted looping HTML5 video (activates automatically once videoSrc is provided) */}
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={poster}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Editorial color & legibility scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030D1C] via-[#030D1C]/35 to-[#030D1C]/65" />

      {/* Top reel chrome */}
      <div className="absolute top-0 inset-x-0 p-3.5 sm:p-4 flex items-center justify-between gap-2 z-10">
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] bg-[#030D1C]/70 backdrop-blur-md text-white border border-white/15"
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: accentColor }}
          />
          {videoSrc ? 'Reel Playing' : tag}
        </span>

        {videoSrc ? (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
            className="w-8 h-8 rounded-full bg-[#030D1C]/70 hover:bg-[#0866FF] text-white border border-white/20 flex items-center justify-center transition-colors backdrop-blur-md"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        ) : (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-white/80 bg-[#030D1C]/60 backdrop-blur-md border border-white/10">
            <Film className="w-3 h-3" />
            9:16
          </span>
        )}
      </div>

      {/* Animated reel progress line (top bar) */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-white/15 z-20 overflow-hidden">
        {inView && !prefersReducedMotion && (
          <motion.div
            className="h-full origin-left"
            style={{ backgroundColor: accentColor }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </div>

      {/* Center crisp client emblem + play action */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 z-10 pointer-events-none">
        {logo && (
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white p-1.5 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.65)] mb-4 transition-transform duration-500 group-hover:scale-105">
            <img
              src={logo}
              alt={`${client} logo`}
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </div>
        )}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center bg-[#FFC82C] text-[#08172F] shadow-[0_14px_30px_-8px_rgba(255,200,44,0.6)] transition-transform duration-300 group-hover:scale-110 pointer-events-auto cursor-pointer"
          onClick={onOpenProject}
          role="button"
          tabIndex={0}
          aria-label={`View ${client} reel project details`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenProject?.();
            }
          }}
        >
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </div>
      </div>

      {/* Bottom client caption */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10 space-y-2.5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFC82C] m-0">
            {handle}
          </p>
          <h3
            style={DISPLAY_FONT_STYLE}
            className="text-2xl sm:text-[1.75rem] uppercase tracking-wide text-white leading-[0.95] mt-1 m-0"
          >
            {client}
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-200/90 mt-1.5 leading-snug m-0">
            {label}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/15">
          {instagramUrl ? (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:text-[#FFC82C] transition-colors"
            >
              <span>Watch on Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="text-[11px] font-semibold text-white/70">Client Reel</span>
          )}
          <button
            type="button"
            onClick={onOpenProject}
            className="text-[11px] font-mono uppercase tracking-wider text-white/75 hover:text-white underline underline-offset-4"
          >
            Scope
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Minimal chrome browser frame for website & software showcases.
 */
function BrowserFrame({ url, dark = true, children }) {
  return (
    <div
      className={`overflow-hidden border ${
        dark
          ? 'bg-[#08172F] border-white/15'
          : 'bg-white border-[#08172F]/15 shadow-[0_20px_50px_-24px_rgba(8,23,47,0.25)]'
      }`}
    >
      <div
        className={`flex items-center gap-3 px-3.5 py-2.5 border-b ${
          dark ? 'bg-[#050F20] border-white/10' : 'bg-[#F1F5F9] border-slate-200'
        }`}
      >
        <div className="flex items-center gap-1.5 flex-shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div
          className={`flex-1 min-w-0 px-3 py-1 text-[10px] sm:text-[11px] font-mono truncate ${
            dark
              ? 'bg-white/5 text-slate-300 border border-white/10'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          {url}
        </div>
        <Globe className={`w-3.5 h-3.5 flex-shrink-0 ${dark ? 'text-slate-400' : 'text-slate-500'}`} />
      </div>
      {children}
    </div>
  );
}

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All Work');
  const [backendProjects, setBackendProjects] = useState(PORTFOLIO_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Load bold condensed editorial fonts (consistent with AboutPage)
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.querySelector(`link[href="${DISPLAY_FONTS_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = DISPLAY_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  // Preserve existing live /api/portfolio backend sync for approved client brands
  useEffect(() => {
    let isMounted = true;
    async function loadPortfolio() {
      try {
        const res = await api.get('/portfolio');
        if (isMounted && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const backendMap = new Map();
          res.data
            .filter((p) => p.isPublished !== false)
            .forEach((p) => {
              const key = (p.slug || p._id || p.id || '').toLowerCase();
              if (key) backendMap.set(key, p);
            });

          const ALLOWED_SLUGS = [
            'chapa-kazi',
            'rotiwala',
            'zam-zam-jewellers',
            'lutf-jewellers',
            'al-hamd-jewellers',
          ];

          const merged = PORTFOLIO_PROJECTS.map((staticProj) => {
            const key = (staticProj.slug || staticProj.id || '').toLowerCase();
            const fromBackend = backendMap.get(key);
            if (fromBackend) {
              return {
                ...staticProj,
                ...fromBackend,
                id: staticProj.id,
                logo: fromBackend.logo || staticProj.logo,
                scope:
                  fromBackend.scope && fromBackend.scope.length
                    ? fromBackend.scope
                    : staticProj.scope,
                deliverables:
                  fromBackend.deliverables && fromBackend.deliverables.length
                    ? fromBackend.deliverables
                    : staticProj.deliverables,
              };
            }
            return staticProj;
          }).filter((p) => ALLOWED_SLUGS.includes((p.slug || p.id || '').toLowerCase()));

          setBackendProjects(merged);
        }
      } catch {
        // Fallback silently to verified static PORTFOLIO_PROJECTS
      }
    }

    loadPortfolio();
    const handleFocus = () => loadPortfolio();
    window.addEventListener('focus', handleFocus);
    const interval = setInterval(loadPortfolio, 30000);

    return () => {
      isMounted = false;
      window.removeEventListener('focus', handleFocus);
      clearInterval(interval);
    };
  }, []);

  // Merge backend-synced verified clients with editorial metadata & supplemental real entries
  const allProjects = useMemo(() => {
    const core = backendProjects.map((proj) => {
      const meta = EDITORIAL_META[proj.id] || {};
      return {
        ...proj,
        ...meta,
        filterCategories: meta.filterCategories || ['Social Media', 'Branding'],
      };
    });
    return [...core, ...SUPPLEMENTAL_PROJECTS];
  }, [backendProjects]);

  const featuredProject = useMemo(
    () => allProjects.find((p) => p.id === 'rotiwala') || allProjects[0],
    [allProjects]
  );

  // Asymmetric gallery items (excluding featured RotiWala when shown in hero spotlight on "All Work")
  const filteredGallery = useMemo(() => {
    if (activeFilter === 'All Work') {
      return allProjects.filter((p) => p.id !== featuredProject?.id);
    }
    return allProjects.filter((p) => p.filterCategories?.includes(activeFilter));
  }, [allProjects, activeFilter, featuredProject]);

  const selectedProject = useMemo(
    () => allProjects.find((p) => p.id === selectedProjectId) || null,
    [allProjects, selectedProjectId]
  );

  const selectedIndex = useMemo(
    () => allProjects.findIndex((p) => p.id === selectedProjectId),
    [allProjects, selectedProjectId]
  );

  const handleOpenNext = useCallback(() => {
    if (allProjects.length === 0 || selectedIndex === -1) return;
    const next = allProjects[(selectedIndex + 1) % allProjects.length];
    setSelectedProjectId(next.id);
  }, [allProjects, selectedIndex]);

  const handleOpenPrev = useCallback(() => {
    if (allProjects.length === 0 || selectedIndex === -1) return;
    const prev = allProjects[(selectedIndex - 1 + allProjects.length) % allProjects.length];
    setSelectedProjectId(prev.id);
  }, [allProjects, selectedIndex]);

  // Modal keyboard navigation + scroll lock
  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProjectId(null);
      if (e.key === 'ArrowRight') handleOpenNext();
      if (e.key === 'ArrowLeft') handleOpenPrev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, handleOpenNext, handleOpenPrev]);

  return (
    <div className="bg-[#F8F7F3] text-[#08172F] min-h-screen overflow-x-clip">
      <SEO
        title="Client Portfolio & Creative Campaigns | DigiBuddy4U"
        description="Explore DigiBuddy4U verified client portfolio, showcasing our social media management, video reels editing, graphic design, and marketing campaigns for leading brands."
        keywords="Digital Marketing Portfolio, Social Media Marketing Ahmedabad, Video Reels Production, Branding Portfolio, DigiBuddy4U Clients"
        canonical="/portfolio"
        schema={[
          getOrganizationSchema(),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
          ]),
        ]}
      />

      {/* =================================================================
          1. HERO — Compact Editorial Statement ("THE WORK. THE IMPACT.")
          ================================================================= */}
      <section className="relative bg-[#F8F7F3] pt-10 pb-8 sm:pt-14 sm:pb-10 border-b border-[#08172F]/12 overflow-hidden">
        <div
          aria-hidden="true"
          style={{ backgroundImage: PAPER_GRAIN_BG }}
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
        />

        {/* Subtle geometric blue accent bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#0866FF]/[0.07] blur-3xl"
        />

        <div className="site-container max-w-[1320px] relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="w-8 h-[2px] bg-[#0866FF]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0866FF]">
                  Selected Work · Verified Archive
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={DISPLAY_FONT_STYLE}
                className="uppercase tracking-[-0.01em] leading-[0.88] text-[#08172F] text-[clamp(3.2rem,9.2vw,7.4rem)] m-0"
              >
                The Work<span className="text-[#FFC82C]">.</span>{' '}
                <br className="hidden sm:block" />
                The <span className="text-[#0866FF]">Impact</span>
                <span className="text-[#FFC82C]">.</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-sm space-y-3 pb-1"
            >
              <p className="text-sm text-[#334155] leading-relaxed m-0">
                Real brands, authentic reels, web platforms, and local growth systems crafted by DigiBuddy4U — published with zero inflated metrics.
              </p>
              <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.16em] text-[#52627A]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0866FF]" />
                  {allProjects.length} Active Showcases
                </span>
                <span className="text-[#08172F]/25">|</span>
                <span>India &amp; UAE</span>
              </div>
            </motion.div>
          </div>

          {/* =================================================================
              2. CATEGORY FILTERS — Smooth Animated Pill Switching
              ================================================================= */}
          <div className="mt-7 sm:mt-9 pt-5 border-t border-[#08172F]/12 flex items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter portfolio work by category"
              className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 no-scrollbar w-full sm:w-auto"
            >
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                const count =
                  category === 'All Work'
                    ? allProjects.length
                    : allProjects.filter((p) => p.filterCategories?.includes(category)).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`relative px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-colors flex-shrink-0 ${
                      isActive ? 'text-white' : 'text-[#08172F]/75 hover:text-[#08172F]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolioFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[#08172F] -z-0"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{category}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? 'text-[#FFC82C]' : 'text-[#64748B]'
                        }`}
                      >
                        {String(count).padStart(2, '0')}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#52627A] flex-shrink-0">
              <span>Showing</span>
              <strong className="text-[#08172F]">
                {activeFilter === 'All Work'
                  ? allProjects.length
                  : filteredGallery.length}{' '}
                Projects
              </strong>
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. FEATURED PROJECT — Cinematic Full-Bleed Navy Showcase
          ================================================================= */}
      <AnimatePresence initial={false}>
        {activeFilter === 'All Work' && featuredProject && (
          <motion.section
            key="featured-showcase"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#08172F] text-white overflow-hidden border-b border-white/10"
          >
            <div className="site-container max-w-[1320px] py-12 sm:py-16 lg:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Editorial Narrative */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="lg:col-span-6 space-y-6"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFC82C] text-[#08172F] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                      <Sparkles className="w-3 h-3" />
                      01 · Featured Project
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
                      {featuredProject.industry}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={featuredProject.logo}
                      alt={`${featuredProject.client} official logo`}
                      className="w-14 h-14 sm:w-16 sm:h-16 bg-white p-1.5 object-contain flex-shrink-0"
                    />
                    <h2
                      style={DISPLAY_FONT_STYLE}
                      className="uppercase leading-[0.88] tracking-[-0.005em] text-[clamp(3rem,6.5vw,5.4rem)] text-white m-0"
                    >
                      {featuredProject.client}
                      <span className="text-[#FFC82C]">.</span>
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl m-0">
                    {featuredProject.overview}
                  </p>

                  {/* Services Delivered */}
                  <div className="space-y-2.5 pt-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#18D5E8] m-0">
                      Services Delivered
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(featuredProject.services || []).map((svc) => (
                        <span
                          key={svc}
                          className="px-3 py-1.5 bg-white/[0.07] border border-white/15 text-xs font-medium text-white"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(featuredProject.id)}
                      className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FFC82C] hover:bg-[#FFD45A] text-[#08172F] font-bold text-xs uppercase tracking-[0.18em] transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>

                    <Link
                      to="/case-studies/rotiwala"
                      className="group inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 hover:border-[#18D5E8] text-white hover:text-[#18D5E8] font-bold text-xs uppercase tracking-[0.16em] transition-colors"
                    >
                      <span>Full Case Study</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    {featuredProject.instagramUrl && (
                      <a
                        href={featuredProject.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-[#FFC82C] transition-colors"
                      >
                        <span>@{featuredProject.instagramHandle}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </motion.div>

                {/* Right Cinematic Composition: Real Instagram Profile + Vertical Reel Preview */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="lg:col-span-6 grid grid-cols-12 gap-4 items-center"
                >
                  {/* Real Instagram Screenshot Frame */}
                  <div className="col-span-12 sm:col-span-7 space-y-4">
                    <div className="group relative overflow-hidden bg-[#0E2244] border border-white/15 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)]">
                      <div className="px-3.5 py-2 bg-[#050F20] border-b border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-300">
                        <span>instagram.com/rotiwaladelivery</span>
                        <span className="text-[#FFC82C]">LIVE</span>
                      </div>
                      <div className="aspect-[16/9] sm:aspect-[10/5] overflow-hidden bg-black">
                        <img
                          src="/images/portfolio/rotiwala-instagram-profile.png"
                          alt="RotiWala managed Instagram profile by DigiBuddy4U"
                          className="w-full h-full object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#0E2244] border border-white/10 p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#18D5E8]">
                          Location
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-white mt-1 m-0">
                          Sarkhej, Ahmedabad
                        </p>
                      </div>
                      <div className="bg-[#0E2244] border border-white/10 p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFC82C]">
                          Order Funnel
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-white mt-1 m-0">
                          WhatsApp Direct
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Vertical 9:16 Client Reel Stage */}
                  <div className="col-span-8 sm:col-span-5 mx-auto sm:mx-0 w-full max-w-[260px] sm:max-w-none shadow-[0_32px_70px_-20px_rgba(0,0,0,0.75)]">
                    <VerticalReelStage
                      videoSrc={featuredProject.reelVideoSrc}
                      poster={featuredProject.reelPoster}
                      logo={featuredProject.logo}
                      client={featuredProject.client}
                      handle={`@${featuredProject.instagramHandle}`}
                      label="Homestyle Roti Delivery & AI Reels"
                      tag="Client Reel"
                      accentColor="#FFC82C"
                      instagramUrl={featuredProject.instagramUrl}
                      onOpenProject={() => setSelectedProjectId(featuredProject.id)}
                      compact
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* =================================================================
          4. ASYMMETRIC PROJECT GALLERY — Varied Editorial Compositions
          ================================================================= */}
      <section className="relative bg-[#F8F7F3] py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          style={{ backgroundImage: PAPER_GRAIN_BG }}
          className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
        />

        <div className="site-container max-w-[1320px] relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10 pb-4 border-b border-[#08172F]/15">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0866FF]">
                {activeFilter === 'All Work' ? 'Selected Case Archive' : `Filtered · ${activeFilter}`}
              </span>
              <h2
                style={DISPLAY_FONT_STYLE}
                className="uppercase tracking-[-0.005em] leading-[0.9] text-[#08172F] text-[clamp(2.2rem,5vw,3.8rem)] mt-1 m-0"
              >
                {activeFilter === 'All Work' ? 'More Client Work.' : `${activeFilter}.`}
              </h2>
            </div>

            {activeFilter !== 'All Work' && (
              <button
                type="button"
                onClick={() => setActiveFilter('All Work')}
                className="self-start sm:self-auto text-xs font-bold uppercase tracking-[0.16em] text-[#0866FF] hover:text-[#08172F] underline underline-offset-4 transition-colors"
              >
                Reset to All Work
              </button>
            )}
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((project, idx) => {
                // Determine unique editorial span & visual treatment per project
                const id = project.id;
                const isSingleFiltered = filteredGallery.length <= 2;

                let colSpan = 'md:col-span-6 lg:col-span-6';
                if (!isSingleFiltered) {
                  if (id === 'chapa-kazi') colSpan = 'md:col-span-7 lg:col-span-7';
                  else if (id === 'zam-zam-jewellers') colSpan = 'md:col-span-5 lg:col-span-5';
                  else if (id === 'lutf-jewellers') colSpan = 'md:col-span-5 lg:col-span-5';
                  else if (id === 'al-hamd-jewellers') colSpan = 'md:col-span-7 lg:col-span-7';
                  else if (id === 'zahra-physiotherapy') colSpan = 'md:col-span-5 lg:col-span-4';
                  else if (id === 'digibuddy-web-platform') colSpan = 'md:col-span-7 lg:col-span-8';
                  else if (id === 'digibuddy-crm-suite') colSpan = 'md:col-span-12 lg:col-span-12';
                  else if (id === 'rotiwala') colSpan = 'md:col-span-12 lg:col-span-7';
                }

                const openModal = () => setSelectedProjectId(project.id);

                // --- Variant A: Website / Browser Showcase (RotiWala when filtered, or DigiBuddy4U Web Platform) ---
                if (id === 'digibuddy-web-platform') {
                  return (
                    <motion.article
                      key={id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      onClick={openModal}
                      className={`${colSpan} group cursor-pointer bg-[#08172F] text-white p-5 sm:p-7 flex flex-col justify-between gap-6 border border-[#08172F] hover:border-[#0866FF] transition-colors`}
                    >
                      <BrowserFrame url={project.browserUrl} dark>
                        <div className="relative aspect-[16/8] sm:aspect-[16/7.5] overflow-hidden bg-[#040B18]">
                          <img
                            src={project.secondaryImage || project.previewImage}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-[#08172F]/75 via-transparent to-[#0866FF]/20" />
                          <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#0866FF] text-white font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                            Live Production Website
                          </span>
                        </div>
                      </BrowserFrame>

                      <div className="flex flex-wrap items-end justify-between gap-4">
                        <div className="space-y-1.5 max-w-xl">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFC82C]">
                            {project.index} · {project.industry}
                          </span>
                          <h3
                            style={DISPLAY_FONT_STYLE}
                            className="text-2xl sm:text-4xl uppercase tracking-wide text-white leading-[0.95] m-0"
                          >
                            {project.client}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 m-0">
                            {project.shortTag}
                          </p>
                        </div>

                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FFC82C]">
                          <span>Inspect Build</span>
                          <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </motion.article>
                  );
                }

                // --- Variant B: Software Architecture Showcase (Full-Width Horizontal Split) ---
                if (id === 'digibuddy-crm-suite') {
                  return (
                    <motion.article
                      key={id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      onClick={openModal}
                      className={`${colSpan} group cursor-pointer bg-[#0B1D3B] text-white border border-white/10 hover:border-[#18D5E8] transition-colors p-5 sm:p-8`}
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                        <div className="lg:col-span-5 space-y-4">
                          <span className="inline-block px-2.5 py-1 bg-[#18D5E8]/15 border border-[#18D5E8]/40 text-[#18D5E8] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                            {project.index} · {project.industry}
                          </span>
                          <h3
                            style={DISPLAY_FONT_STYLE}
                            className="text-3xl sm:text-4xl lg:text-5xl uppercase leading-[0.92] tracking-wide text-white m-0"
                          >
                            {project.client}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed m-0">
                            {project.tagline}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {project.services.slice(0, 4).map((s) => (
                              <span
                                key={s}
                                className="px-2.5 py-1 bg-white/5 border border-white/15 text-[11px] text-slate-200"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                          <div className="pt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FFC82C]">
                            <span>View Architecture</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          <BrowserFrame url={project.browserUrl} dark>
                            <div className="grid grid-cols-12 bg-[#040D1C]">
                              <div className="col-span-5 sm:col-span-4 relative aspect-[3/4] sm:aspect-auto overflow-hidden border-r border-white/10">
                                <img
                                  src={project.previewImage}
                                  alt="DigiBuddy4U custom software stack"
                                  loading="lazy"
                                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                                />
                              </div>
                              <div className="col-span-7 sm:col-span-8 p-4 sm:p-6 flex flex-col justify-between gap-4">
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#18D5E8]">
                                    <span>System Modules</span>
                                    <span>Live</span>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2.5">
                                    {[
                                      'Leads CRM',
                                      'Staff RBAC',
                                      'PDF Engine',
                                      'WhatsApp API',
                                    ].map((mod) => (
                                      <div
                                        key={mod}
                                        className="p-2.5 sm:p-3 bg-white/[0.04] border border-white/10 text-[11px] font-semibold text-white flex items-center justify-between"
                                      >
                                        <span>{mod}</span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#28C840]" />
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                <p className="text-[11px] font-mono text-slate-400 m-0">
                                  Node.js · Express · MongoDB · HMAC Webhooks
                                </p>
                              </div>
                            </div>
                          </BrowserFrame>
                        </div>
                      </div>
                    </motion.article>
                  );
                }

                // --- Variant C: Zahra Physiotherapy — Clean Honest Electric Blue Poster ---
                if (id === 'zahra-physiotherapy') {
                  return (
                    <motion.article
                      key={id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      onClick={openModal}
                      className={`${colSpan} group cursor-pointer bg-[#0866FF] text-white p-6 sm:p-8 flex flex-col justify-between gap-8 min-h-[290px] relative overflow-hidden`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-10 -right-8 font-heading font-black text-[9rem] leading-none text-white/[0.08] select-none pointer-events-none"
                        style={DISPLAY_FONT_STYLE}
                      >
                        06
                      </div>

                      <div className="flex items-center justify-between relative z-10">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/90">
                          {project.index} · Client Partner
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-[#FFC82C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>

                      <div className="relative z-10 space-y-3">
                        <h3
                          style={DISPLAY_FONT_STYLE}
                          className="text-4xl sm:text-5xl uppercase leading-[0.9] tracking-wide text-white m-0"
                        >
                          Zahra
                          <br />
                          Physiotherapy
                        </h3>
                        <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-xs m-0">
                          Healthcare &amp; Physiotherapy — Honest partner showcase pending signed campaign assets.
                        </p>
                      </div>
                    </motion.article>
                  );
                }

                // --- Variant D: Chapa Kazi — Wide Deep Navy Editorial Showcase ---
                if (id === 'chapa-kazi') {
                  return (
                    <motion.article
                      key={id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      onClick={openModal}
                      className={`${colSpan} group cursor-pointer relative overflow-hidden bg-[#08172F] text-white min-h-[340px] flex flex-col justify-between p-6 sm:p-8 border border-[#08172F] hover:border-[#0866FF] transition-colors`}
                    >
                      <img
                        src={project.reelPoster || '/images/services/svc-creative-ai.webp'}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#08172F] via-[#08172F]/85 to-[#0866FF]/25" />

                      <div className="relative z-10 flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-16 h-16 bg-white p-1.5 flex items-center justify-center flex-shrink-0 shadow-lg">
                            <img
                              src={project.logo}
                              alt={project.client}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFC82C]">
                              {project.index} · {project.category}
                            </span>
                            <div className="text-[11px] font-mono text-slate-300 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3 text-[#18D5E8]" />
                              {project.location}
                            </div>
                          </div>
                        </div>

                        <ArrowUpRight className="w-6 h-6 text-[#FFC82C] flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>

                      <div className="relative z-10 space-y-4 mt-10">
                        <h3
                          style={DISPLAY_FONT_STYLE}
                          className="text-3xl sm:text-5xl uppercase leading-[0.9] tracking-wide text-white m-0"
                        >
                          {project.client}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed m-0">
                          {project.tagline}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
                          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#18D5E8]">
                            @{project.instagramHandle}
                          </span>
                          <span className="text-xs font-bold uppercase tracking-[0.16em] text-white group-hover:text-[#FFC82C] transition-colors inline-flex items-center gap-1.5">
                            View Deliverables
                            <ChevronRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  );
                }

                // --- Variant E: Zam Zam Jewellers — Vertical Gold & Obsidian Reel Frame ---
                if (id === 'zam-zam-jewellers') {
                  return (
                    <motion.article
                      key={id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      onClick={openModal}
                      className={`${colSpan} group cursor-pointer relative overflow-hidden bg-[#12100B] text-white min-h-[340px] flex flex-col justify-between p-6 sm:p-7 border border-[#F59E0B]/30 hover:border-[#FFC82C] transition-colors`}
                    >
                      <img
                        src={project.reelPoster || '/images/services/svc-social.webp'}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-28 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-[#12100B]/70 via-[#12100B]/60 to-[#090806]" />

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC82C]">
                          <Film className="w-3.5 h-3.5" />
                          {project.index} · Jewellery Reels
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-[#FFC82C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>

                      <div className="relative z-10 my-5 flex justify-center">
                        <div className="w-28 h-28 sm:w-32 sm:h-32 bg-[#0B0F1A] p-1 border border-[#F59E0B]/40 shadow-[0_20px_45px_-10px_rgba(245,158,11,0.3)] transition-transform duration-500 group-hover:scale-105">
                          <img
                            src={project.logo}
                            alt={project.client}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>

                      <div className="relative z-10 space-y-2 text-center">
                        <h3
                          style={DISPLAY_FONT_STYLE}
                          className="text-3xl sm:text-4xl uppercase tracking-wide text-white leading-[0.95] m-0"
                        >
                          {project.client}
                        </h3>
                        <p className="text-xs text-amber-100/85 m-0">
                          916 Hallmarked Gold &middot; Gold Rate Reels &middot; Sarkhej
                        </p>
                      </div>
                    </motion.article>
                  );
                }

                // --- Variant F: Lutf Jewellers — Light Cream Google Maps Browser Mockup ---
                if (id === 'lutf-jewellers') {
                  return (
                    <motion.article
                      key={id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      onClick={openModal}
                      className={`${colSpan} group cursor-pointer bg-white border border-[#08172F]/12 hover:border-[#0866FF] transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5`}
                    >
                      <BrowserFrame url={project.browserUrl} dark={false}>
                        <div className="p-5 sm:p-6 bg-[#FBF7EF] flex flex-col sm:flex-row items-center gap-5">
                          <img
                            src={project.logo}
                            alt={project.client}
                            loading="lazy"
                            className="w-24 h-24 rounded-full object-contain border border-amber-200 bg-[#F4E9D6] p-1 flex-shrink-0 transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="text-center sm:text-left space-y-1.5">
                            <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-900 font-mono text-[10px] font-bold uppercase tracking-wider">
                              Est. 1996 · Verified Maps
                            </span>
                            <p className="text-xs text-[#52627A] leading-relaxed m-0">
                              Google Business Profile setup, Maps pin accuracy &amp; 5-star review QR funnel.
                            </p>
                          </div>
                        </div>
                      </BrowserFrame>

                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0866FF]">
                            {project.index} · Local Discovery
                          </span>
                          <h3
                            style={DISPLAY_FONT_STYLE}
                            className="text-2xl sm:text-3xl uppercase text-[#08172F] leading-none mt-1 m-0"
                          >
                            {project.client}
                          </h3>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-[#08172F] group-hover:text-[#0866FF] transition-colors flex-shrink-0" />
                      </div>
                    </motion.article>
                  );
                }

                // --- Variant G: Al Hamd Jewellers — Obsidian & Gold Editorial Split ---
                if (id === 'al-hamd-jewellers') {
                  return (
                    <motion.article
                      key={id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      onClick={openModal}
                      className={`${colSpan} group cursor-pointer bg-[#0B0C0E] text-white border border-white/10 hover:border-[#FFC82C] transition-colors p-5 sm:p-7 flex flex-col justify-between gap-6`}
                    >
                      <BrowserFrame url={project.browserUrl} dark>
                        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#060606] via-[#15120D] to-[#0B0C0E] flex flex-col sm:flex-row items-center justify-between gap-6">
                          <div className="flex items-center gap-5">
                            <img
                              src={project.logo}
                              alt={project.client}
                              loading="lazy"
                              className="w-24 h-24 rounded-full object-contain border border-[#F59E0B]/40 bg-black p-1 flex-shrink-0 transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="space-y-1">
                              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFC82C]">
                                Bridal Gold Showroom
                              </span>
                              <p className="text-xs sm:text-sm text-slate-200 max-w-sm leading-relaxed m-0">
                                Google Knowledge Panel, bridal category optimization &amp; Click-to-WhatsApp inquiry flow.
                              </p>
                            </div>
                          </div>
                        </div>
                      </BrowserFrame>

                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400">
                            {project.index} · Google Business &amp; Maps
                          </span>
                          <h3
                            style={DISPLAY_FONT_STYLE}
                            className="text-2xl sm:text-4xl uppercase text-white leading-none mt-1 m-0"
                          >
                            Al Hamd Jewellers
                          </h3>
                        </div>
                        <ArrowUpRight className="w-6 h-6 text-[#FFC82C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
                      </div>
                    </motion.article>
                  );
                }

                // --- Variant H: RotiWala when viewed inside a filtered tab ---
                return (
                  <motion.article
                    key={id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    onClick={openModal}
                    className={`${colSpan} group cursor-pointer bg-[#08172F] text-white border border-white/15 hover:border-[#FFC82C] transition-colors overflow-hidden flex flex-col`}
                  >
                    <div className="relative aspect-[16/8] overflow-hidden bg-black">
                      <img
                        src={project.previewImage || project.logo}
                        alt={project.client}
                        loading="lazy"
                        className="w-full h-full object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={project.logo}
                          alt={project.client}
                          className="w-12 h-12 bg-white p-1 object-contain flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFC82C]">
                            {project.index} · {project.category}
                          </span>
                          <h3
                            style={DISPLAY_FONT_STYLE}
                            className="text-2xl sm:text-3xl uppercase text-white truncate m-0"
                          >
                            {project.client}
                          </h3>
                        </div>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-[#FFC82C] flex-shrink-0" />
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* =================================================================
          5. MOTION SHOWCASE — Three Vertical Client Reels Side by Side
          ================================================================= */}
      <section className="bg-[#08172F] text-white py-14 sm:py-18 lg:py-22 border-t border-white/10">
        <div className="site-container max-w-[1320px] space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/15">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#18D5E8]">
                Vertical Video · 9:16 Production
              </span>
              <h2
                style={DISPLAY_FONT_STYLE}
                className="uppercase tracking-[-0.005em] leading-[0.9] text-[clamp(2.6rem,6vw,4.8rem)] text-white mt-1 m-0"
              >
                Motion In <span className="text-[#FFC82C]">Frame</span>.
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed m-0">
              Built for retention on Instagram Reels &amp; Shorts. Click any frame to inspect deliverables or watch directly on each client&apos;s live profile.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-7">
            {MOTION_REELS.map((reel, idx) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <VerticalReelStage
                  videoSrc={reel.videoSrc}
                  poster={reel.poster}
                  logo={reel.logo}
                  client={reel.client}
                  handle={reel.handle}
                  label={reel.label}
                  tag={reel.tag}
                  accentColor={reel.accentColor}
                  instagramUrl={reel.instagramUrl}
                  onOpenProject={() => setSelectedProjectId(reel.projectId)}
                />
              </motion.div>
            ))}
          </div>

          {/* Subtle Honesty & Verification Bar */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300">
            <div className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#18D5E8] flex-shrink-0" />
              <span>
                Transparency pledge: genuine client scopes only — no inflated follower counts or fabricated case study statistics.
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Autoplay · Muted · Viewport Optimized
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. FINAL CTA — "Your Brand Could Be Next." + Yellow Animated Arrow
          ================================================================= */}
      <section className="relative bg-[#F8F7F3] py-16 sm:py-22 lg:py-24 overflow-hidden border-t border-[#08172F]/10">
        <div
          aria-hidden="true"
          style={{ backgroundImage: PAPER_GRAIN_BG }}
          className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
        />

        <div className="site-container max-w-[1320px] relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 sm:gap-10">
          <div className="space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#0866FF]">
              Start A Project
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={DISPLAY_FONT_STYLE}
              className="uppercase tracking-[-0.01em] leading-[0.88] text-[#08172F] text-[clamp(3rem,8.8vw,7rem)] m-0"
            >
              Your Brand
              <br />
              Could Be <span className="text-[#0866FF]">Next</span>
              <span className="text-[#FFC82C]">.</span>
            </motion.h2>
          </div>

          <Link
            to="/contact"
            aria-label="Contact DigiBuddy4U to start your project"
            className="group self-start md:self-end flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#FFC82C] text-[#08172F] flex items-center justify-center shadow-[0_22px_48px_-16px_rgba(8,23,47,0.35)] transition-transform duration-300 hover:scale-110 active:scale-95"
          >
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center justify-center"
            >
              <ArrowRight
                className="w-10 h-10 sm:w-14 sm:h-14 transition-transform duration-300 group-hover:translate-x-1.5"
                strokeWidth={2.2}
              />
            </motion.span>
          </Link>
        </div>
      </section>

      {/* =================================================================
          7. INTERACTIVE PROJECT DETAILS MODAL
          ================================================================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-[100] bg-[#030D1C]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.client} project details`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F8F7F3] text-[#08172F] border border-[#08172F]/20 shadow-2xl"
            >
              {/* Modal Dark Visual Header */}
              <div className="bg-[#08172F] text-white p-5 sm:p-8 relative">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 bg-white/10 hover:bg-[#FFC82C] hover:text-[#08172F] text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col sm:flex-row sm:items-center gap-5 pr-12">
                  {selectedProject.logo && (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white p-2 flex items-center justify-center flex-shrink-0">
                      <img
                        src={selectedProject.logo}
                        alt={selectedProject.client}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC82C]">
                        {selectedProject.index || '01'} · {selectedProject.industry}
                      </span>
                      <span className="px-2 py-0.5 bg-[#0866FF]/25 border border-[#0866FF]/50 text-[10px] font-mono text-blue-100 uppercase tracking-wider">
                        {selectedProject.status}
                      </span>
                    </div>
                    <h3
                      style={DISPLAY_FONT_STYLE}
                      className="text-3xl sm:text-5xl uppercase leading-[0.9] tracking-wide text-white m-0"
                    >
                      {selectedProject.client}
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1.5 m-0">
                      <MapPin className="w-3.5 h-3.5 text-[#18D5E8]" />
                      {selectedProject.location}
                    </p>
                  </div>
                </div>

                {/* Verified Facts Bar (no fake metrics) */}
                {Array.isArray(selectedProject.verifiedHighlights) && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/15">
                    {selectedProject.verifiedHighlights.map((item) => (
                      <div key={item.label} className="bg-white/[0.05] border border-white/10 p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#18D5E8]">
                          {item.label}
                        </span>
                        <span className="block text-xs sm:text-sm font-bold text-white mt-0.5">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-8 space-y-6">
                {/* Campaign Visual Preview (only when real image exists) */}
                {selectedProject.previewImage && (
                  <div className="overflow-hidden border border-[#08172F]/15 bg-[#08172F]">
                    <img
                      src={selectedProject.previewImage}
                      alt={`${selectedProject.client} campaign preview`}
                      className="w-full max-h-[300px] object-cover object-left"
                    />
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#0866FF] mb-2">
                    Project Overview
                  </h4>
                  <p className="text-sm sm:text-base text-[#172033] leading-relaxed m-0">
                    {selectedProject.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                  {/* Deliverables */}
                  {Array.isArray(selectedProject.deliverables) &&
                    selectedProject.deliverables.length > 0 && (
                      <div className="md:col-span-7 space-y-3">
                        <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#08172F] m-0">
                          Actual Deliverables
                        </h4>
                        <ul className="space-y-2.5 m-0 p-0 list-none">
                          {selectedProject.deliverables.map((del) => (
                            <li
                              key={del}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0866FF] flex-shrink-0 mt-0.5" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  {/* Services / Scope */}
                  {Array.isArray(selectedProject.scope) &&
                    selectedProject.scope.length > 0 && (
                      <div className="md:col-span-5 space-y-3">
                        <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#08172F] m-0">
                          Project Scope
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.scope.map((item) => (
                            <span
                              key={item}
                              className="px-3 py-1.5 bg-white border border-[#08172F]/15 text-[#08172F] text-xs font-semibold"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                </div>

                {/* Links & Actions */}
                <div className="pt-5 border-t border-[#08172F]/12 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`https://wa.me/${BRAND.phoneRaw || '916352478028'}?text=${encodeURIComponent(
                        `Hi DigiBuddy4U! I viewed your work for ${selectedProject.client} on your portfolio and would like to discuss a similar project for my brand.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFC82C] hover:bg-[#FFD45A] text-[#08172F] font-bold text-xs uppercase tracking-[0.14em] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Start Similar Project</span>
                    </a>

                    {selectedProject.instagramUrl && (
                      <a
                        href={selectedProject.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-[#08172F] hover:text-white border border-[#08172F]/20 text-[#08172F] font-bold text-xs uppercase tracking-[0.12em] transition-colors"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {selectedProject.googleBusinessUrl && (
                      <a
                        href={selectedProject.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-[#08172F] hover:text-white border border-[#08172F]/20 text-[#08172F] font-bold text-xs uppercase tracking-[0.12em] transition-colors"
                      >
                        <span>Google Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {selectedProject.websiteUrl && (
                      <a
                        href={selectedProject.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-[#0866FF] hover:text-white border border-[#08172F]/20 text-[#08172F] font-bold text-xs uppercase tracking-[0.12em] transition-colors"
                      >
                        <span>Visit Website</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {selectedProject.caseStudyUrl && (
                      <Link
                        to={selectedProject.caseStudyUrl}
                        onClick={() => setSelectedProjectId(null)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#08172F] hover:bg-[#0866FF] text-white font-bold text-xs uppercase tracking-[0.12em] transition-colors"
                      >
                        <span>Full Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>

                  {/* Next / Prev Project Switcher */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleOpenPrev}
                      aria-label="Previous project"
                      className="w-9 h-9 bg-white hover:bg-[#08172F] hover:text-white border border-[#08172F]/20 text-[#08172F] flex items-center justify-center transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenNext}
                      aria-label="Next project"
                      className="w-9 h-9 bg-white hover:bg-[#08172F] hover:text-white border border-[#08172F]/20 text-[#08172F] flex items-center justify-center transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

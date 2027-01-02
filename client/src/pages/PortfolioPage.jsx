import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Film,
  Globe,
  Image as ImageIcon,
  Layers,
  MapPin,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { InstagramIcon } from '../components/common/SocialIcons';
import { BRAND } from '../utils/brandConstants';
import { PORTFOLIO_PROJECTS } from '../utils/portfolioData';
import { api } from '../utils/api';
import { getOrganizationSchema, getBreadcrumbSchema } from '../utils/seoConfig';

/**
 * Curated metadata mapped strictly to DigiBuddy4U's verified existing clients.
 * - Zero generic stock camera images or invented visuals.
 * - Authentic brand emblems displayed at true resolution inside clean studio frames.
 * - Dynamic Instagram stats & media render ONLY when real Meta API data is retrieved.
 */
const CLIENT_META = {
  rotiwala: {
    index: '01',
    shortName: 'RotiWala',
    shortCategory: 'Food & Delivery',
    emblemBg: 'bg-[#FFF8EE] border-[#F5D6B3]',
    caseStudyUrl: '/case-studies/rotiwala',
    hasReels: true,
    hasPosts: true,
    reelVideoSrc: null, // Drop '/videos/rotiwala-reel.mp4' when ready for inline modal player
  },
  'chapa-kazi': {
    index: '02',
    shortName: 'Chapa Kazi',
    shortCategory: 'UAE B2B Consulting',
    emblemBg: 'bg-[#F0F6FF] border-[#CFE0FB]',
    hasReels: true,
    hasPosts: true,
    reelVideoSrc: null,
  },
  'zam-zam-jewellers': {
    index: '03',
    shortName: 'Zam Zam',
    shortCategory: 'Fine Jewellery',
    emblemBg: 'bg-[#0B0F1A] border-[#E8C56E]/40',
    hasReels: true,
    hasPosts: true,
    reelVideoSrc: null,
  },
  'lutf-jewellers': {
    index: '04',
    shortName: 'Lutf Jewellers',
    shortCategory: 'Google Maps & Local',
    emblemBg: 'bg-[#FBF5E8] border-[#E8D5B0]',
    hasReels: false,
    hasPosts: false,
    websiteLabel: 'Google Business Profile',
    websiteDomain: 'share.google/JNYv8RzAqdyDbNLcJ',
  },
  'al-hamd-jewellers': {
    index: '05',
    shortName: 'Al Hamd',
    shortCategory: 'Bridal Jewellery',
    emblemBg: 'bg-[#0D0C0B] border-[#E5C158]/35',
    hasReels: false,
    hasPosts: false,
    websiteLabel: 'Google Business Profile',
    websiteDomain: 'share.google/ozRBjHWwiKZGfk8Wa',
  },
};

const ZAHRA_PARTNER = {
  id: 'zahra-physiotherapy',
  slug: 'zahra-physiotherapy',
  index: '06',
  shortName: 'Zahra Physio',
  shortCategory: 'Healthcare',
  client: 'Zahra Physiotherapy',
  title: 'Zahra Physiotherapy – Healthcare Digital Presence',
  tagline: 'Patient-first digital presence and brand communication for a physiotherapy clinic.',
  industry: 'Healthcare & Physiotherapy',
  category: 'Healthcare',
  location: 'Ahmedabad, India',
  status: 'Active Partner',
  isTypographic: true,
  hasReels: false,
  hasPosts: false,
  emblemBg: 'bg-[#0866F5] border-[#0866F5]',
  services: [
    'Digital Brand Direction',
    'Social Media Strategy',
    'Patient Awareness Content',
  ],
  overview:
    'DigiBuddy4U partners with Zahra Physiotherapy to establish a clear, trustworthy digital presence centered on patient education and local discovery. In line with our verification pledge, campaign visuals are published only after formal client sign-off.',
  scope: [
    'Healthcare Brand Positioning',
    'Patient Education Content Strategy',
    'Social Media Communication',
    'Local Trust & Discovery Setup',
  ],
  deliverables: [
    'Clean, reassuring brand voice tailored for physiotherapy and rehabilitation patients',
    'Structured social media content pillars focused on care awareness',
    'Local consultation inquiry direction for prospective patients',
  ],
};

function formatCount(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return new Intl.NumberFormat('en-IN').format(value);
}

function formatUpdatedAt(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(d);
}

function getApplicableTabs(project, igSnapshot) {
  const tabs = ['Overview'];
  const igMedia = Array.isArray(igSnapshot?.data?.media) ? igSnapshot.data.media : [];
  const hasApiReels = igMedia.some(
    (m) => m.mediaProductType === 'REELS' || m.mediaType === 'VIDEO'
  );
  const hasApiPosts = igMedia.some(
    (m) => m.mediaProductType !== 'REELS' && m.mediaType !== 'VIDEO'
  );

  if (project.hasReels || hasApiReels || project.reelVideoSrc) {
    tabs.push('Reels');
  }
  if (project.hasPosts || hasApiPosts || Boolean(project.instagramUrl)) {
    tabs.push('Posts');
  }
  if (project.websiteUrl || project.googleBusinessUrl) {
    tabs.push('Website');
  }
  return tabs;
}

export default function PortfolioPage() {
  const [backendProjects, setBackendProjects] = useState(PORTFOLIO_PROJECTS);
  const [instagramMap, setInstagramMap] = useState({});
  const [selectedId, setSelectedId] = useState('rotiwala');
  const [activeTab, setActiveTab] = useState('Overview');
  const [detailProjectId, setDetailProjectId] = useState(null);
  const [videoModal, setVideoModal] = useState(null); // { src, poster, title, permalink }

  // Live /api/portfolio sync for approved client records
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

  // Load dynamic Meta Instagram API snapshots (30-min server-side cache, zero tokens exposed)
  useEffect(() => {
    let isMounted = true;
    async function loadInstagram() {
      try {
        const res = await api.get('/instagram');
        if (isMounted && res.success && Array.isArray(res.data)) {
          const map = {};
          res.data.forEach((item) => {
            if (item?.slug) map[item.slug.toLowerCase()] = item;
          });
          setInstagramMap(map);
        }
      } catch {
        // Keep last state; never show fake metrics
      }
    }
    loadInstagram();
    const interval = setInterval(loadInstagram, 30 * 60 * 1000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Assemble all 6 existing verified clients in clean editorial order
  const projects = useMemo(() => {
    const order = [
      'rotiwala',
      'chapa-kazi',
      'zam-zam-jewellers',
      'lutf-jewellers',
      'al-hamd-jewellers',
    ];
    const mapped = backendProjects
      .map((proj) => ({ ...proj, ...(CLIENT_META[proj.id] || {}) }))
      .sort((a, b) => {
        const ia = order.indexOf(a.id);
        const ib = order.indexOf(b.id);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
    return [...mapped, ZAHRA_PARTNER];
  }, [backendProjects]);

  const activeProject = useMemo(
    () => projects.find((p) => p.id === selectedId) || projects[0],
    [projects, selectedId]
  );

  const activeIg = instagramMap[activeProject?.id] || null;
  const activeIgData = activeIg?.data || null;

  const availableTabs = useMemo(
    () => (activeProject ? getApplicableTabs(activeProject, activeIg) : ['Overview']),
    [activeProject, activeIg]
  );

  // Reset media tab to Overview whenever switching to a client lacking the current tab
  const handleSelectClient = useCallback((projectId) => {
    setSelectedId(projectId);
    setActiveTab('Overview');
  }, []);

  const activeIgMedia = useMemo(
    () => (Array.isArray(activeIgData?.media) ? activeIgData.media : []),
    [activeIgData]
  );

  const reelsMedia = useMemo(
    () =>
      activeIgMedia.filter(
        (m) => m.mediaProductType === 'REELS' || m.mediaType === 'VIDEO'
      ),
    [activeIgMedia]
  );

  const postsMedia = useMemo(
    () =>
      activeIgMedia.filter(
        (m) => m.mediaProductType !== 'REELS' && m.mediaType !== 'VIDEO'
      ),
    [activeIgMedia]
  );

  // Detail Modal state & keyboard navigation
  const detailProject = useMemo(
    () => projects.find((p) => p.id === detailProjectId) || null,
    [projects, detailProjectId]
  );
  const detailIndex = useMemo(
    () => projects.findIndex((p) => p.id === detailProjectId),
    [projects, detailProjectId]
  );
  const detailIg = detailProject ? instagramMap[detailProject.id] || null : null;

  const openPrevDetail = useCallback(() => {
    if (!projects.length || detailIndex === -1) return;
    setDetailProjectId(projects[(detailIndex - 1 + projects.length) % projects.length].id);
  }, [projects, detailIndex]);

  const openNextDetail = useCallback(() => {
    if (!projects.length || detailIndex === -1) return;
    setDetailProjectId(projects[(detailIndex + 1) % projects.length].id);
  }, [projects, detailIndex]);

  useEffect(() => {
    if (!detailProject && !videoModal) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (videoModal) setVideoModal(null);
        else setDetailProjectId(null);
      } else if (detailProject && !videoModal) {
        if (e.key === 'ArrowRight') openNextDetail();
        if (e.key === 'ArrowLeft') openPrevDetail();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailProject, videoModal, openNextDetail, openPrevDetail]);

  const handleSidebarKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleSelectClient(projects[(idx + 1) % projects.length].id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      handleSelectClient(projects[(idx - 1 + projects.length) % projects.length].id);
    }
  };

  const hasRealStats = Boolean(
    activeIgData &&
      (formatCount(activeIgData.mediaCount) !== null ||
        formatCount(activeIgData.followersCount) !== null ||
        formatCount(activeIgData.followsCount) !== null)
  );

  const lastUpdatedLabel = formatUpdatedAt(activeIg?.lastUpdatedAt || activeIgData?.lastFetchedAt);

  return (
    <div className="bg-white text-[#071A38] min-h-[calc(100vh-5rem)] flex flex-col">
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

      {/* Compact Studio Explorer Container — Fits inside one desktop viewport */}
      <section className="flex-1 w-full bg-white py-5 sm:py-7 lg:py-8">
        <div className="site-container max-w-[1320px]">
          {/* Compact Top Heading Bar */}
          <div className="flex items-end justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
            <div className="flex items-baseline gap-3 min-w-0">
              <h1 className="font-heading font-extrabold tracking-tight text-2xl sm:text-3xl lg:text-[2.15rem] leading-none text-[#071A38] m-0">
                Selected Work<span className="text-[#FFC629]">.</span>
              </h1>
              <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
                {String(projects.length).padStart(2, '0')} Verified Clients
              </span>
            </div>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#071A38] hover:text-[#0866F5] transition-colors flex-shrink-0"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0866F5] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile / Tablet Horizontal Client Selector */}
          <div
            role="tablist"
            aria-label="Select client project"
            className="flex lg:hidden items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar border-b border-slate-100"
          >
            {projects.map((project) => {
              const isSelected = project.id === activeProject?.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectClient(project.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-full border text-left whitespace-nowrap flex-shrink-0 transition-all ${
                    isSelected
                      ? 'bg-[#0866F5] border-[#0866F5] text-white shadow-sm'
                      : 'bg-white border-slate-200 text-[#071A38] hover:border-[#0866F5]/50'
                  }`}
                >
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt=""
                      className="w-5 h-5 rounded-full object-contain bg-white p-0.5 flex-shrink-0"
                    />
                  ) : (
                    <span
                      className={`w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'bg-[#FFC629] text-[#071A38]' : 'bg-[#0866F5] text-white'
                      }`}
                    >
                      ZP
                    </span>
                  )}
                  <span className="text-xs font-bold">{project.shortName || project.client}</span>
                </button>
              );
            })}
          </div>

          {/* Main Split-Screen Explorer (Desktop: ~30% Left Index | ~70% Right Preview) */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch lg:min-h-[540px]">
            {/* LEFT SIDEBAR (~30%): Elegant Selectable Client Rows */}
            <aside
              aria-label="Client index"
              className="hidden lg:flex lg:flex-col lg:w-[30%] lg:min-w-[270px] lg:max-w-[350px] flex-shrink-0 border-r border-slate-200 pr-5"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B] pb-3 px-2 border-b border-slate-100">
                <span>Client Index</span>
                <span>01 — {String(projects.length).padStart(2, '0')}</span>
              </div>

              <div role="tablist" aria-orientation="vertical" className="divide-y divide-slate-100 flex-1">
                {projects.map((project, idx) => {
                  const isSelected = project.id === activeProject?.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectClient(project.id)}
                      onKeyDown={(e) => handleSidebarKeyDown(e, idx)}
                      className={`group relative w-full py-3.5 px-3 flex items-center gap-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0866F5] ${
                        isSelected ? 'bg-[#EBF3FE]/70' : 'hover:bg-slate-50/90'
                      }`}
                    >
                      {/* Active Electric Blue Left Bar */}
                      {isSelected && (
                        <motion.span
                          layoutId="activeClientBar"
                          transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#0866F5]"
                        />
                      )}

                      <span
                        className={`font-mono text-[10px] font-semibold w-4 flex-shrink-0 transition-colors ${
                          isSelected ? 'text-[#0866F5]' : 'text-slate-400'
                        }`}
                      >
                        {project.index || String(idx + 1).padStart(2, '0')}
                      </span>

                      {/* Original Client Logo */}
                      {project.logo ? (
                        <div
                          className={`w-10 h-10 rounded-lg border overflow-hidden flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                            isSelected ? 'scale-105' : 'group-hover:scale-105'
                          } ${project.emblemBg || 'bg-white border-slate-200'}`}
                        >
                          <img
                            src={project.logo}
                            alt={`${project.client} logo`}
                            className="w-full h-full object-contain p-0.5"
                          />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-[#0866F5] text-white font-heading font-extrabold text-xs flex items-center justify-center flex-shrink-0">
                          ZP
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div
                          className={`font-heading font-bold text-sm truncate transition-colors ${
                            isSelected
                              ? 'text-[#0866F5]'
                              : 'text-[#071A38] group-hover:text-[#0866F5]'
                          }`}
                        >
                          {project.client}
                        </div>
                        <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                          {project.shortCategory || project.category}
                        </div>
                      </div>

                      <ArrowRight
                        className={`w-3.5 h-3.5 flex-shrink-0 transition-all ${
                          isSelected
                            ? 'text-[#0866F5] translate-x-0 opacity-100'
                            : 'text-slate-300 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Minimal Studio Note */}
              <div className="pt-4 mt-2 border-t border-slate-100 px-2 flex items-center justify-between text-[11px] text-[#64748B]">
                <span>Use ↑ ↓ keys to browse</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#071A38]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC629]" />
                  Verified
                </span>
              </div>
            </aside>

            {/* RIGHT PREVIEW PANEL (~70%): Smooth Animated Project Showcase */}
            <div className="flex-1 min-w-0 flex flex-col">
              <AnimatePresence mode="wait">
                {activeProject && (
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-1 flex flex-col justify-between bg-[#F8FAFC] border border-slate-200/90 rounded-2xl p-5 sm:p-7"
                  >
                    {/* Top Row: Client Header & Primary Actions */}
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200/80">
                        <div className="flex items-start gap-4 min-w-0">
                          {activeProject.logo ? (
                            <div
                              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl border flex items-center justify-center flex-shrink-0 overflow-hidden shadow-xs ${
                                activeProject.emblemBg || 'bg-white border-slate-200'
                              }`}
                            >
                              <img
                                src={activeProject.logo}
                                alt={`${activeProject.client} logo`}
                                className="w-full h-full object-contain p-1"
                              />
                            </div>
                          ) : (
                            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#0866F5] text-white font-heading font-extrabold text-xl flex items-center justify-center flex-shrink-0">
                              ZP
                            </div>
                          )}

                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0866F5]">
                                {activeProject.index} · {activeProject.industry}
                              </span>
                              <span className="w-1 h-1 rounded-full bg-[#FFC629]" />
                              <span className="text-[11px] text-[#64748B] inline-flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-slate-400" />
                                {activeProject.location}
                              </span>
                            </div>

                            <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-[1.75rem] leading-tight text-[#071A38] m-0">
                              {activeProject.client}
                            </h2>

                            <p className="text-xs sm:text-sm text-[#52627A] m-0 leading-snug max-w-xl">
                              {activeProject.tagline}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => setDetailProjectId(activeProject.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0866F5] hover:bg-[#0652C7] text-white text-xs font-bold transition-colors whitespace-nowrap"
                          >
                            <span>View Project</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          {activeProject.instagramUrl ? (
                            <a
                              href={activeProject.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#071A38] hover:text-white border border-slate-200 text-[#071A38] text-xs font-semibold transition-colors whitespace-nowrap"
                            >
                              <InstagramIcon className="w-3.5 h-3.5" />
                              <span>View Instagram</span>
                            </a>
                          ) : activeProject.googleBusinessUrl ? (
                            <a
                              href={activeProject.googleBusinessUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#071A38] hover:text-white border border-slate-200 text-[#071A38] text-xs font-semibold transition-colors whitespace-nowrap"
                            >
                              <Globe className="w-3.5 h-3.5" />
                              <span>Google Profile</span>
                            </a>
                          ) : null}
                        </div>
                      </div>

                      {/* Small Media Tabs — Only Applicable Tabs Rendered */}
                      <div className="flex items-center justify-between gap-4 border-b border-slate-200">
                        <div
                          role="tablist"
                          aria-label={`${activeProject.client} media tabs`}
                          className="flex items-center gap-5 overflow-x-auto no-scrollbar"
                        >
                          {availableTabs.map((tab) => {
                            const isActive = activeTab === tab;
                            return (
                              <button
                                key={tab}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveTab(tab)}
                                className={`relative pb-2.5 text-xs font-bold tracking-wide whitespace-nowrap transition-colors ${
                                  isActive
                                    ? 'text-[#0866F5]'
                                    : 'text-[#64748B] hover:text-[#071A38]'
                                }`}
                              >
                                {tab}
                                {isActive && (
                                  <motion.span
                                    layoutId="previewMediaTab"
                                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0866F5]"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {hasRealStats && lastUpdatedLabel && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 pb-2.5 text-[10px] font-mono text-[#64748B]">
                            <Clock className="w-3 h-3 text-[#0866F5]" />
                            {activeIg?.isCachedFallback ? 'Cached' : 'Synced'} {lastUpdatedLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Dynamic Tab Body */}
                    <div className="flex-1 py-5">
                      <AnimatePresence mode="wait">
                        {activeTab === 'Overview' && (
                          <motion.div
                            key="tab-overview"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                            className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start"
                          >
                            {/* Left: Concise Scope & Real Deliverables */}
                            <div className="xl:col-span-7 space-y-4">
                              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed m-0">
                                {activeProject.overview}
                              </p>

                              {/* Dynamic Instagram Stats — Rendered ONLY when real Meta API data exists */}
                              {hasRealStats && (
                                <div className="grid grid-cols-3 gap-2.5 pt-1">
                                  {[
                                    { label: 'Posts', value: formatCount(activeIgData.mediaCount) },
                                    {
                                      label: 'Followers',
                                      value: formatCount(activeIgData.followersCount),
                                    },
                                    {
                                      label: 'Following',
                                      value: formatCount(activeIgData.followsCount),
                                    },
                                  ].map((stat) => (
                                    <div
                                      key={stat.label}
                                      className="rounded-xl bg-white border border-slate-200 px-3 py-2.5"
                                    >
                                      <div className="font-heading font-extrabold text-base sm:text-lg text-[#071A38] leading-none">
                                        {stat.value ?? '—'}
                                      </div>
                                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] mt-1">
                                        {stat.label}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Verified Deliverables List */}
                              <div className="space-y-2 pt-1">
                                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#64748B]">
                                  Delivered Scope
                                </span>
                                <ul className="space-y-1.5 m-0 p-0 list-none">
                                  {(activeProject.deliverables || []).slice(0, 3).map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2 text-xs text-[#172033] leading-relaxed"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0866F5] flex-shrink-0 mt-0.5" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Right: Authentic Brand Identity Frame OR Real API Media Strip */}
                            <div className="xl:col-span-5 space-y-3">
                              {activeIgMedia.length > 0 ? (
                                <div className="grid grid-cols-3 gap-2">
                                  {activeIgMedia.slice(0, 6).map((item) => {
                                    const isVideo =
                                      item.mediaProductType === 'REELS' ||
                                      item.mediaType === 'VIDEO';
                                    const thumb = item.thumbnailUrl || item.mediaUrl;
                                    return (
                                      <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => {
                                          if (isVideo && item.mediaUrl) {
                                            setVideoModal({
                                              src: item.mediaUrl,
                                              poster: thumb,
                                              title: activeProject.client,
                                              permalink: item.permalink,
                                            });
                                          } else {
                                            window.open(
                                              item.permalink || activeProject.instagramUrl,
                                              '_blank',
                                              'noopener,noreferrer'
                                            );
                                          }
                                        }}
                                        className="group relative aspect-square rounded-xl overflow-hidden bg-[#071A38] border border-slate-200 hover:border-[#0866F5] transition-colors"
                                      >
                                        {thumb ? (
                                          <img
                                            src={thumb}
                                            alt={item.caption || activeProject.client}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                          />
                                        ) : (
                                          <div className="w-full h-full flex items-center justify-center text-white/60">
                                            <ImageIcon className="w-4 h-4" />
                                          </div>
                                        )}
                                        <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#071A38]/80 text-white flex items-center justify-center">
                                          {isVideo ? (
                                            <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                                          ) : item.mediaType === 'CAROUSEL_ALBUM' ? (
                                            <Layers className="w-2.5 h-2.5" />
                                          ) : (
                                            <ImageIcon className="w-2.5 h-2.5" />
                                          )}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              ) : (
                                <div
                                  className={`rounded-2xl border p-6 flex flex-col items-center justify-center text-center gap-3 min-h-[210px] ${
                                    activeProject.isTypographic
                                      ? 'bg-[#0866F5] border-[#0866F5] text-white'
                                      : activeProject.emblemBg || 'bg-white border-slate-200'
                                  }`}
                                >
                                  {activeProject.isTypographic ? (
                                    <>
                                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFC629]">
                                        Client Partner
                                      </span>
                                      <div className="font-heading font-extrabold text-2xl leading-tight">
                                        Zahra
                                        <br />
                                        Physiotherapy
                                      </div>
                                      <p className="text-[11px] text-blue-100 max-w-[200px] m-0">
                                        Campaign visuals published upon formal client sign-off.
                                      </p>
                                    </>
                                  ) : (
                                    <>
                                      <img
                                        src={activeProject.logo}
                                        alt={activeProject.client}
                                        className="w-24 h-24 object-contain"
                                      />
                                      <div
                                        className={`text-[11px] font-mono uppercase tracking-[0.16em] ${
                                          activeProject.emblemBg?.includes('bg-[#0')
                                            ? 'text-[#FFC629]'
                                            : 'text-[#52627A]'
                                        }`}
                                      >
                                        {activeProject.instagramHandle
                                          ? `@${activeProject.instagramHandle}`
                                          : activeProject.status}
                                      </div>
                                    </>
                                  )}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}

                        {activeTab === 'Reels' && (
                          <motion.div
                            key="tab-reels"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                          >
                            {activeProject.reelVideoSrc || reelsMedia.length > 0 ? (
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                {activeProject.reelVideoSrc && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setVideoModal({
                                        src: activeProject.reelVideoSrc,
                                        title: `${activeProject.client} — Reel`,
                                        permalink: activeProject.instagramUrl,
                                      })
                                    }
                                    className="group relative aspect-[9/14] rounded-xl overflow-hidden bg-[#071A38] border border-slate-200 hover:border-[#0866F5] flex flex-col items-center justify-center p-4 text-white"
                                  >
                                    <div className="w-12 h-12 rounded-full bg-[#FFC629] text-[#071A38] flex items-center justify-center mb-2 transition-transform group-hover:scale-110">
                                      <Play className="w-5 h-5 fill-current ml-0.5" />
                                    </div>
                                    <span className="text-xs font-bold">Play Reel</span>
                                  </button>
                                )}

                                {reelsMedia.slice(0, 4).map((item) => {
                                  const thumb = item.thumbnailUrl || item.mediaUrl;
                                  return (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => {
                                        if (item.mediaUrl) {
                                          setVideoModal({
                                            src: item.mediaUrl,
                                            poster: thumb,
                                            title: activeProject.client,
                                            permalink: item.permalink,
                                          });
                                        } else {
                                          window.open(
                                            item.permalink || activeProject.instagramUrl,
                                            '_blank',
                                            'noopener,noreferrer'
                                          );
                                        }
                                      }}
                                      className="group relative aspect-[9/14] rounded-xl overflow-hidden bg-[#071A38] border border-slate-200 hover:border-[#0866F5] transition-colors"
                                    >
                                      {thumb && (
                                        <img
                                          src={thumb}
                                          alt={item.caption || `${activeProject.client} reel`}
                                          loading="lazy"
                                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                      )}
                                      <div className="absolute inset-0 bg-[#071A38]/25 group-hover:bg-[#071A38]/40 transition-colors flex items-center justify-center">
                                        <span className="w-10 h-10 rounded-full bg-[#FFC629] text-[#071A38] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                                          <Play className="w-4 h-4 fill-current ml-0.5" />
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-start gap-3.5">
                                  <div className="w-11 h-11 rounded-xl bg-[#EBF3FE] text-[#0866F5] flex items-center justify-center flex-shrink-0">
                                    <Film className="w-5 h-5" />
                                  </div>
                                  <div className="space-y-1">
                                    <h3 className="font-heading font-bold text-sm text-[#071A38] m-0">
                                      {activeProject.client} Reels
                                    </h3>
                                    <p className="text-xs text-[#52627A] m-0 max-w-md leading-relaxed">
                                      Live reel thumbnails load automatically once the authorized Meta Instagram API token is synced. You can browse published reels directly on Instagram.
                                    </p>
                                  </div>
                                </div>
                                {activeProject.instagramUrl && (
                                  <a
                                    href={activeProject.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#071A38] hover:bg-[#0866F5] text-white text-xs font-bold whitespace-nowrap self-start sm:self-auto transition-colors"
                                  >
                                    <span>Open Reels</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                  </a>
                                )}
                              </div>
                            )}
                          </motion.div>
                        )}

                        {activeTab === 'Posts' && (
                          <motion.div
                            key="tab-posts"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                          >
                            {postsMedia.length > 0 ? (
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {postsMedia.slice(0, 6).map((item) => {
                                  const thumb = item.thumbnailUrl || item.mediaUrl;
                                  return (
                                    <a
                                      key={item.id}
                                      href={item.permalink || activeProject.instagramUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="group relative aspect-square rounded-xl overflow-hidden bg-white border border-slate-200 hover:border-[#0866F5] transition-colors"
                                    >
                                      {thumb && (
                                        <img
                                          src={thumb}
                                          alt={item.caption || `${activeProject.client} post`}
                                          loading="lazy"
                                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                      )}
                                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#071A38]/75 text-white flex items-center justify-center">
                                        {item.mediaType === 'CAROUSEL_ALBUM' ? (
                                          <Layers className="w-3 h-3" />
                                        ) : (
                                          <ImageIcon className="w-3 h-3" />
                                        )}
                                      </span>
                                    </a>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-start gap-3.5">
                                  <div className="w-11 h-11 rounded-xl bg-[#EBF3FE] text-[#0866F5] flex items-center justify-center flex-shrink-0">
                                    <InstagramIcon className="w-5 h-5" />
                                  </div>
                                  <div className="space-y-1">
                                    <h3 className="font-heading font-bold text-sm text-[#071A38] m-0">
                                      @{activeProject.instagramHandle} Posts
                                    </h3>
                                    <p className="text-xs text-[#52627A] m-0 max-w-md leading-relaxed">
                                      Latest posts and carousels appear here automatically after the Meta Instagram API sync completes. View the live feed directly on Instagram.
                                    </p>
                                  </div>
                                </div>
                                {activeProject.instagramUrl && (
                                  <a
                                    href={activeProject.instagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#071A38] hover:bg-[#0866F5] text-white text-xs font-bold whitespace-nowrap self-start sm:self-auto transition-colors"
                                  >
                                    <span>View Posts</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                )}
                              </div>
                            )}
                          </motion.div>
                        )}

                        {activeTab === 'Website' && (
                          <motion.div
                            key="tab-website"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                          >
                            <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
                              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2 text-[11px] font-mono text-[#52627A]">
                                <span className="w-2 h-2 rounded-full bg-slate-300" />
                                <span className="w-2 h-2 rounded-full bg-slate-300" />
                                <span className="w-2 h-2 rounded-full bg-slate-300" />
                                <span className="ml-2 truncate">
                                  {activeProject.websiteDomain ||
                                    activeProject.websiteUrl ||
                                    activeProject.googleBusinessUrl}
                                </span>
                              </div>
                              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                                <div className="flex items-center gap-4">
                                  {activeProject.logo && (
                                    <div
                                      className={`w-16 h-16 rounded-xl border flex items-center justify-center flex-shrink-0 overflow-hidden ${
                                        activeProject.emblemBg || 'bg-white border-slate-200'
                                      }`}
                                    >
                                      <img
                                        src={activeProject.logo}
                                        alt={activeProject.client}
                                        className="w-full h-full object-contain p-1"
                                      />
                                    </div>
                                  )}
                                  <div className="space-y-1">
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0866F5]">
                                      {activeProject.websiteLabel || 'Live Link'}
                                    </span>
                                    <h3 className="font-heading font-bold text-base text-[#071A38] m-0">
                                      {activeProject.client}
                                    </h3>
                                    <p className="text-xs text-[#52627A] max-w-sm m-0">
                                      Verified business profile, category ranking, showroom details, and direct inquiry access.
                                    </p>
                                  </div>
                                </div>

                                <a
                                  href={
                                    activeProject.websiteUrl || activeProject.googleBusinessUrl
                                  }
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0866F5] hover:bg-[#0652C7] text-white text-xs font-bold whitespace-nowrap self-start sm:self-auto transition-colors"
                                >
                                  <span>Open Live Listing</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Bottom Services Strip & Case Study Link */}
                    <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(activeProject.services || []).slice(0, 4).map((service) => (
                          <span
                            key={service}
                            className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-[#071A38]"
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                      {activeProject.caseStudyUrl && (
                        <Link
                          to={activeProject.caseStudyUrl}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0866F5] hover:text-[#071A38] transition-colors"
                        >
                          <span>Read Full Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailProjectId(null)}
            className="fixed inset-0 z-[100] bg-[#030D1C]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${detailProject.client} project details`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
            >
              <div className="bg-[#071A38] text-white p-5 sm:p-6 relative">
                <button
                  type="button"
                  onClick={() => setDetailProjectId(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-[#FFC629] hover:text-[#071A38] text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4 pr-11">
                  {detailProject.logo ? (
                    <div
                      className={`w-14 h-14 rounded-xl border p-1 flex items-center justify-center flex-shrink-0 ${
                        detailProject.emblemBg || 'bg-white border-white/20'
                      }`}
                    >
                      <img
                        src={detailProject.logo}
                        alt={detailProject.client}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-[#0866F5] text-white font-heading font-extrabold text-xl flex items-center justify-center flex-shrink-0">
                      ZP
                    </div>
                  )}

                  <div className="min-w-0">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFC629]">
                      {detailProject.industry}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-tight m-0 truncate">
                      {detailProject.client}
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5 m-0">
                      <MapPin className="w-3 h-3 text-[#18D5E8]" />
                      {detailProject.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Real API Instagram Stats inside modal only when retrieved */}
                {detailIg?.data && (
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#071A38] inline-flex items-center gap-1.5">
                        <InstagramIcon className="w-3.5 h-3.5 text-[#0866F5]" />
                        @{detailIg.data.username || detailProject.instagramHandle}
                      </span>
                      <span className="text-[10px] font-mono text-[#64748B]">
                        {detailIg.isCachedFallback ? 'Cached snapshot' : 'Meta API synced'}
                        {formatUpdatedAt(detailIg.lastUpdatedAt)
                          ? ` · ${formatUpdatedAt(detailIg.lastUpdatedAt)}`
                          : ''}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {[
                        { label: 'Posts', value: formatCount(detailIg.data.mediaCount) },
                        { label: 'Followers', value: formatCount(detailIg.data.followersCount) },
                        { label: 'Following', value: formatCount(detailIg.data.followsCount) },
                      ].map((s) => (
                        <div key={s.label} className="rounded-lg bg-white border border-slate-200 py-2">
                          <div className="font-heading font-extrabold text-sm text-[#071A38]">
                            {s.value ?? '—'}
                          </div>
                          <div className="text-[10px] font-mono uppercase text-[#64748B]">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#0866F5] mb-1.5">
                    Project Overview
                  </h4>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed m-0">
                    {detailProject.overview}
                  </p>
                </div>

                {Array.isArray(detailProject.deliverables) && detailProject.deliverables.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#071A38] mb-2">
                      Deliverables
                    </h4>
                    <ul className="space-y-2 m-0 p-0 list-none">
                      {detailProject.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#334155]">
                          <CheckCircle2 className="w-4 h-4 text-[#0866F5] flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {Array.isArray(detailProject.scope) && detailProject.scope.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#071A38] mb-2">
                      Project Scope
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {detailProject.scope.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-slate-200 text-[#071A38] text-[11px] font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`https://wa.me/${BRAND.phoneRaw || '916352478028'}?text=${encodeURIComponent(
                        `Hi DigiBuddy4U! I saw your work for ${detailProject.client} and would like to discuss a similar project.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFC629] hover:bg-[#FFD452] text-[#071A38] text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Start Similar Project</span>
                    </a>

                    {detailProject.caseStudyUrl && (
                      <Link
                        to={detailProject.caseStudyUrl}
                        onClick={() => setDetailProjectId(null)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#071A38] hover:bg-[#0866F5] text-white text-xs font-bold transition-colors"
                      >
                        <span>Full Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    {detailProject.instagramUrl && (
                      <a
                        href={detailProject.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 text-[#071A38] text-xs font-semibold transition-colors"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {detailProject.googleBusinessUrl && (
                      <a
                        href={detailProject.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 text-[#071A38] text-xs font-semibold transition-colors"
                      >
                        <span>Google Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={openPrevDetail}
                      aria-label="Previous project"
                      className="w-8 h-8 rounded-lg bg-[#F8FAFC] hover:bg-[#071A38] hover:text-white border border-slate-200 text-[#071A38] flex items-center justify-center transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={openNextDetail}
                      aria-label="Next project"
                      className="w-8 h-8 rounded-lg bg-[#F8FAFC] hover:bg-[#071A38] hover:text-white border border-slate-200 text-[#071A38] flex items-center justify-center transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Optimized Lightweight Modal Video Player (opens only when user clicks a reel) */}
      <AnimatePresence>
        {videoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoModal(null)}
            className="fixed inset-0 z-[110] bg-[#030D1C]/90 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={videoModal.title || 'Reel video player'}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm sm:max-w-md bg-black rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <div className="px-4 py-2.5 bg-[#071A38] flex items-center justify-between gap-3 text-white">
                <span className="text-xs font-bold truncate">{videoModal.title}</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {videoModal.permalink && (
                    <a
                      href={videoModal.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-semibold text-[#FFC629] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setVideoModal(null)}
                    aria-label="Close video player"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <video
                src={videoModal.src}
                poster={videoModal.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full max-h-[75vh] bg-black object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

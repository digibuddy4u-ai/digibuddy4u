import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Film,
  MapPin,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import InstagramPortfolioWidget from '../components/portfolio/InstagramPortfolioWidget';
import { BRAND } from '../utils/brandConstants';
import { PORTFOLIO_PROJECTS } from '../utils/portfolioData';
import { api } from '../utils/api';
import { getOrganizationSchema, getBreadcrumbSchema } from '../utils/seoConfig';

const FILTER_CATEGORIES = [
  'All Work',
  'Social Media',
  'Reels',
  'Jewellery & Retail',
  'Google Business',
];

/**
 * Curated visual presentation & filter mapping for each verified client.
 * - No private/internal dashboards exposed.
 * - No fabricated metrics or placeholder case studies.
 * - Drop real .mp4 files into client/public/videos/ and set `reelVideoSrc`
 *   to play reels ONLY inside the Project Detail modal.
 */
const CLIENT_PRESENTATION = {
  rotiwala: {
    filterCategories: ['Social Media', 'Reels'],
    badge: 'Food & Reels',
    cardImage: '/images/packages/founder-reels.webp',
    cardSurface: 'from-[#071A38]/85 via-[#071A38]/65 to-[#071A38]/92',
    logoFrameClass: 'bg-white p-1.5',
    modalPreviewImage: '/images/packages/founder-reels.webp',
    reelVideoSrc: null, // e.g. '/videos/rotiwala-reel.mp4'
    caseStudyUrl: '/case-studies/rotiwala',
    highlights: [
      { label: 'Location', value: 'Sarkhej, Ahmedabad' },
      { label: 'Channels', value: 'Instagram & WhatsApp' },
      { label: 'Status', value: 'Active Engagement' },
    ],
  },
  'chapa-kazi': {
    filterCategories: ['Social Media', 'Reels'],
    badge: 'Corporate & B2B',
    cardImage: '/images/services/svc-creative-ai.webp',
    cardSurface: 'from-[#071A38]/88 via-[#071A38]/70 to-[#0866F5]/45',
    logoFrameClass: 'bg-white p-1.5',
    modalPreviewImage: '/images/services/svc-creative-ai.webp',
    reelVideoSrc: null, // e.g. '/videos/chapa-kazi-reel.mp4'
    highlights: [
      { label: 'Market', value: 'Dubai, UAE & India' },
      { label: 'Focus', value: 'Tax, VAT & Setup' },
      { label: 'Status', value: 'Active Engagement' },
    ],
  },
  'zam-zam-jewellers': {
    filterCategories: ['Social Media', 'Reels', 'Jewellery & Retail'],
    badge: 'Jewellery & Reels',
    cardImage: '/images/services/svc-social.webp',
    cardSurface: 'from-[#161108]/88 via-[#12100B]/70 to-[#071A38]/85',
    logoFrameClass: 'bg-[#0B0F1A] p-1 border border-[#FFC629]/40',
    modalPreviewImage: '/images/services/svc-social.webp',
    reelVideoSrc: null, // e.g. '/videos/zam-zam-reel.mp4'
    highlights: [
      { label: 'Location', value: 'Sarkhej, Ahmedabad' },
      { label: 'Format', value: 'Reels & Festive Campaigns' },
      { label: 'Status', value: 'Active Engagement' },
    ],
  },
  'lutf-jewellers': {
    filterCategories: ['Jewellery & Retail', 'Google Business'],
    badge: 'Google Business',
    cardImage: '/images/addons/google-profile-setup.webp',
    cardSurface: 'from-[#071A38]/78 via-[#071A38]/52 to-[#071A38]/84',
    logoFrameClass: 'bg-[#F4E9D6] p-1 border border-amber-200/80 rounded-full',
    modalPreviewImage: '/images/addons/google-profile-setup.webp',
    highlights: [
      { label: 'Heritage', value: 'Established 1996' },
      { label: 'Platform', value: 'Google Search & Maps' },
      { label: 'Status', value: 'Verified Listing' },
    ],
  },
  'al-hamd-jewellers': {
    filterCategories: ['Jewellery & Retail', 'Google Business'],
    badge: 'Google Business',
    cardImage: null,
    cardSurface: 'from-[#0A0908] via-[#1C160B] to-[#071A38]',
    logoFrameClass: 'bg-black p-1 border border-[#FFC629]/45 rounded-full',
    modalPreviewImage: '/images/addons/google-profile-setup.webp',
    highlights: [
      { label: 'Specialty', value: 'Bridal & Gold Ornaments' },
      { label: 'Lead Path', value: 'Click-to-WhatsApp' },
      { label: 'Status', value: 'Verified Listing' },
    ],
  },
};

// Honest existing client partner (matches AboutPage — zero fabricated assets)
const ZAHRA_PARTNER = {
  id: 'zahra-physiotherapy',
  slug: 'zahra-physiotherapy',
  client: 'Zahra Physiotherapy',
  title: 'Zahra Physiotherapy – Healthcare Digital Presence',
  tagline: 'Patient-first digital presence and brand communication for a physiotherapy clinic.',
  industry: 'Healthcare & Physiotherapy',
  category: 'Healthcare',
  badge: 'Client Partner',
  location: 'Ahmedabad, India',
  status: 'Active Partner',
  filterCategories: ['Social Media'],
  cardImage: null,
  cardSurface: 'from-[#0866F5] via-[#0744AD] to-[#071A38]',
  isTypographic: true,
  services: [
    'Digital Brand Direction',
    'Social Media Strategy',
    'Patient Awareness Content',
  ],
  overview:
    'DigiBuddy4U partners with Zahra Physiotherapy to build a clean, reassuring digital presence focused on patient education and local discovery. In line with our transparency pledge, campaign visuals are published only after formal client sign-off.',
  scope: [
    'Healthcare Brand Positioning',
    'Patient Education Content Strategy',
    'Social Media Communication',
    'Local Trust & Discovery Setup',
  ],
  deliverables: [
    'Clear, patient-friendly brand communication tailored for physiotherapy care',
    'Structured social media content pillars focused on awareness and recovery',
    'Digital consultation inquiry guidance for local patient discovery',
  ],
  highlights: [
    { label: 'Sector', value: 'Healthcare & Rehab' },
    { label: 'Location', value: 'Ahmedabad, India' },
    { label: 'Status', value: 'Client Partner' },
  ],
};

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All Work');
  const [backendProjects, setBackendProjects] = useState(PORTFOLIO_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [instagramMap, setInstagramMap] = useState({});
  const [instagramLoading, setInstagramLoading] = useState(true);
  const [activeIgSlug, setActiveIgSlug] = useState('rotiwala');

  // Load dynamic Meta Instagram API snapshots (cached server-side for 30 min)
  useEffect(() => {
    let isMounted = true;

    async function loadInstagramSnapshots() {
      try {
        const res = await api.get('/instagram');
        if (isMounted && res.success && Array.isArray(res.data)) {
          const nextMap = {};
          res.data.forEach((entry) => {
            if (entry?.slug) nextMap[entry.slug.toLowerCase()] = entry;
          });
          setInstagramMap(nextMap);
        }
      } catch {
        // Keep previously retrieved client state on transient errors
      } finally {
        if (isMounted) setInstagramLoading(false);
      }
    }

    loadInstagramSnapshots();
    const interval = setInterval(loadInstagramSnapshots, 30 * 60 * 1000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Preserve live /api/portfolio sync for approved client brands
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
        // Fallback cleanly to verified static PORTFOLIO_PROJECTS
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

  // Build exact 6-client balanced gallery (3x2 desktop, 2x3 tablet, 1x6 mobile)
  const projects = useMemo(() => {
    const core = backendProjects.map((proj) => ({
      ...proj,
      ...(CLIENT_PRESENTATION[proj.id] || {}),
    }));
    return [...core, ZAHRA_PARTNER];
  }, [backendProjects]);

  // All Instagram-linked client accounts (plus any extra authorized accounts from backend)
  const instagramClients = useMemo(() => {
    const bySlug = new Map();

    projects
      .filter((p) => Boolean(p.instagramUrl || p.instagramHandle))
      .forEach((p) => {
        bySlug.set(p.id, {
          slug: p.id,
          clientName: p.client,
          handle: p.instagramHandle || '',
          profileUrl: p.instagramUrl || '',
          fallbackLogo: p.logo || '',
          snapshot: instagramMap[p.id] || null,
        });
      });

    Object.entries(instagramMap).forEach(([slug, snap]) => {
      if (!bySlug.has(slug)) {
        bySlug.set(slug, {
          slug,
          clientName: snap?.data?.name || snap?.handle || slug,
          handle: snap?.handle || '',
          profileUrl: snap?.profileUrl || '',
          fallbackLogo: '',
          snapshot: snap,
        });
      }
    });

    return Array.from(bySlug.values());
  }, [projects, instagramMap]);

  const activeIgClient =
    instagramClients.find((c) => c.slug === activeIgSlug) || instagramClients[0] || null;

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Work') return projects;
    return projects.filter((p) => p.filterCategories?.includes(activeFilter));
  }, [projects, activeFilter]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || null,
    [projects, selectedProjectId]
  );

  const selectedIndex = useMemo(
    () => projects.findIndex((p) => p.id === selectedProjectId),
    [projects, selectedProjectId]
  );

  const openPrev = useCallback(() => {
    if (!projects.length || selectedIndex === -1) return;
    setSelectedProjectId(projects[(selectedIndex - 1 + projects.length) % projects.length].id);
  }, [projects, selectedIndex]);

  const openNext = useCallback(() => {
    if (!projects.length || selectedIndex === -1) return;
    setSelectedProjectId(projects[(selectedIndex + 1) % projects.length].id);
  }, [projects, selectedIndex]);

  // Modal keyboard controls + scroll lock
  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProjectId(null);
      if (e.key === 'ArrowRight') openNext();
      if (e.key === 'ArrowLeft') openPrev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, openNext, openPrev]);

  return (
    <div className="bg-[#F5F8FC] text-[#071A38] min-h-screen flex flex-col">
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

      {/* Compact Editorial Hero + Category Filter Bar */}
      <section className="bg-white border-b border-slate-200/80 py-8 sm:py-10">
        <div className="site-container max-w-[1280px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0866F5]">
                <span className="w-5 h-[2px] bg-[#FFC629]" />
                <span>Verified Client Portfolio</span>
              </div>
              <h1 className="font-heading font-extrabold tracking-tight text-2xl sm:text-3xl lg:text-[2.5rem] leading-[1.12] text-[#071A38] m-0">
                Real Work for <span className="text-[#0866F5]">Real Brands.</span>
              </h1>
              <p className="text-xs sm:text-sm text-[#52627A] leading-relaxed m-0">
                Selected social media, reels, branding, and local discovery engagements delivered by DigiBuddy4U — no inflated metrics or fabricated case studies.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#52627A] bg-[#F5F8FC] border border-slate-200 px-3 py-1.5 rounded-full self-start md:self-auto flex-shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0866F5]" />
              <span>{projects.length} Verified Clients</span>
            </div>
          </div>

          {/* Smooth Animated Category Filters */}
          <div
            role="tablist"
            aria-label="Filter client portfolio"
            className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === 'All Work'
                  ? projects.length
                  : projects.filter((p) => p.filterCategories?.includes(category)).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#52627A] hover:text-[#071A38] bg-[#F5F8FC] border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="compactPortfolioFilter"
                      transition={{ type: 'spring', stiffness: 430, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#071A38]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`text-[10px] font-mono ${
                        isActive ? 'text-[#FFC629]' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean, Balanced 3-Col Desktop / 2-Col Tablet / 1-Col Mobile Client Grid */}
      <section className="py-8 sm:py-10 flex-1">
        <div className="site-container max-w-[1280px]">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, delay: idx * 0.03 }}
                  onClick={() => setSelectedProjectId(project.id)}
                  className="group cursor-pointer bg-white rounded-2xl border border-slate-200/90 hover:border-[#0866F5]/40 shadow-[0_4px_18px_-6px_rgba(7,26,56,0.08)] hover:shadow-[0_18px_36px_-14px_rgba(7,26,56,0.16)] transition-all duration-300 overflow-hidden flex flex-col h-full"
                >
                  {/* Consistent 16:9 Image Preview */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#071A38]">
                    {project.cardImage && (
                      <img
                        src={project.cardImage}
                        alt={`${project.client} — ${project.badge}`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                    <div
                      className={`absolute inset-0 bg-gradient-to-tr ${
                        project.cardSurface || 'from-[#071A38]/85 to-[#071A38]/60'
                      }`}
                    />

                    {/* Subtle center logo or clean typographic mark */}
                    <div className="relative z-10 h-full w-full flex items-center justify-center p-5">
                      {project.isTypographic ? (
                        <div className="text-center">
                          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFC629]">
                            Healthcare Partner
                          </span>
                          <div className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight mt-1 leading-tight">
                            Zahra
                            <br />
                            Physiotherapy
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`w-20 h-20 sm:w-22 sm:h-22 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-105 ${
                            project.logoFrameClass || 'bg-white p-2 rounded-2xl'
                          } ${project.logoFrameClass?.includes('rounded-full') ? '' : 'rounded-2xl'}`}
                        >
                          <img
                            src={project.logo}
                            alt={`${project.client} logo`}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                    </div>

                    {/* Single clean corner badge */}
                    <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-[#071A38]/75 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                      {project.badge || project.category}
                    </span>

                    {/* Subtle reel indicator dot (no autoplay on main page!) */}
                    {project.instagramUrl && (
                      <span
                        title="Reels & social posts inside project details"
                        className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center"
                      >
                        <Film className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  {/* Compact Card Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="font-heading font-bold text-base sm:text-lg text-[#071A38] leading-snug group-hover:text-[#0866F5] transition-colors m-0 truncate">
                          {project.client}
                        </h2>
                        <p className="text-[11px] text-[#64748B] flex items-center gap-1 mt-0.5 m-0">
                          <MapPin className="w-3 h-3 text-[#0866F5] flex-shrink-0" />
                          <span className="truncate">{project.location}</span>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[#52627A] leading-relaxed mt-2.5 mb-3.5 line-clamp-2">
                      {project.tagline}
                    </p>

                    {/* Services Delivered */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {(project.services || []).slice(0, 3).map((service) => (
                        <span
                          key={service}
                          className="px-2.5 py-1 rounded-md bg-[#F5F8FC] border border-slate-200/80 text-[11px] font-medium text-[#172033]"
                        >
                          {service}
                        </span>
                      ))}
                      {(project.services || []).length > 3 && (
                        <span className="px-2 py-1 rounded-md bg-[#EBF3FE] text-[#0866F5] text-[10px] font-bold">
                          +{project.services.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Footer Action aligned cleanly across all cards */}
                    <div className="mt-auto pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProjectId(project.id);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#071A38] group-hover:bg-[#0866F5] text-white text-xs font-bold transition-colors w-full"
                      >
                        <span>View Project</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Compact Dynamic Instagram Portfolio Widget (Meta Instagram API — All Authorized Accounts) */}
      {instagramClients.length > 0 && activeIgClient && (
        <section className="pb-8 pt-1">
          <div className="site-container max-w-[1280px] space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0866F5]">
                  Official Meta Instagram API
                </span>
                <h2 className="font-heading font-bold text-lg sm:text-xl text-[#071A38] m-0">
                  Connected Client Instagram Feeds
                </h2>
              </div>

              {/* Client Account Switcher */}
              <div
                role="tablist"
                aria-label="Switch connected Instagram account"
                className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
              >
                {instagramClients.map((acc) => {
                  const active = acc.slug === activeIgClient.slug;
                  return (
                    <button
                      key={acc.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIgSlug(acc.slug)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex-shrink-0 border ${
                        active
                          ? 'bg-[#071A38] text-white border-[#071A38]'
                          : 'bg-white text-[#52627A] hover:text-[#071A38] border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {acc.handle ? `@${acc.handle}` : acc.clientName}
                    </button>
                  );
                })}
              </div>
            </div>

            <InstagramPortfolioWidget
              key={activeIgClient.slug}
              snapshot={activeIgClient.snapshot}
              clientName={activeIgClient.clientName}
              handle={activeIgClient.handle}
              profileUrl={activeIgClient.profileUrl}
              fallbackLogo={activeIgClient.fallbackLogo}
              loading={instagramLoading}
              compact
            />
          </div>
        </section>
      )}

      {/* Compact Bottom CTA Strip */}
      <section className="pb-10 pt-2">
        <div className="site-container max-w-[1280px]">
          <div className="rounded-2xl bg-[#071A38] text-white px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC629]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Authentic Client Work</span>
              </div>
              <h2 className="font-heading font-bold text-lg sm:text-xl text-white m-0">
                Ready to grow your brand with DigiBuddy4U?
              </h2>
            </div>

            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFC629] hover:bg-[#FFD452] text-[#071A38] font-bold text-xs sm:text-sm transition-colors flex-shrink-0 self-start sm:self-auto"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Project Detail Modal (Reels & visuals play ONLY inside details) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-[100] bg-[#030D1C]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.client} project details`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="bg-[#071A38] text-white p-5 sm:p-6 relative">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-[#FFC629] hover:text-[#071A38] text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4 pr-11">
                  {selectedProject.logo ? (
                    <div className="w-14 h-14 rounded-xl bg-white p-1.5 flex items-center justify-center flex-shrink-0">
                      <img
                        src={selectedProject.logo}
                        alt={selectedProject.client}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-[#0866F5] text-white font-heading font-extrabold text-xl flex items-center justify-center flex-shrink-0">
                      {selectedProject.client?.slice(0, 2).toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFC629]">
                      {selectedProject.industry}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-tight m-0 truncate">
                      {selectedProject.client}
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5 m-0">
                      <MapPin className="w-3 h-3 text-[#18D5E8]" />
                      <span>{selectedProject.location}</span>
                    </p>
                  </div>
                </div>

                {Array.isArray(selectedProject.highlights) && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-5 pt-4 border-t border-white/10">
                    {selectedProject.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-lg bg-white/[0.06] border border-white/10 px-3 py-2"
                      >
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-[#18D5E8]">
                          {item.label}
                        </span>
                        <span className="block text-xs font-bold text-white mt-0.5">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-6 space-y-5">
                {/* Dynamic Instagram Widget (Authorized Accounts) or Visual Preview — ONLY inside modal */}
                {selectedProject.reelVideoSrc ? (
                  <div className="rounded-xl overflow-hidden bg-black aspect-video">
                    <video
                      src={selectedProject.reelVideoSrc}
                      poster={selectedProject.modalPreviewImage}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : selectedProject.instagramUrl || selectedProject.instagramHandle ? (
                  <InstagramPortfolioWidget
                    snapshot={instagramMap[selectedProject.id] || null}
                    clientName={selectedProject.client}
                    handle={selectedProject.instagramHandle}
                    profileUrl={selectedProject.instagramUrl}
                    fallbackLogo={selectedProject.logo}
                    loading={instagramLoading}
                    compact
                  />
                ) : selectedProject.modalPreviewImage ? (
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-[#071A38] aspect-video">
                    <img
                      src={selectedProject.modalPreviewImage}
                      alt={`${selectedProject.client} campaign preview`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : null}

                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0866F5] mb-1.5">
                    Project Overview
                  </h4>
                  <p className="text-xs sm:text-sm text-[#52627A] leading-relaxed m-0">
                    {selectedProject.overview}
                  </p>
                </div>

                {/* Deliverables & Scope */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {Array.isArray(selectedProject.deliverables) &&
                    selectedProject.deliverables.length > 0 && (
                      <div className="md:col-span-7 space-y-2">
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#071A38] m-0">
                          Deliverables
                        </h4>
                        <ul className="space-y-2 m-0 p-0 list-none">
                          {selectedProject.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#334155] leading-relaxed"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0866F5] flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  {Array.isArray(selectedProject.scope) && selectedProject.scope.length > 0 && (
                    <div className="md:col-span-5 space-y-2">
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#071A38] m-0">
                        Services &amp; Scope
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.scope.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md bg-[#F5F8FC] border border-slate-200 text-[#071A38] text-[11px] font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Modal Action Bar + Prev/Next */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`https://wa.me/${BRAND.phoneRaw || '916352478028'}?text=${encodeURIComponent(
                        `Hi DigiBuddy4U! I saw your work for ${selectedProject.client} and would like to discuss a similar project.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>Start Similar Project</span>
                    </a>

                    {selectedProject.caseStudyUrl && (
                      <Link
                        to={selectedProject.caseStudyUrl}
                        onClick={() => setSelectedProjectId(null)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#071A38] hover:bg-[#0866F5] text-white text-xs font-bold transition-colors"
                      >
                        <span>Full Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    {selectedProject.instagramUrl && (
                      <a
                        href={selectedProject.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F5F8FC] hover:bg-slate-100 border border-slate-200 text-[#071A38] text-xs font-semibold transition-colors"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F5F8FC] hover:bg-slate-100 border border-slate-200 text-[#071A38] text-xs font-semibold transition-colors"
                      >
                        <span>Google Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={openPrev}
                      aria-label="Previous project"
                      className="w-8 h-8 rounded-lg bg-[#F5F8FC] hover:bg-[#071A38] hover:text-white border border-slate-200 text-[#071A38] flex items-center justify-center transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={openNext}
                      aria-label="Next project"
                      className="w-8 h-8 rounded-lg bg-[#F5F8FC] hover:bg-[#071A38] hover:text-white border border-slate-200 text-[#071A38] flex items-center justify-center transition-colors"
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
    </div>
  );
}

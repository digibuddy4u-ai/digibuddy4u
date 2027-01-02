import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Film,
  Layers,
  Play,
  X,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { PORTFOLIO_PROJECTS } from '../utils/portfolioData';
import { api } from '../utils/api';
import { getOrganizationSchema, getBreadcrumbSchema } from '../utils/seoConfig';

/**
 * Minimal visual-first showcase data for each existing client.
 * Preserves authentic logos, real summaries, and live links.
 * Automatically supports future clients from PORTFOLIO_PROJECTS or /api/portfolio.
 */
const CLIENT_SHOWCASE_META = {
  rotiwala: {
    shortName: 'RotiWala',
    servicesLine: 'Food Branding · AI Video Reels · Festive Campaigns · WhatsApp Ordering',
    summary:
      'Building a warm, hygienic digital presence for daily homestyle roti delivery in Ahmedabad and Gandhinagar, connecting social storytelling directly to WhatsApp orders.',
    canvasClass: 'bg-[#FFF8EE]',
    captionColor: 'text-[#6B4A2B]',
    caseStudyUrl: '/case-studies/rotiwala',
    reelVideoSrc: null, // Drop '/videos/rotiwala-reel.mp4' to play directly in the modal
  },
  'chapa-kazi': {
    shortName: 'Chapa Kazi',
    servicesLine: 'B2B Content Strategy · Corporate Tax Explainers · Social Media · Reels',
    summary:
      'Turning complex UAE corporate tax, VAT, and business setup regulations into clear, authoritative social content for founders and international entrepreneurs.',
    canvasClass: 'bg-[#F0F6FF]',
    captionColor: 'text-[#1E3A5F]',
    reelVideoSrc: null,
  },
  'zam-zam-jewellers': {
    shortName: 'Zam Zam',
    servicesLine: 'Jewellery Reels · Gold Rate Advisory · Festive Lucky Draws · Showroom Branding',
    summary:
      'Driving Sarkhej showroom awareness through timely gold rate trend reels, festive lucky draw creatives, and curated bridal ornament showcases.',
    canvasClass: 'bg-[#0B0F1A]',
    captionColor: 'text-[#E8C56E]',
    darkCanvas: true,
    reelVideoSrc: null,
  },
  'lutf-jewellers': {
    shortName: 'Lutf Jewellers',
    servicesLine: 'Google Business Profile · Local Maps Ranking · Showroom Curation · Review QR',
    summary:
      'Strengthening local Google Search and Maps discovery for a heritage gold and diamond jeweller (Est. 1996), guiding nearby buyers straight to the showroom.',
    canvasClass: 'bg-[#FBF5E8]',
    captionColor: 'text-[#78571A]',
  },
  'al-hamd-jewellers': {
    shortName: 'Al Hamd',
    servicesLine: 'Google Business Setup · Maps Optimization · Knowledge Panel · WhatsApp Flow',
    summary:
      'Enhancing local Google visibility for exclusive bridal gold ornaments with verified showroom details and seamless Click-to-WhatsApp buyer inquiries.',
    canvasClass: 'bg-[#0D0C0B]',
    captionColor: 'text-[#E5C158]',
    darkCanvas: true,
  },
};

const EXTRA_CLIENTS = [
  {
    id: 'zahra-physiotherapy',
    slug: 'zahra-physiotherapy',
    shortName: 'Zahra Physio',
    client: 'Zahra Physiotherapy',
    industry: 'Healthcare & Physiotherapy',
    servicesLine: 'Digital Brand Direction · Social Media Strategy · Patient Awareness Content',
    summary:
      'Establishing a calm, trustworthy digital presence focused on physiotherapy awareness, patient education, and clear local consultation discovery.',
    canvasClass: 'bg-[#0866F5]',
    captionColor: 'text-blue-100',
    darkCanvas: true,
    isTypographic: true,
  },
];

function formatNumber(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return new Intl.NumberFormat('en-IN').format(value);
}

export default function PortfolioPage() {
  const [backendProjects, setBackendProjects] = useState(PORTFOLIO_PROJECTS);
  const [instagramMap, setInstagramMap] = useState({});
  const [selectedId, setSelectedId] = useState('rotiwala');
  const [videoModal, setVideoModal] = useState(null);

  // Sync published portfolio items (preserves live backend integration & future clients)
  useEffect(() => {
    let isMounted = true;
    async function loadPortfolio() {
      try {
        const res = await api.get('/portfolio');
        if (isMounted && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const staticMap = new Map(
            PORTFOLIO_PROJECTS.map((p) => [(p.slug || p.id || '').toLowerCase(), p])
          );
          const mergedMap = new Map(staticMap);

          res.data
            .filter((p) => p.isPublished !== false)
            .forEach((fromBackend) => {
              const key = (fromBackend.slug || fromBackend._id || fromBackend.id || '').toLowerCase();
              if (!key) return;
              const staticProj = staticMap.get(key) || {};
              mergedMap.set(key, {
                ...staticProj,
                ...fromBackend,
                id: staticProj.id || key,
                slug: staticProj.slug || key,
                logo: fromBackend.logo || staticProj.logo || '',
                services:
                  fromBackend.services && fromBackend.services.length
                    ? fromBackend.services
                    : staticProj.services || [],
              });
            });

          setBackendProjects(Array.from(mergedMap.values()));
        }
      } catch {
        // Fallback silently to verified static PORTFOLIO_PROJECTS
      }
    }
    loadPortfolio();
    return () => {
      isMounted = false;
    };
  }, []);

  // Load dynamic Meta Instagram API snapshots (30-min backend cache — zero tokens exposed)
  useEffect(() => {
    let isMounted = true;
    async function loadInstagram() {
      try {
        const res = await api.get('/instagram');
        if (isMounted && res.success && Array.isArray(res.data)) {
          const nextMap = {};
          res.data.forEach((item) => {
            if (item?.slug) nextMap[item.slug.toLowerCase()] = item;
          });
          setInstagramMap(nextMap);
        }
      } catch {
        // Keep page clean without fake metrics
      }
    }
    loadInstagram();
    const interval = setInterval(loadInstagram, 30 * 60 * 1000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Close video modal cleanly on Esc
  useEffect(() => {
    if (!videoModal) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setVideoModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [videoModal]);

  const clients = useMemo(() => {
    const order = [
      'rotiwala',
      'chapa-kazi',
      'zam-zam-jewellers',
      'lutf-jewellers',
      'al-hamd-jewellers',
    ];
    const core = backendProjects
      .map((proj) => {
        const key = (proj.slug || proj.id || '').toLowerCase();
        const meta = CLIENT_SHOWCASE_META[key] || {};
        return {
          ...proj,
          ...meta,
          id: proj.id || key,
          shortName: meta.shortName || proj.client,
          servicesLine:
            meta.servicesLine ||
            (Array.isArray(proj.services) && proj.services.length
              ? proj.services.join(' · ')
              : proj.industry),
          summary: meta.summary || proj.overview || proj.tagline,
        };
      })
      .sort((a, b) => {
        const ia = order.indexOf(a.id);
        const ib = order.indexOf(b.id);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });

    const coreIds = new Set(core.map((c) => c.id));
    return [...core, ...EXTRA_CLIENTS.filter((c) => !coreIds.has(c.id))];
  }, [backendProjects]);

  const activeClient = useMemo(
    () => clients.find((c) => c.id === selectedId) || clients[0] || null,
    [clients, selectedId]
  );

  const activeIg = activeClient ? instagramMap[activeClient.id] || null : null;
  const activeIgData = activeIg?.data || null;

  // Real visual items only (Meta API reels/posts, verified campaign visuals, or playable reel file)
  const galleryItems = useMemo(() => {
    if (!activeClient) return [];
    const items = [];

    if (activeClient.reelVideoSrc) {
      items.push({
        id: 'local-reel',
        type: 'video',
        src: activeClient.reelVideoSrc,
        thumb: activeClient.reelPoster || '',
        title: `${activeClient.client} Reel`,
        permalink: activeClient.instagramUrl || '',
      });
    }

    if (Array.isArray(activeClient.campaignVisuals)) {
      activeClient.campaignVisuals.forEach((v, i) => {
        if (v?.src) {
          items.push({
            id: `visual-${i}`,
            type: 'image',
            thumb: v.src,
            title: v.alt || activeClient.client,
            permalink: v.href || activeClient.websiteUrl || activeClient.instagramUrl || '',
          });
        }
      });
    }

    if (Array.isArray(activeIgData?.media)) {
      activeIgData.media.slice(0, 6).forEach((m) => {
        const isVideo = m.mediaProductType === 'REELS' || m.mediaType === 'VIDEO';
        items.push({
          id: m.id,
          type: isVideo ? 'video' : m.mediaType === 'CAROUSEL_ALBUM' ? 'carousel' : 'image',
          src: m.mediaUrl || '',
          thumb: m.thumbnailUrl || m.mediaUrl || '',
          title: m.caption || activeClient.client,
          permalink: m.permalink || activeClient.instagramUrl || '',
        });
      });
    }

    return items;
  }, [activeClient, activeIgData]);

  // Up to 3 verified metrics ONLY where genuinely available (never fabricated)
  const metrics = useMemo(() => {
    if (!activeClient) return [];

    if (Array.isArray(activeClient.verifiedMetrics)) {
      const verified = activeClient.verifiedMetrics
        .filter((m) => m && m.verified === true && m.label && m.value)
        .slice(0, 3);
      if (verified.length > 0) return { items: verified, isSnapshot: false };
    }

    if (activeIgData) {
      const snapshot = [
        { label: 'Posts', value: formatNumber(activeIgData.mediaCount) },
        { label: 'Followers', value: formatNumber(activeIgData.followersCount) },
        { label: 'Following', value: formatNumber(activeIgData.followsCount) },
      ]
        .filter((m) => m.value !== null)
        .slice(0, 3);
      if (snapshot.length > 0) return { items: snapshot, isSnapshot: true };
    }

    return { items: [], isSnapshot: false };
  }, [activeClient, activeIgData]);

  const handleOpenMedia = useCallback(
    (item) => {
      if (item.type === 'video' && item.src) {
        setVideoModal({
          src: item.src,
          poster: item.thumb,
          title: item.title,
          permalink: item.permalink,
        });
        return;
      }
      if (item.permalink) {
        window.open(item.permalink, '_blank', 'noopener,noreferrer');
      }
    },
    []
  );

  return (
    <div className="bg-white text-[#071A38] min-h-[calc(100vh-5rem)]">
      <SEO
        title="Our Work & Client Portfolio | DigiBuddy4U"
        description="Explore DigiBuddy4U's client showcase featuring original branding, social media, reels, and local discovery work for real businesses."
        keywords="DigiBuddy4U Portfolio, Creative Agency Showcase, Social Media Marketing, Video Reels, Client Work Ahmedabad"
        canonical="/portfolio"
        schema={[
          getOrganizationSchema(),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
          ]),
        ]}
      />

      <section className="py-10 sm:py-14 lg:py-16">
        <div className="site-container max-w-[1200px]">
          {/* Compact Heading */}
          <header className="mb-8 sm:mb-10">
            <h1 className="font-heading font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-[#071A38] m-0">
              Our Work. <span className="text-[#0866F5]">Real Impact</span>
              <span className="text-[#FFC629]">.</span>
            </h1>
          </header>

          {/* Horizontal Client Logo Selector */}
          <nav
            aria-label="Client showcase selector"
            className="flex items-center gap-6 sm:gap-9 overflow-x-auto pb-4 mb-10 sm:mb-12 border-b border-slate-200 no-scrollbar"
          >
            {clients.map((client) => {
              const isSelected = client.id === activeClient?.id;
              return (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => setSelectedId(client.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex items-center gap-2.5 pb-3 -mb-4 whitespace-nowrap flex-shrink-0 transition-opacity focus:outline-none ${
                    isSelected ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  {client.logo ? (
                    <img
                      src={client.logo}
                      alt={client.client}
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-contain flex-shrink-0 transition-transform duration-300 ${
                        isSelected ? 'scale-105' : 'group-hover:scale-105'
                      } ${
                        client.darkCanvas
                          ? 'bg-[#0B0F1A] p-0.5'
                          : 'bg-slate-50 border border-slate-200/80 p-0.5'
                      }`}
                    />
                  ) : (
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0866F5] text-white font-heading font-extrabold text-[11px] flex items-center justify-center flex-shrink-0">
                      {(client.client || 'DB').slice(0, 2).toUpperCase()}
                    </span>
                  )}

                  <span
                    className={`font-heading font-bold text-xs sm:text-sm transition-colors ${
                      isSelected ? 'text-[#071A38]' : 'text-[#52627A] group-hover:text-[#071A38]'
                    }`}
                  >
                    {client.shortName}
                  </span>

                  {isSelected && (
                    <motion.span
                      layoutId="showcaseLogoUnderline"
                      transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#0866F5] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Single Selected Client Showcase */}
          <AnimatePresence mode="wait">
            {activeClient && (
              <motion.div
                key={activeClient.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-7 sm:space-y-8"
              >
                {/* Client Title + Single Services Line */}
                <div className="space-y-1.5">
                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-[2.25rem] tracking-tight text-[#071A38] leading-tight m-0">
                    {activeClient.client}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-[#0866F5] m-0">
                    {activeClient.servicesLine}
                  </p>
                </div>

                {/* Large Horizontal Visual Gallery */}
                {galleryItems.length > 0 ? (
                  <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar">
                    {galleryItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleOpenMedia(item)}
                        className={`group relative snap-start flex-shrink-0 rounded-2xl overflow-hidden bg-[#071A38] transition-transform duration-300 ${
                          item.type === 'video'
                            ? 'w-[220px] sm:w-[260px] aspect-[9/14]'
                            : 'w-[260px] sm:w-[340px] aspect-[4/3]'
                        }`}
                      >
                        {item.thumb ? (
                          <img
                            src={item.thumb}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white/60">
                            <Film className="w-8 h-8" />
                          </div>
                        )}

                        {item.type === 'video' && (
                          <div className="absolute inset-0 bg-[#071A38]/20 group-hover:bg-[#071A38]/35 transition-colors flex items-center justify-center">
                            <span className="w-12 h-12 rounded-full bg-[#FFC629] text-[#071A38] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </span>
                          </div>
                        )}

                        {item.type === 'carousel' && (
                          <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#071A38]/75 text-white flex items-center justify-center">
                            <Layers className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  /* Large Clean Visual Canvas Using Original Client Brand Assets Only */
                  <div
                    className={`rounded-3xl min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] flex flex-col items-center justify-center text-center px-6 py-12 ${
                      activeClient.canvasClass || 'bg-[#F5F8FC]'
                    }`}
                  >
                    {activeClient.isTypographic ? (
                      <div className="space-y-2 text-white">
                        <div className="font-heading font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.05]">
                          Zahra Physiotherapy
                        </div>
                        <p className="text-xs sm:text-sm text-blue-100 m-0">
                          {activeClient.industry}
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-5">
                        <img
                          src={activeClient.logo}
                          alt={`${activeClient.client} logo`}
                          className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.18)]"
                        />
                        <span
                          className={`font-mono text-xs uppercase tracking-[0.2em] ${
                            activeClient.captionColor || 'text-[#52627A]'
                          }`}
                        >
                          {activeClient.instagramHandle
                            ? `@${activeClient.instagramHandle}`
                            : activeClient.location || activeClient.industry}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Bottom Row: 2-Line Summary + Up to 3 Verified Metrics + Simple Action */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-1">
                  <div className="space-y-5 max-w-2xl">
                    <p className="text-sm sm:text-base text-[#52627A] leading-relaxed line-clamp-2 m-0">
                      {activeClient.summary}
                    </p>

                    {metrics.items.length > 0 && (
                      <div className="flex flex-wrap items-baseline gap-x-9 gap-y-3">
                        {metrics.items.map((metric) => (
                          <div key={metric.label}>
                            <div className="font-heading font-extrabold text-2xl sm:text-[1.75rem] text-[#071A38] leading-none">
                              {metric.value}
                            </div>
                            <div className="text-[11px] font-medium text-[#64748B] mt-1">
                              {metrics.isSnapshot ? `Current ${metric.label}` : metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Simple Primary Action */}
                  <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                    {activeClient.caseStudyUrl ? (
                      <Link
                        to={activeClient.caseStudyUrl}
                        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071A38] hover:bg-[#0866F5] text-white text-xs sm:text-sm font-bold transition-colors"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4 text-[#FFC629] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ) : activeClient.instagramUrl ? (
                      <a
                        href={activeClient.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071A38] hover:bg-[#0866F5] text-white text-xs sm:text-sm font-bold transition-colors"
                      >
                        <span>View Instagram</span>
                        <ArrowUpRight className="w-4 h-4 text-[#FFC629] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : activeClient.googleBusinessUrl ? (
                      <a
                        href={activeClient.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071A38] hover:bg-[#0866F5] text-white text-xs sm:text-sm font-bold transition-colors"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4 text-[#FFC629] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : (
                      <Link
                        to="/contact"
                        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071A38] hover:bg-[#0866F5] text-white text-xs sm:text-sm font-bold transition-colors"
                      >
                        <span>Work With Us</span>
                        <ArrowUpRight className="w-4 h-4 text-[#FFC629] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    )}

                    {activeClient.caseStudyUrl && activeClient.instagramUrl && (
                      <a
                        href={activeClient.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#52627A] hover:text-[#0866F5] transition-colors px-2 py-2"
                      >
                        <span>View Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Clean Video Modal Player (opens only when clicking a reel) */}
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
            aria-label={videoModal.title || 'Reel video'}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm sm:max-w-md bg-black rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="px-4 py-3 bg-[#071A38] flex items-center justify-between gap-3 text-white">
                <span className="text-xs font-bold truncate">{videoModal.title}</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {videoModal.permalink && (
                    <a
                      href={videoModal.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-semibold text-[#FFC629] hover:underline"
                    >
                      Instagram
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setVideoModal(null)}
                    aria-label="Close video"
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

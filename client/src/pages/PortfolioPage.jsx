import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import SEO from '../components/common/SEO';
import ClientCaseStudy from '../components/portfolio/ClientCaseStudy';
import { PORTFOLIO_PROJECTS } from '../utils/portfolioData';
import { api } from '../utils/api';
import { getOrganizationSchema, getBreadcrumbSchema } from '../utils/seoConfig';

/**
 * Individual mini case study metadata for all existing clients.
 * Automatically extensible: any new client added to PORTFOLIO_PROJECTS or
 * published via /api/portfolio renders through the same ClientCaseStudy component.
 * Zero fabricated metrics, growth claims, or generic stock images.
 */
const CLIENT_CASE_META = {
  rotiwala: {
    index: '01',
    shortName: 'RotiWala',
    shortCategory: 'Food & Delivery',
    emblemBg: 'bg-[#FFF8EE] border-[#F5D6B3]',
    caseStudyUrl: '/case-studies/rotiwala',
    objective:
      'Build a recognizable, hygienic, and appetizing digital brand for daily homestyle roti delivery in Ahmedabad & Gandhinagar — turning social media discovery into direct WhatsApp orders.',
  },
  'chapa-kazi': {
    index: '02',
    shortName: 'Chapa Kazi',
    shortCategory: 'UAE B2B Consulting',
    emblemBg: 'bg-[#F0F6FF] border-[#CFE0FB]',
    objective:
      'Translate complex UAE Corporate Tax, VAT, bookkeeping, and business setup regulations into clear, authoritative social content that earns trust with founders and international entrepreneurs.',
  },
  'zam-zam-jewellers': {
    index: '03',
    shortName: 'Zam Zam',
    shortCategory: 'Fine Jewellery',
    emblemBg: 'bg-[#0B0F1A] border-[#E8C56E]/40',
    objective:
      'Strengthen Sarkhej showroom awareness and drive local buyer inquiries through timely gold rate reels, festive lucky draw promotions, and hallmark collection showcases.',
  },
  'lutf-jewellers': {
    index: '04',
    shortName: 'Lutf Jewellers',
    shortCategory: 'Google Business',
    emblemBg: 'bg-[#FBF5E8] border-[#E8D5B0]',
    objective:
      'Establish accurate Google Maps discovery and a trusted local search presence for a heritage gold & diamond jeweller (Est. 1996), making it effortless for nearby buyers to visit and review.',
  },
  'al-hamd-jewellers': {
    index: '05',
    shortName: 'Al Hamd',
    shortCategory: 'Bridal Jewellery',
    emblemBg: 'bg-[#0D0C0B] border-[#E5C158]/35',
    objective:
      'Enhance local search visibility for exclusive bridal gold ornaments and streamline showroom inquiries via verified Google Business details and Click-to-WhatsApp access.',
  },
};

const ADDITIONAL_CLIENTS = [
  {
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
    status: 'Client Partner',
    isTypographic: true,
    emblemBg: 'bg-[#0866F5] border-[#0866F5]',
    objective:
      'Create a reassuring, trustworthy healthcare digital presence that communicates physiotherapy expertise clearly and supports local patient discovery.',
    overview:
      'DigiBuddy4U partners with Zahra Physiotherapy to establish a clear, patient-focused digital presence centered on care awareness and local discoverability. Campaign visuals are published only after formal client sign-off.',
    services: [
      'Digital Brand Direction',
      'Social Media Strategy',
      'Patient Awareness Content',
    ],
    deliverables: [
      'Clear, patient-friendly brand communication tailored for physiotherapy and rehabilitation care',
      'Structured social media content pillars focused on awareness and recovery education',
      'Local consultation inquiry direction to support prospective patient discovery',
    ],
  },
];

export default function PortfolioPage() {
  const [backendProjects, setBackendProjects] = useState(PORTFOLIO_PROJECTS);
  const [instagramMap, setInstagramMap] = useState({});
  const [selectedId, setSelectedId] = useState('rotiwala');
  const [videoModal, setVideoModal] = useState(null);

  // Sync live /api/portfolio records (including future published clients automatically)
  useEffect(() => {
    let isMounted = true;

    async function loadPortfolio() {
      try {
        const res = await api.get('/portfolio');
        if (isMounted && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const staticMap = new Map(
            PORTFOLIO_PROJECTS.map((p) => [(p.slug || p.id || '').toLowerCase(), p])
          );

          const published = res.data.filter((p) => p.isPublished !== false);
          const mergedMap = new Map(staticMap);

          published.forEach((fromBackend) => {
            const key = (fromBackend.slug || fromBackend._id || fromBackend.id || '').toLowerCase();
            if (!key) return;
            const staticProj = staticMap.get(key) || {};
            mergedMap.set(key, {
              ...staticProj,
              ...fromBackend,
              id: staticProj.id || key,
              slug: staticProj.slug || key,
              logo: fromBackend.logo || staticProj.logo || '',
              scope:
                fromBackend.scope && fromBackend.scope.length
                  ? fromBackend.scope
                  : staticProj.scope || [],
              deliverables:
                fromBackend.deliverables && fromBackend.deliverables.length
                  ? fromBackend.deliverables
                  : fromBackend.deliverablesDelivered && fromBackend.deliverablesDelivered.length
                    ? fromBackend.deliverablesDelivered
                    : staticProj.deliverables || [],
            });
          });

          setBackendProjects(Array.from(mergedMap.values()));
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

  // Load dynamic Meta Instagram API snapshots (30-min backend cache — zero tokens exposed)
  useEffect(() => {
    let isMounted = true;
    async function loadInstagram() {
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
        // Omit stats cleanly when API is unreachable
      }
    }
    loadInstagram();
    const interval = setInterval(loadInstagram, 30 * 60 * 1000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Build ordered client list (all 6 existing + any future published clients automatically)
  const clients = useMemo(() => {
    const preferredOrder = [
      'rotiwala',
      'chapa-kazi',
      'zam-zam-jewellers',
      'lutf-jewellers',
      'al-hamd-jewellers',
    ];

    const normalizedCore = backendProjects
      .map((proj, idx) => {
        const key = (proj.slug || proj.id || '').toLowerCase();
        const meta = CLIENT_CASE_META[key] || {};
        return {
          ...proj,
          ...meta,
          id: proj.id || key,
          index: meta.index || String(idx + 1).padStart(2, '0'),
          shortName: meta.shortName || proj.client,
          shortCategory: meta.shortCategory || proj.category || proj.industry,
        };
      })
      .sort((a, b) => {
        const ia = preferredOrder.indexOf(a.id);
        const ib = preferredOrder.indexOf(b.id);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });

    const coreIds = new Set(normalizedCore.map((c) => c.id));
    const extras = ADDITIONAL_CLIENTS.filter((c) => !coreIds.has(c.id));

    return [...normalizedCore, ...extras].map((client, idx) => ({
      ...client,
      index: String(idx + 1).padStart(2, '0'),
    }));
  }, [backendProjects]);

  const activeClient = useMemo(
    () => clients.find((c) => c.id === selectedId) || clients[0] || null,
    [clients, selectedId]
  );

  const handleSelectClient = useCallback((id) => {
    setSelectedId(id);
  }, []);

  const handleSidebarKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleSelectClient(clients[(idx + 1) % clients.length].id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      handleSelectClient(clients[(idx - 1 + clients.length) % clients.length].id);
    }
  };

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

  return (
    <div className="bg-white text-[#071A38] min-h-[calc(100vh-5rem)] flex flex-col">
      <SEO
        title="Client Case Studies & Portfolio | DigiBuddy4U"
        description="Explore individual client mini case studies by DigiBuddy4U — discover each client's objective, delivered scope, creative work, and verified outcomes."
        keywords="Digital Marketing Portfolio, Client Case Studies Ahmedabad, Social Media Marketing, Video Reels Production, Google Business Profile, DigiBuddy4U"
        canonical="/portfolio"
        schema={[
          getOrganizationSchema(),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
          ]),
        ]}
      />

      <section className="flex-1 w-full bg-white py-6 sm:py-8">
        <div className="site-container max-w-[1320px]">
          {/* Compact Top Heading Bar */}
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <h1 className="font-heading font-extrabold tracking-tight text-2xl sm:text-3xl lg:text-[2.2rem] leading-none text-[#071A38] m-0">
                  Selected Work<span className="text-[#FFC629]">.</span>
                </h1>
                <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
                  {String(clients.length).padStart(2, '0')} Mini Case Studies
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#52627A] m-0">
                Objective, execution, and verified impact — select any client to inspect their work.
              </p>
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
            aria-label="Select client case study"
            className="flex lg:hidden items-center gap-2 overflow-x-auto pb-3 mb-5 no-scrollbar border-b border-slate-100"
          >
            {clients.map((client) => {
              const isSelected = client.id === activeClient?.id;
              return (
                <button
                  key={client.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectClient(client.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-full border whitespace-nowrap flex-shrink-0 transition-all ${
                    isSelected
                      ? 'bg-[#0866F5] border-[#0866F5] text-white shadow-sm'
                      : 'bg-white border-slate-200 text-[#071A38] hover:border-[#0866F5]/50'
                  }`}
                >
                  {client.logo ? (
                    <img
                      src={client.logo}
                      alt=""
                      className="w-5 h-5 rounded-full object-contain bg-white p-0.5 flex-shrink-0"
                    />
                  ) : (
                    <span
                      className={`w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center flex-shrink-0 ${
                        isSelected ? 'bg-[#FFC629] text-[#071A38]' : 'bg-[#0866F5] text-white'
                      }`}
                    >
                      {(client.client || 'DB').slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <span className="text-xs font-bold">{client.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Split-Screen Case Study Explorer */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
            {/* LEFT SIDEBAR (~30%): Sticky Selectable Client Index */}
            <aside
              aria-label="Client case study selector"
              className="hidden lg:flex lg:flex-col lg:w-[29%] lg:min-w-[265px] lg:max-w-[340px] flex-shrink-0 lg:sticky lg:top-24 border-r border-slate-200 pr-5"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B] pb-3 px-2 border-b border-slate-100">
                <span>Client Case Studies</span>
                <span>01 — {String(clients.length).padStart(2, '0')}</span>
              </div>

              <div role="tablist" aria-orientation="vertical" className="divide-y divide-slate-100">
                {clients.map((client, idx) => {
                  const isSelected = client.id === activeClient?.id;
                  return (
                    <button
                      key={client.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectClient(client.id)}
                      onKeyDown={(e) => handleSidebarKeyDown(e, idx)}
                      className={`group relative w-full py-3.5 px-3 flex items-center gap-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0866F5] ${
                        isSelected ? 'bg-[#EBF3FE]/75' : 'hover:bg-slate-50/90'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="caseStudyActiveBar"
                          transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#0866F5]"
                        />
                      )}

                      <span
                        className={`font-mono text-[10px] font-semibold w-4 flex-shrink-0 transition-colors ${
                          isSelected ? 'text-[#0866F5]' : 'text-slate-400'
                        }`}
                      >
                        {client.index}
                      </span>

                      {client.logo ? (
                        <div
                          className={`w-10 h-10 rounded-lg border overflow-hidden flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                            isSelected ? 'scale-105' : 'group-hover:scale-105'
                          } ${client.emblemBg || 'bg-white border-slate-200'}`}
                        >
                          <img
                            src={client.logo}
                            alt={`${client.client} logo`}
                            className="w-full h-full object-contain p-0.5"
                          />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-[#0866F5] text-white font-heading font-extrabold text-xs flex items-center justify-center flex-shrink-0">
                          {(client.client || 'DB').slice(0, 2).toUpperCase()}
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
                          {client.client}
                        </div>
                        <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                          {client.shortCategory}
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

              <div className="pt-4 mt-2 border-t border-slate-100 px-2 flex items-center justify-between text-[11px] text-[#64748B]">
                <span>Use ↑ ↓ keys</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#071A38]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC629]" />
                  No fake stats
                </span>
              </div>
            </aside>

            {/* RIGHT PANEL (~70%): Individual Data-Driven Mini Case Study */}
            <div className="flex-1 min-w-0 w-full">
              <AnimatePresence mode="wait">
                {activeClient && (
                  <motion.div
                    key={activeClient.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ClientCaseStudy
                      project={activeClient}
                      igSnapshot={instagramMap[activeClient.id] || null}
                      onOpenVideo={(payload) => setVideoModal(payload)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Lightweight Modal Video Player (opens only when user clicks a reel) */}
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
            aria-label={videoModal.title || 'Reel player'}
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

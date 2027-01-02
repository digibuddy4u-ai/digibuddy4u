import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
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
  ShieldCheck,
  Target,
} from 'lucide-react';
import { InstagramIcon } from '../common/SocialIcons';
import { BRAND } from '../../utils/brandConstants';

function formatNumber(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return new Intl.NumberFormat('en-IN').format(value);
}

function formatUpdatedAt(iso) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

/**
 * Reusable, Data-Driven Mini Case Study Component
 * Automatically works for RotiWala, Chapa Kazi, Zam Zam Jewellers,
 * Lutf Jewellers, Al Hamd Jewellers, Zahra Physiotherapy, and any future client
 * returned by /api/portfolio or added to portfolioData.js.
 *
 * Strict integrity rules:
 * - Zero generic stock images.
 * - Zero fabricated results, growth claims, or placeholder analytics.
 * - Public Instagram profile totals are ALWAYS explicitly distinguished from
 *   agency-generated growth metrics.
 */
export default function ClientCaseStudy({
  project,
  igSnapshot = null,
  onOpenVideo,
}) {
  const igData = igSnapshot?.data || null;
  const igMedia = useMemo(
    () => (Array.isArray(igData?.media) ? igData.media.slice(0, 6) : []),
    [igData]
  );

  // Verified campaign/growth metrics explicitly marked verified (supports future backend records)
  const verifiedMetrics = useMemo(() => {
    if (!Array.isArray(project?.verifiedMetrics)) return [];
    return project.verifiedMetrics.filter(
      (m) => m && m.verified === true && m.label && m.value !== undefined && m.value !== null && m.value !== ''
    );
  }, [project?.verifiedMetrics]);

  // Real public profile snapshot from Meta Instagram API (explicitly NOT claimed as agency growth)
  const profileSnapshotStats = useMemo(() => {
    if (!igData) return [];
    const items = [
      { label: 'Posts', value: formatNumber(igData.mediaCount) },
      { label: 'Followers', value: formatNumber(igData.followersCount) },
      { label: 'Following', value: formatNumber(igData.followsCount) },
    ];
    return items.filter((i) => i.value !== null);
  }, [igData]);

  // Real published campaign visuals (only rendered if genuinely provided — never stock filler)
  const campaignVisuals = useMemo(() => {
    if (!Array.isArray(project?.campaignVisuals)) return [];
    return project.campaignVisuals.filter((v) => v && v.src);
  }, [project?.campaignVisuals]);

  // Best-performing content (rendered ONLY when verified analytics are supplied)
  const bestPerforming = useMemo(() => {
    if (!Array.isArray(project?.bestPerforming)) return [];
    return project.bestPerforming.filter((b) => b && b.verified === true && b.title);
  }, [project?.bestPerforming]);

  const updatedLabel = formatUpdatedAt(igSnapshot?.lastUpdatedAt || igData?.lastFetchedAt);
  const servicesList = Array.isArray(project?.services) && project.services.length > 0
    ? project.services
    : Array.isArray(project?.scope)
      ? project.scope
      : [];
  const deliverablesList = Array.isArray(project?.deliverables) ? project.deliverables : [];

  const hasCreativeMedia = igMedia.length > 0 || campaignVisuals.length > 0 || Boolean(project?.reelVideoSrc);
  const hasExploreLinks = Boolean(
    project?.instagramUrl ||
      project?.googleBusinessUrl ||
      project?.websiteUrl ||
      project?.caseStudyUrl
  );

  const emblemBg = project?.emblemBg || 'bg-white border-slate-200';
  const isDarkEmblem = emblemBg.includes('bg-[#0B') || emblemBg.includes('bg-[#0D') || emblemBg.includes('bg-[#0817') || emblemBg.includes('bg-black');

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-[0_6px_28px_-14px_rgba(7,26,56,0.08)]">
      {/* =================================================================
          1. ABOUT THE CLIENT
          ================================================================= */}
      <div className="p-5 sm:p-6 lg:p-7 border-b border-slate-100 bg-gradient-to-br from-white via-white to-[#F5F8FC]/70">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4 min-w-0">
            {project?.logo ? (
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl border flex items-center justify-center flex-shrink-0 overflow-hidden shadow-xs ${emblemBg}`}
              >
                <img
                  src={project.logo}
                  alt={`${project.client} logo`}
                  className="w-full h-full object-contain p-1"
                />
              </div>
            ) : (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#0866F5] text-white font-heading font-extrabold text-lg flex items-center justify-center flex-shrink-0">
                {(project?.client || 'DB').slice(0, 2).toUpperCase()}
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0866F5]">
                  {project?.index ? `${project.index} · ` : ''}About the Client
                </span>
                {project?.status && (
                  <span className="px-2 py-0.5 rounded-full bg-[#EBF3FE] text-[#0866F5] text-[10px] font-semibold">
                    {project.status}
                  </span>
                )}
              </div>

              <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-[1.7rem] leading-tight text-[#071A38] m-0">
                {project?.client}
              </h2>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
                <span className="font-medium text-[#334155]">{project?.industry}</span>
                {project?.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#0866F5]" />
                    {project.location}
                  </span>
                )}
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/${BRAND.phoneRaw || '916352478028'}?text=${encodeURIComponent(
              `Hi DigiBuddy4U! I viewed the ${project?.client} mini case study on your portfolio and would like to discuss a similar project.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFC629] hover:bg-[#FFD452] text-[#071A38] text-xs font-bold transition-colors whitespace-nowrap self-start flex-shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Start Similar Project</span>
          </a>
        </div>

        {project?.overview && (
          <p className="mt-4 text-xs sm:text-sm text-[#334155] leading-relaxed max-w-3xl m-0">
            {project.overview}
          </p>
        )}
      </div>

      {/* Case Study Body */}
      <div className="p-5 sm:p-6 lg:p-7 space-y-6">
        {/* =================================================================
            2. CLIENT OBJECTIVE + 3. WHAT WE DELIVERED (Clear 2-Column Narrative)
            ================================================================= */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* 2. Client Objective */}
          <div className="xl:col-span-5 rounded-xl bg-[#071A38] text-white p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFC629]">
                <Target className="w-3.5 h-3.5" />
                <span>Client Objective</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed m-0">
                {project?.objective || project?.tagline}
              </p>
            </div>

            {servicesList.length > 0 && (
              <div className="pt-3 border-t border-white/10">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#18D5E8] mb-2">
                  Core Services
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {servicesList.slice(0, 4).map((svc) => (
                    <span
                      key={svc}
                      className="px-2.5 py-1 rounded-md bg-white/[0.08] border border-white/10 text-[11px] font-medium text-white"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. What We Delivered */}
          <div className="xl:col-span-7 rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0866F5]">
                What We Delivered
              </span>
              {deliverablesList.length > 0 && (
                <span className="text-[10px] font-mono text-[#64748B]">
                  {deliverablesList.length} Key Deliverables
                </span>
              )}
            </div>

            {deliverablesList.length > 0 ? (
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {deliverablesList.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#172033] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0866F5] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#52627A] m-0">
                Full creative execution aligned with {project?.client}&apos;s brand scope.
              </p>
            )}
          </div>
        </div>

        {/* =================================================================
            4. RESULTS & IMPACT (Strictly Verified Metrics OR Labeled Snapshot)
            ================================================================= */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#071A38]">
              Results &amp; Impact
            </span>
            {updatedLabel && profileSnapshotStats.length > 0 && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#64748B]">
                <Clock className="w-3 h-3 text-[#0866F5]" />
                {igSnapshot?.isCachedFallback ? 'Cached snapshot' : 'Meta API synced'} · {updatedLabel} IST
              </span>
            )}
          </div>

          {verifiedMetrics.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {verifiedMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5"
                >
                  <div className="font-heading font-extrabold text-lg sm:text-xl text-[#071A38] leading-tight">
                    {metric.value}
                  </div>
                  <div className="text-[11px] font-semibold text-[#0866F5] mt-0.5">
                    {metric.label}
                  </div>
                  {metric.period && (
                    <div className="text-[10px] text-[#64748B] mt-0.5">{metric.period}</div>
                  )}
                </div>
              ))}
            </div>
          ) : profileSnapshotStats.length > 0 ? (
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-3">
                {profileSnapshotStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200 px-4 py-3"
                  >
                    <div className="font-heading font-extrabold text-lg sm:text-xl text-[#071A38] leading-none">
                      {stat.value}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] mt-1">
                      Current {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[#64748B] flex items-center gap-1.5 m-0">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0866F5] flex-shrink-0" />
                <span>
                  Current public Instagram profile totals retrieved via Meta API — not claimed as agency-generated growth without baseline analytics.
                </span>
              </p>
            </div>
          ) : (
            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-4 py-3 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#0866F5] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[#52627A] leading-relaxed m-0">
                <strong className="text-[#071A38]">Verified analytics pending:</strong>{' '}
                DigiBuddy4U publishes views, reach, growth, website, or Google Business results only after verified reporting sign-off — zero estimated or fabricated metrics.
              </p>
            </div>
          )}
        </div>

        {/* =================================================================
            5. CREATIVE SHOWCASE (Real Client Work Only — Zero Stock Filler)
            ================================================================= */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#071A38]">
              Creative Showcase
            </span>
            {project?.instagramHandle && (
              <span className="text-[11px] font-mono text-[#64748B]">
                @{project.instagramHandle}
              </span>
            )}
          </div>

          {hasCreativeMedia ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {project?.reelVideoSrc && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenVideo?.({
                      src: project.reelVideoSrc,
                      title: `${project.client} — Reel`,
                      permalink: project.instagramUrl,
                    })
                  }
                  className="group relative aspect-square rounded-xl overflow-hidden bg-[#071A38] border border-slate-200 hover:border-[#0866F5] flex flex-col items-center justify-center p-2 text-white"
                >
                  <span className="w-9 h-9 rounded-full bg-[#FFC629] text-[#071A38] flex items-center justify-center mb-1.5 transition-transform group-hover:scale-110">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                  <span className="text-[10px] font-bold">Play Reel</span>
                </button>
              )}

              {campaignVisuals.map((visual, i) => (
                <a
                  key={visual.src + i}
                  href={visual.href || project.websiteUrl || project.instagramUrl || '#'}
                  target={visual.href ? '_blank' : undefined}
                  rel={visual.href ? 'noopener noreferrer' : undefined}
                  className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 hover:border-[#0866F5] transition-colors"
                >
                  <img
                    src={visual.src}
                    alt={visual.alt || `${project.client} creative`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
              ))}

              {igMedia.map((item) => {
                const isVideo =
                  item.mediaProductType === 'REELS' || item.mediaType === 'VIDEO';
                const thumb = item.thumbnailUrl || item.mediaUrl;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (isVideo && item.mediaUrl) {
                        onOpenVideo?.({
                          src: item.mediaUrl,
                          poster: thumb,
                          title: project.client,
                          permalink: item.permalink,
                        });
                      } else {
                        window.open(
                          item.permalink || project.instagramUrl,
                          '_blank',
                          'noopener,noreferrer'
                        );
                      }
                    }}
                    title={item.caption || project.client}
                    className="group relative aspect-square rounded-xl overflow-hidden bg-[#071A38] border border-slate-200 hover:border-[#0866F5] transition-colors"
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={item.caption || `${project.client} post`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/60">
                        <ImageIcon className="w-4 h-4" />
                      </div>
                    )}
                    <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#071A38]/80 text-white flex items-center justify-center">
                      {isVideo ? (
                        <Film className="w-3 h-3" />
                      ) : item.mediaType === 'CAROUSEL_ALBUM' ? (
                        <Layers className="w-3 h-3" />
                      ) : (
                        <ImageIcon className="w-3 h-3" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            /* Honest Brand-Only Creative Anchor (Zero Generic Stock Imagery) */
            <div
              className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                project?.isTypographic
                  ? 'bg-[#0866F5] border-[#0866F5] text-white'
                  : isDarkEmblem
                    ? 'bg-[#0B0F1A] border-white/10 text-white'
                    : 'bg-[#F8FAFC] border-slate-200 text-[#071A38]'
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                {project?.logo ? (
                  <div
                    className={`w-16 h-16 rounded-xl border p-1.5 flex items-center justify-center flex-shrink-0 ${emblemBg}`}
                  >
                    <img
                      src={project.logo}
                      alt={project.client}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : null}
                <div className="space-y-1 min-w-0">
                  <div className="font-heading font-bold text-sm sm:text-base">
                    {project?.instagramUrl
                      ? `Live Reels, Posts & Carousels on @${project.instagramHandle}`
                      : project?.googleBusinessUrl
                        ? 'Verified Showroom Listing & Local Maps Presence'
                        : 'Campaign Assets Pending Client Sign-Off'}
                  </div>
                  <p
                    className={`text-xs leading-relaxed m-0 ${
                      project?.isTypographic
                        ? 'text-blue-100'
                        : isDarkEmblem
                          ? 'text-slate-300'
                          : 'text-[#52627A]'
                    }`}
                  >
                    {project?.instagramUrl
                      ? 'Reels and posts load here automatically once authorized Meta API tokens are connected. Click below to view original published creatives directly.'
                      : project?.googleBusinessUrl
                        ? 'Explore the verified Google Business Profile with showroom photos, categories, and customer contact access.'
                        : 'We showcase authentic client visuals only after formal approval — zero stock imagery or placeholder mockups.'}
                  </p>
                </div>
              </div>

              {project?.instagramUrl && (
                <a
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFC629] hover:bg-[#FFD452] text-[#071A38] text-xs font-bold whitespace-nowrap self-start sm:self-auto flex-shrink-0 transition-colors"
                >
                  <span>View Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {!project?.instagramUrl && project?.googleBusinessUrl && (
                <a
                  href={project.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFC629] hover:bg-[#FFD452] text-[#071A38] text-xs font-bold whitespace-nowrap self-start sm:self-auto flex-shrink-0 transition-colors"
                >
                  <span>Open Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* =================================================================
            6. BEST PERFORMING CONTENT (Shown ONLY When Verified Analytics Exist)
            ================================================================= */}
        {bestPerforming.length > 0 && (
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#071A38]">
              <Award className="w-3.5 h-3.5 text-[#FFC629]" />
              <span>Best Performing Content</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {bestPerforming.map((item) => (
                <a
                  key={item.title}
                  href={item.url || project?.instagramUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0866F5] p-3.5 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#071A38] truncate">{item.title}</div>
                    {item.metric && (
                      <div className="text-[11px] font-semibold text-[#0866F5] mt-0.5">
                        {item.metric}
                      </div>
                    )}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0866F5] flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* =================================================================
            7. EXPLORE CLIENT (Relevant Live Links Only)
            ================================================================= */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#64748B]">
            Explore Client
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {project?.instagramUrl && (
              <a
                href={project.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#071A38] hover:bg-[#0866F5] text-white text-xs font-bold transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {project?.googleBusinessUrl && (
              <a
                href={project.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#071A38] hover:bg-[#0866F5] text-white text-xs font-bold transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Google Business</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {project?.websiteUrl && (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F8FAFC] hover:bg-[#0866F5] hover:text-white border border-slate-200 text-[#071A38] text-xs font-semibold transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Website</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {project?.caseStudyUrl && (
              <Link
                to={project.caseStudyUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EBF3FE] hover:bg-[#0866F5] hover:text-white text-[#0866F5] text-xs font-bold transition-colors"
              >
                <span>Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}

            {!hasExploreLinks && (
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EBF3FE] hover:bg-[#0866F5] hover:text-white text-[#0866F5] text-xs font-bold transition-colors"
              >
                <span>Request Portfolio Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

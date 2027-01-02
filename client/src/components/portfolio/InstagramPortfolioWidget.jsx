import React, { useMemo, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Layers,
  Play,
  RefreshCw,
} from 'lucide-react';
import { InstagramIcon } from '../common/SocialIcons';

function formatCount(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-IN').format(value);
}

function formatUpdatedTimestamp(isoString) {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;

  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  const diffMin = Math.max(0, Math.round((Date.now() - date.getTime()) / 60000));
  let relative = 'just now';
  if (diffMin >= 1 && diffMin < 60) {
    relative = `${diffMin} min ago`;
  } else if (diffMin >= 60 && diffMin < 1440) {
    const hrs = Math.round(diffMin / 60);
    relative = `${hrs}h ago`;
  } else if (diffMin >= 1440) {
    const days = Math.round(diffMin / 1440);
    relative = `${days}d ago`;
  }

  return { formatted: `${formatted} IST`, relative };
}

function getMediaBadge(item) {
  const isReel = item.mediaProductType === 'REELS';
  if (isReel) {
    return { label: 'Reel', Icon: Film };
  }
  if (item.mediaType === 'VIDEO') {
    return { label: 'Video', Icon: Play };
  }
  if (item.mediaType === 'CAROUSEL_ALBUM') {
    return { label: 'Carousel', Icon: Layers };
  }
  return { label: 'Post', Icon: ImageIcon };
}

/**
 * Clean, compact, original DigiBuddy4U-branded Instagram Portfolio Widget.
 * - Powered exclusively by backend-cached official Meta Instagram Graph API responses.
 * - Never exposes tokens, never fabricates stats, and never claims stale data is live.
 */
export default function InstagramPortfolioWidget({
  snapshot,
  clientName,
  handle,
  profileUrl,
  fallbackLogo,
  loading = false,
  compact = false,
}) {
  const [avatarBroken, setAvatarBroken] = useState(false);

  const profileData = snapshot?.data || null;
  const username = profileData?.username || snapshot?.handle || handle || '';
  const displayName = profileData?.name || clientName || username;
  const resolvedProfileUrl =
    profileData?.profileUrl ||
    snapshot?.profileUrl ||
    profileUrl ||
    (username ? `https://www.instagram.com/${username}/` : '');

  const avatarSrc =
    !avatarBroken && profileData?.profilePictureUrl
      ? profileData.profilePictureUrl
      : fallbackLogo || '';

  const mediaItems = useMemo(
    () => (Array.isArray(profileData?.media) ? profileData.media.slice(0, 6) : []),
    [profileData]
  );

  const updatedInfo = useMemo(
    () => formatUpdatedTimestamp(snapshot?.lastUpdatedAt || profileData?.lastFetchedAt),
    [snapshot?.lastUpdatedAt, profileData?.lastFetchedAt]
  );

  const isFresh = Boolean(snapshot?.isFresh && profileData);
  const isCachedFallback = Boolean(snapshot?.isCachedFallback && profileData);

  // Determine honest status pill (never falsely labels static/stale data as LIVE)
  const statusPill = loading
    ? {
        label: 'Syncing…',
        className: 'bg-slate-100 text-slate-600 border-slate-200',
        dotClass: 'bg-slate-400 animate-pulse',
      }
    : isFresh
      ? {
          label: 'Meta API Synced',
          className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          dotClass: 'bg-emerald-500',
        }
      : isCachedFallback
        ? {
            label: 'Cached Snapshot',
            className: 'bg-amber-50 text-amber-800 border-amber-200',
            dotClass: 'bg-amber-500',
          }
        : {
            label: snapshot?.status === 'unavailable' ? 'Feed Unavailable' : 'API Not Connected',
            className: 'bg-slate-100 text-slate-700 border-slate-200',
            dotClass: 'bg-slate-400',
          };

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_6px_24px_-12px_rgba(7,26,56,0.1)] overflow-hidden">
      {/* DigiBuddy4U-Branded Header */}
      <div className="bg-[#071A38] text-white px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-white p-0.5 ring-2 ring-[#FFC629]/60 overflow-hidden flex-shrink-0 flex items-center justify-center">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={`@${username || clientName} profile picture`}
                onError={() => setAvatarBroken(true)}
                className="w-full h-full object-cover rounded-[10px]"
              />
            ) : (
              <InstagramIcon className="w-6 h-6 text-[#071A38]" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-white truncate">
                <InstagramIcon className="w-3.5 h-3.5 text-[#18D5E8] flex-shrink-0" />
                <span>{username ? `@${username}` : displayName}</span>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusPill.className}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusPill.dotClass}`} />
                {statusPill.label}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 truncate mt-0.5 m-0">{displayName}</p>
          </div>
        </div>

        {resolvedProfileUrl && (
          <a
            href={resolvedProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFC629] hover:bg-[#FFD452] text-[#071A38] text-[11px] font-bold transition-colors flex-shrink-0 self-start sm:self-auto"
          >
            <span>View Instagram Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 space-y-4">
        {loading ? (
          <div className="grid grid-cols-3 gap-2.5 animate-pulse" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-14 rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : profileData ? (
          <>
            {/* Actual Meta API Counts (Zero Fabricated Numbers) */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Posts', value: formatCount(profileData.mediaCount) },
                { label: 'Followers', value: formatCount(profileData.followersCount) },
                { label: 'Following', value: formatCount(profileData.followsCount) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#F5F8FC] border border-slate-200/80 px-3 py-2.5 text-center"
                >
                  <div className="font-heading font-extrabold text-base sm:text-lg text-[#071A38] leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#52627A] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Fallback notice when showing cached snapshot after an API error */}
            {isCachedFallback && snapshot?.message && (
              <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] text-amber-900">
                {snapshot.message}
              </div>
            )}

            {/* Latest 6 Posts & Reels */}
            {mediaItems.length > 0 ? (
              <div
                className={`grid gap-2 ${
                  compact ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-6'
                }`}
              >
                {mediaItems.map((item) => {
                  const { label, Icon } = getMediaBadge(item);
                  const thumb = item.thumbnailUrl || item.mediaUrl;
                  return (
                    <a
                      key={item.id}
                      href={item.permalink || resolvedProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.caption || `${displayName} — ${label}`}
                      className="group relative aspect-square rounded-xl overflow-hidden bg-[#071A38] border border-slate-200 hover:border-[#0866F5] transition-colors block"
                    >
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={item.caption || `${displayName} Instagram ${label}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/60">
                          <Icon className="w-5 h-5" />
                        </div>
                      )}

                      <div className="absolute inset-0 bg-[#071A38]/0 group-hover:bg-[#071A38]/35 transition-colors" />

                      <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#071A38]/75 backdrop-blur-sm text-white flex items-center justify-center">
                        <Icon className="w-3 h-3" />
                      </span>
                    </a>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-[#52627A] m-0">
                No recent posts or reels were returned by the Instagram API for this account yet.
              </p>
            )}
          </>
        ) : (
          /* Honest Unavailable / Pending Authorization State — ZERO Fake Numbers */
          <div className="rounded-xl bg-[#F5F8FC] border border-slate-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#071A38] m-0">
                {snapshot?.status === 'unavailable'
                  ? 'Instagram metrics are temporarily unavailable.'
                  : 'Authorized Meta Instagram sync is pending configuration.'}
              </p>
              <p className="text-[11px] text-[#52627A] leading-relaxed m-0">
                Real post, follower, and following counts plus the latest 6 posts &amp; reels appear here automatically once synced via the official Meta Instagram API (cached every 30 minutes).
              </p>
            </div>
          </div>
        )}

        {/* Footer: Honest Last Updated Timestamp */}
        <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#0866F5]" />
            {updatedInfo ? (
              <span>
                Last updated: <strong className="text-[#071A38]">{updatedInfo.formatted}</strong> ({updatedInfo.relative})
              </span>
            ) : (
              <span>Last updated: Awaiting first successful Meta API sync</span>
            )}
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-slate-400">
            <RefreshCw className="w-3 h-3" />
            Refreshes every {snapshot?.cacheTtlMinutes || 30}m
          </span>
        </div>
      </div>
    </div>
  );
}

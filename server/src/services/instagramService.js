import { ENV } from '../config/env.js';
import { isDbConnected } from '../config/db.js';
import InstagramCache from '../models/InstagramCache.js';

/**
 * Official Meta Instagram Graph API Portfolio Service
 * - Keeps all access tokens strictly server-side (never returned to clients or logged).
 * - Uses Bearer Authorization header so tokens never appear in URLs or proxy logs.
 * - Caches snapshots in memory + MongoDB for 30 minutes (configurable via INSTAGRAM_CACHE_TTL_MS).
 * - De-duplicates concurrent Meta API requests per account.
 * - If Meta API is unavailable, returns the last successfully retrieved snapshot
 *   along with its exact timestamp (never claiming it is live).
 */

const CACHE_TTL_MS = Math.max(60 * 1000, Number(ENV.INSTAGRAM_CACHE_TTL_MS) || 30 * 60 * 1000);
const FETCH_TIMEOUT_MS = 8000;
const MAX_MEDIA_ITEMS = 6;

const DEFAULT_CLIENT_HANDLES = {
  rotiwala: 'rotiwaladelivery',
  'chapa-kazi': 'chapakazi.in',
  'zam-zam-jewellers': 'zam_zam_jewellers428',
};

const memoryCache = new Map();
const inFlightRequests = new Map();
let refreshTimer = null;

function sanitizeErrorMessage(err, token) {
  let msg = String(err?.message || 'Instagram API request failed');
  if (token) {
    msg = msg.split(token).join('[REDACTED]');
  }
  return msg.slice(0, 220);
}

function normalizeHandle(raw) {
  return String(raw || '').trim().replace(/^@/, '').toLowerCase();
}

function normalizeSlug(raw) {
  return String(raw || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
}

/**
 * Builds the deduplicated list of authorized Instagram accounts from backend env vars.
 */
export function getAuthorizedInstagramAccounts() {
  const accountMap = new Map();

  const register = (entry) => {
    const slug = normalizeSlug(entry?.slug);
    const accessToken = String(entry?.accessToken || '').trim();
    const igUserId = String(entry?.igUserId || '').trim();
    const handle = normalizeHandle(entry?.handle || DEFAULT_CLIENT_HANDLES[slug] || '');

    if (!slug || !accessToken || !igUserId) return;

    const rawType = String(entry?.apiType || '').trim().toLowerCase();
    const apiType =
      rawType === 'instagram' || rawType === 'facebook'
        ? rawType
        : igUserId === 'me'
          ? 'instagram'
          : 'facebook';

    accountMap.set(slug, {
      slug,
      handle,
      igUserId,
      accessToken,
      apiType,
      profileUrl: handle ? `https://www.instagram.com/${handle}/` : '',
    });
  };

  // Convenience individual env variables for existing approved clients
  register({
    slug: 'rotiwala',
    handle: DEFAULT_CLIENT_HANDLES.rotiwala,
    igUserId: ENV.IG_USER_ID_ROTIWALA,
    accessToken: ENV.IG_TOKEN_ROTIWALA,
    apiType: ENV.IG_API_TYPE_ROTIWALA,
  });
  register({
    slug: 'chapa-kazi',
    handle: DEFAULT_CLIENT_HANDLES['chapa-kazi'],
    igUserId: ENV.IG_USER_ID_CHAPA_KAZI,
    accessToken: ENV.IG_TOKEN_CHAPA_KAZI,
    apiType: ENV.IG_API_TYPE_CHAPA_KAZI,
  });
  register({
    slug: 'zam-zam-jewellers',
    handle: DEFAULT_CLIENT_HANDLES['zam-zam-jewellers'],
    igUserId: ENV.IG_USER_ID_ZAM_ZAM_JEWELLERS,
    accessToken: ENV.IG_TOKEN_ZAM_ZAM_JEWELLERS,
    apiType: ENV.IG_API_TYPE_ZAM_ZAM_JEWELLERS,
  });

  // Optional JSON array for any additional authorized client accounts
  if (ENV.INSTAGRAM_ACCOUNTS_JSON) {
    try {
      const parsed = JSON.parse(ENV.INSTAGRAM_ACCOUNTS_JSON);
      if (Array.isArray(parsed)) {
        parsed.forEach(register);
      }
    } catch {
      console.warn('⚠️ Invalid INSTAGRAM_ACCOUNTS_JSON format; skipping JSON account list.');
    }
  }

  return Array.from(accountMap.values());
}

/**
 * Serializes a cached snapshot into a safe public response object (zero secrets).
 */
function serializeSnapshot(doc) {
  if (!doc) return null;
  const rawMedia = Array.isArray(doc.media) ? doc.media.slice(0, MAX_MEDIA_ITEMS) : [];
  const username = doc.username || doc.handle || '';
  const profileUrl =
    doc.profileUrl || (username ? `https://www.instagram.com/${username}/` : '');

  return {
    slug: doc.slug,
    handle: doc.handle || username,
    username,
    name: doc.name || '',
    profilePictureUrl: doc.profilePictureUrl || '',
    profileUrl,
    followersCount: typeof doc.followersCount === 'number' ? doc.followersCount : null,
    followsCount: typeof doc.followsCount === 'number' ? doc.followsCount : null,
    mediaCount: typeof doc.mediaCount === 'number' ? doc.mediaCount : null,
    media: rawMedia.map((m) => ({
      id: m.id,
      caption: String(m.caption || '').slice(0, 180),
      mediaType: m.mediaType || 'UNKNOWN',
      mediaProductType: m.mediaProductType || '',
      mediaUrl: m.mediaUrl || '',
      thumbnailUrl: m.thumbnailUrl || '',
      permalink: m.permalink || profileUrl,
      timestamp: m.timestamp || '',
    })),
    source: 'meta_graph_api',
    lastFetchedAt: doc.lastFetchedAt ? new Date(doc.lastFetchedAt).toISOString() : null,
  };
}

async function readCachedSnapshot(slug) {
  const mem = memoryCache.get(slug);
  if (mem && mem.lastFetchedAt) {
    return mem;
  }

  if (isDbConnected()) {
    try {
      const dbDoc = await InstagramCache.findOne({ slug }).lean();
      if (dbDoc) {
        const serialized = serializeSnapshot(dbDoc);
        if (serialized && serialized.lastFetchedAt) {
          memoryCache.set(slug, serialized);
          return serialized;
        }
      }
    } catch {
      // Ignore DB read issues gracefully
    }
  }

  return mem || null;
}

async function saveSnapshot(snapshot) {
  memoryCache.set(snapshot.slug, snapshot);

  if (isDbConnected()) {
    try {
      await InstagramCache.findOneAndUpdate(
        { slug: snapshot.slug },
        {
          $set: {
            handle: snapshot.handle,
            username: snapshot.username,
            name: snapshot.name,
            profilePictureUrl: snapshot.profilePictureUrl,
            profileUrl: snapshot.profileUrl,
            followersCount: snapshot.followersCount,
            followsCount: snapshot.followsCount,
            mediaCount: snapshot.mediaCount,
            media: snapshot.media,
            source: 'meta_graph_api',
            lastFetchedAt: new Date(snapshot.lastFetchedAt),
            lastAttemptAt: new Date(),
            lastError: '',
          },
        },
        { upsert: true, new: true }
      );
    } catch (err) {
      console.warn(`⚠️ Failed to persist Instagram cache for ${snapshot.slug}:`, err.message);
    }
  }
}

async function recordFetchError(slug, sanitizedError) {
  if (!isDbConnected()) return;
  try {
    await InstagramCache.findOneAndUpdate(
      { slug },
      {
        $set: {
          lastAttemptAt: new Date(),
          lastError: sanitizedError,
        },
      },
      { upsert: false }
    );
  } catch {
    // Non-critical diagnostic update
  }
}

async function fetchJsonWithTimeout(url, accessToken) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const apiMsg = payload?.error?.message || `Meta API HTTP ${response.status}`;
      throw new Error(apiMsg);
    }
    return payload;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetches live profile stats and latest 6 posts/reels from Meta Instagram Graph API.
 */
async function fetchAccountFromMetaApi(account) {
  const version = ENV.INSTAGRAM_API_VERSION || 'v21.0';
  const host =
    account.apiType === 'instagram'
      ? 'https://graph.instagram.com'
      : 'https://graph.facebook.com';
  const nodeId = encodeURIComponent(account.igUserId);

  const profileFields =
    'id,username,name,profile_picture_url,followers_count,follows_count,media_count';
  const mediaFields =
    'id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp';

  const profileUrl = `${host}/${version}/${nodeId}?fields=${profileFields}`;
  const mediaUrl = `${host}/${version}/${nodeId}/media?fields=${mediaFields}&limit=${MAX_MEDIA_ITEMS}`;

  const [profileRes, mediaRes] = await Promise.all([
    fetchJsonWithTimeout(profileUrl, account.accessToken),
    fetchJsonWithTimeout(mediaUrl, account.accessToken),
  ]);

  const username = profileRes.username || account.handle || '';
  const items = Array.isArray(mediaRes?.data) ? mediaRes.data.slice(0, MAX_MEDIA_ITEMS) : [];

  const normalizedMedia = items.map((item) => {
    const mediaType = ['IMAGE', 'VIDEO', 'CAROUSEL_ALBUM'].includes(item.media_type)
      ? item.media_type
      : 'UNKNOWN';

    return {
      id: String(item.id || ''),
      caption: String(item.caption || '').slice(0, 180),
      mediaType,
      mediaProductType: String(item.media_product_type || ''),
      mediaUrl: String(item.media_url || ''),
      thumbnailUrl: String(item.thumbnail_url || ''),
      permalink: String(item.permalink || (username ? `https://www.instagram.com/${username}/` : '')),
      timestamp: String(item.timestamp || ''),
    };
  });

  const snapshot = serializeSnapshot({
    slug: account.slug,
    handle: account.handle || username,
    username,
    name: String(profileRes.name || ''),
    profilePictureUrl: String(profileRes.profile_picture_url || ''),
    profileUrl: username
      ? `https://www.instagram.com/${username}/`
      : account.profileUrl,
    followersCount:
      typeof profileRes.followers_count === 'number' ? profileRes.followers_count : null,
    followsCount:
      typeof profileRes.follows_count === 'number' ? profileRes.follows_count : null,
    mediaCount:
      typeof profileRes.media_count === 'number' ? profileRes.media_count : null,
    media: normalizedMedia,
    lastFetchedAt: new Date().toISOString(),
  });

  return snapshot;
}

/**
 * Returns public Instagram state for one client slug with 30-min caching and safe fallback.
 */
export async function getClientInstagramData(rawSlug, { forceRefresh = false } = {}) {
  const slug = normalizeSlug(rawSlug);
  const authorizedAccounts = getAuthorizedInstagramAccounts();
  const account = authorizedAccounts.find((a) => a.slug === slug) || null;
  const cached = await readCachedSnapshot(slug);

  const cachedAgeMs = cached?.lastFetchedAt
    ? Date.now() - new Date(cached.lastFetchedAt).getTime()
    : Infinity;
  const isCacheFresh = Boolean(cached && cached.lastFetchedAt && cachedAgeMs < CACHE_TTL_MS);

  // Return fresh cached snapshot directly
  if (isCacheFresh && !forceRefresh) {
    return {
      slug,
      handle: cached.handle || DEFAULT_CLIENT_HANDLES[slug] || '',
      profileUrl:
        cached.profileUrl ||
        (DEFAULT_CLIENT_HANDLES[slug]
          ? `https://www.instagram.com/${DEFAULT_CLIENT_HANDLES[slug]}/`
          : ''),
      configured: Boolean(account),
      status: 'ok',
      isFresh: true,
      isCachedFallback: false,
      lastUpdatedAt: cached.lastFetchedAt,
      nextRefreshAt: new Date(new Date(cached.lastFetchedAt).getTime() + CACHE_TTL_MS).toISOString(),
      cacheTtlMinutes: Math.round(CACHE_TTL_MS / 60000),
      data: cached,
    };
  }

  // No authorized credentials configured for this account on the backend
  if (!account) {
    const defaultHandle = cached?.handle || DEFAULT_CLIENT_HANDLES[slug] || '';
    if (cached && cached.lastFetchedAt) {
      return {
        slug,
        handle: defaultHandle,
        profileUrl:
          cached.profileUrl ||
          (defaultHandle ? `https://www.instagram.com/${defaultHandle}/` : ''),
        configured: false,
        status: 'cached_fallback',
        isFresh: false,
        isCachedFallback: true,
        lastUpdatedAt: cached.lastFetchedAt,
        nextRefreshAt: null,
        cacheTtlMinutes: Math.round(CACHE_TTL_MS / 60000),
        message: 'Showing last successfully retrieved data. Live Meta API token is not configured.',
        data: cached,
      };
    }

    return {
      slug,
      handle: defaultHandle,
      profileUrl: defaultHandle ? `https://www.instagram.com/${defaultHandle}/` : '',
      configured: false,
      status: 'not_configured',
      isFresh: false,
      isCachedFallback: false,
      lastUpdatedAt: null,
      nextRefreshAt: null,
      cacheTtlMinutes: Math.round(CACHE_TTL_MS / 60000),
      message: 'Instagram API access is not configured yet for this account.',
      data: null,
    };
  }

  // De-duplicate concurrent requests to Meta API for the same account
  let pending = inFlightRequests.get(slug);
  if (!pending) {
    pending = fetchAccountFromMetaApi(account)
      .then(async (freshSnapshot) => {
        await saveSnapshot(freshSnapshot);
        return freshSnapshot;
      })
      .finally(() => {
        inFlightRequests.delete(slug);
      });
    inFlightRequests.set(slug, pending);
  }

  try {
    const freshSnapshot = await pending;
    return {
      slug,
      handle: freshSnapshot.handle || account.handle,
      profileUrl: freshSnapshot.profileUrl || account.profileUrl,
      configured: true,
      status: 'ok',
      isFresh: true,
      isCachedFallback: false,
      lastUpdatedAt: freshSnapshot.lastFetchedAt,
      nextRefreshAt: new Date(
        new Date(freshSnapshot.lastFetchedAt).getTime() + CACHE_TTL_MS
      ).toISOString(),
      cacheTtlMinutes: Math.round(CACHE_TTL_MS / 60000),
      data: freshSnapshot,
    };
  } catch (err) {
    const safeError = sanitizeErrorMessage(err, account.accessToken);
    console.warn(`⚠️ Instagram Meta API refresh failed for "${slug}": ${safeError}`);
    await recordFetchError(slug, safeError);

    if (cached && cached.lastFetchedAt) {
      return {
        slug,
        handle: cached.handle || account.handle,
        profileUrl: cached.profileUrl || account.profileUrl,
        configured: true,
        status: 'cached_fallback',
        isFresh: false,
        isCachedFallback: true,
        lastUpdatedAt: cached.lastFetchedAt,
        nextRefreshAt: null,
        cacheTtlMinutes: Math.round(CACHE_TTL_MS / 60000),
        message: 'Live sync temporarily unavailable. Showing last successfully retrieved data.',
        data: cached,
      };
    }

    return {
      slug,
      handle: account.handle,
      profileUrl: account.profileUrl,
      configured: true,
      status: 'unavailable',
      isFresh: false,
      isCachedFallback: false,
      lastUpdatedAt: null,
      nextRefreshAt: null,
      cacheTtlMinutes: Math.round(CACHE_TTL_MS / 60000),
      message: 'Instagram data is temporarily unavailable.',
      data: null,
    };
  }
}

/**
 * Returns Instagram snapshots for all authorized accounts and known Instagram client slugs.
 */
export async function getAllClientInstagramSnapshots() {
  const authorizedSlugs = getAuthorizedInstagramAccounts().map((a) => a.slug);
  const knownSlugs = Object.keys(DEFAULT_CLIENT_HANDLES);

  let dbSlugs = [];
  if (isDbConnected()) {
    try {
      const docs = await InstagramCache.find({}, { slug: 1 }).lean();
      dbSlugs = docs.map((d) => d.slug).filter(Boolean);
    } catch {
      // Ignore DB lookup errors gracefully
    }
  }

  const allSlugs = Array.from(new Set([...authorizedSlugs, ...knownSlugs, ...dbSlugs]));
  const results = await Promise.all(allSlugs.map((slug) => getClientInstagramData(slug)));
  return results;
}

/**
 * Optional background refresh scheduler (every 30 minutes) when accounts are configured.
 */
export function startInstagramRefreshScheduler() {
  if (refreshTimer) return;
  const accounts = getAuthorizedInstagramAccounts();
  if (accounts.length === 0) return;

  const refreshAll = async () => {
    for (const acc of accounts) {
      await getClientInstagramData(acc.slug, { forceRefresh: false }).catch(() => {});
    }
  };

  // Warm cache shortly after startup without delaying server boot
  setTimeout(refreshAll, 5000).unref?.();
  refreshTimer = setInterval(refreshAll, CACHE_TTL_MS);
  refreshTimer.unref?.();
}

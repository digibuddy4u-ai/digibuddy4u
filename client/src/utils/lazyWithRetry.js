import { lazy } from 'react';

const CHUNK_RELOAD_KEY = 'db4u_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 15000;

/**
 * Detects browser dynamic-import / stale-chunk errors that occur after
 * a new deployment invalidates previously hashed JS/CSS chunk URLs.
 */
export function isChunkLoadError(error) {
  const message = String(error?.message || error || '').toLowerCase();
  const name = String(error?.name || '').toLowerCase();

  return (
    name === 'chunkloaderror' ||
    message.includes('failed to fetch dynamically imported module') ||
    message.includes('importing a module script failed') ||
    message.includes('error loading dynamically imported module') ||
    message.includes('loading chunk') ||
    message.includes('loading css chunk') ||
    message.includes('mime type')
  );
}

/**
 * Performs at most one automatic page reload per cooldown window to fetch
 * the latest index.html and chunk manifest after a deployment.
 * Returns true if a reload was triggered.
 */
export function reloadOnceForChunkError() {
  if (typeof window === 'undefined') return false;

  try {
    const lastReloadAt = Number(window.sessionStorage.getItem(CHUNK_RELOAD_KEY) || 0);
    const now = Date.now();
    if (lastReloadAt && now - lastReloadAt < RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(now));
  } catch {
    // If sessionStorage is blocked, avoid risking an infinite reload loop.
    return false;
  }

  window.location.reload();
  return true;
}

/**
 * Drop-in replacement for React.lazy() that transparently recovers from
 * stale deployment chunks by reloading once onto the target route instead
 * of flashing an ErrorBoundary screen.
 */
export function lazyWithRetry(importer) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (error) {
      if (isChunkLoadError(error) && reloadOnceForChunkError()) {
        // Keep Suspense fallback visible while the browser reloads cleanly
        return new Promise(() => {});
      }
      throw error;
    }
  });
}

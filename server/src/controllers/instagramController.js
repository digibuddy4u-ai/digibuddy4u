import {
  getAllClientInstagramSnapshots,
  getClientInstagramData,
} from '../services/instagramService.js';

const SLUG_PATTERN = /^[a-z0-9-]+$/;

/**
 * GET /api/instagram
 * Public endpoint returning cached/synced snapshots for all authorized client Instagram accounts.
 * Access tokens are NEVER returned.
 */
export async function listInstagramAccounts(req, res, next) {
  try {
    const accounts = await getAllClientInstagramSnapshots();
    res.set('Cache-Control', 'public, max-age=300, s-maxage=300');
    res.status(200).json({
      success: true,
      count: accounts.length,
      data: accounts,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/instagram/:slug
 * Public endpoint returning cached/synced snapshot for one authorized client account.
 */
export async function getInstagramAccount(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    if (!slug || !SLUG_PATTERN.test(slug)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid client account identifier.',
      });
    }

    const result = await getClientInstagramData(slug);
    res.set('Cache-Control', 'public, max-age=300, s-maxage=300');
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/instagram/:slug/refresh
 * Admin-protected endpoint to force-refresh a client account's Instagram cache immediately.
 */
export async function refreshInstagramAccount(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    if (!slug || !SLUG_PATTERN.test(slug)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid client account identifier.',
      });
    }

    const result = await getClientInstagramData(slug, { forceRefresh: true });
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

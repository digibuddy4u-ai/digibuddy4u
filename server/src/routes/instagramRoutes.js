import express from 'express';
import {
  listInstagramAccounts,
  getInstagramAccount,
  refreshInstagramAccount,
} from '../controllers/instagramController.js';
import { protect } from '../middleware/auth.js';
import { generalLimiter, loginLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Public cached snapshots (tokens never exposed)
router.get('/', generalLimiter, listInstagramAccounts);
router.get('/:slug', generalLimiter, getInstagramAccount);

// Admin-only forced refresh
router.post('/:slug/refresh', protect, loginLimiter, refreshInstagramAccount);

export default router;

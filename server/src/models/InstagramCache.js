import mongoose from 'mongoose';

const instagramMediaItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    caption: { type: String, default: '' },
    mediaType: {
      type: String,
      enum: ['IMAGE', 'VIDEO', 'CAROUSEL_ALBUM', 'UNKNOWN'],
      default: 'UNKNOWN',
    },
    mediaProductType: { type: String, default: '' },
    mediaUrl: { type: String, default: '' },
    thumbnailUrl: { type: String, default: '' },
    permalink: { type: String, default: '' },
    timestamp: { type: String, default: '' },
  },
  { _id: false }
);

/**
 * Stores ONLY public Instagram profile snapshots retrieved from the official
 * Meta Instagram Graph API. Access tokens are NEVER persisted here.
 */
const instagramCacheSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    handle: { type: String, trim: true, default: '' },
    username: { type: String, trim: true, default: '' },
    name: { type: String, trim: true, default: '' },
    profilePictureUrl: { type: String, default: '' },
    profileUrl: { type: String, default: '' },
    followersCount: { type: Number, default: null },
    followsCount: { type: Number, default: null },
    mediaCount: { type: Number, default: null },
    media: { type: [instagramMediaItemSchema], default: [] },
    source: { type: String, default: 'meta_graph_api' },
    lastFetchedAt: { type: Date, default: null },
    lastAttemptAt: { type: Date, default: null },
    lastError: { type: String, default: '' },
  },
  { timestamps: true }
);

const InstagramCache =
  mongoose.models.InstagramCache || mongoose.model('InstagramCache', instagramCacheSchema);

export default InstagramCache;

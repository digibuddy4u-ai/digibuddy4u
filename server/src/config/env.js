import dotenv from 'dotenv';
dotenv.config();

const defaultOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5173',
  'http://localhost:5174',
  'https://digibuddy4u.com',
  'https://www.digibuddy4u.com',
  'https://admin.digibuddy4u.com',
  'https://digibuddy4u.vercel.app',
  process.env.CLIENT_URL,
  process.env.ADMIN_URL,
].filter(Boolean);

const configuredOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean)
  : [];

export const ENV = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI: process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/digibuddy4u',
  JWT_SECRET: process.env.JWT_SECRET || 'fallback_secret_key_digibuddy4u_2026',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:3000',
  ADMIN_URL: process.env.ADMIN_URL || 'http://localhost:3001',
  CORS_ORIGIN: Array.from(new Set([...defaultOrigins, ...configuredOrigins])),
  WHATSAPP_API_TOKEN: process.env.WHATSAPP_API_TOKEN || '',
  WHATSAPP_PHONE_NUMBER_ID: process.env.WHATSAPP_PHONE_NUMBER_ID || '',
  WHATSAPP_API_VERSION: process.env.WHATSAPP_API_VERSION || 'v21.0',
  WHATSAPP_PDF_TEMPLATE_NAME: process.env.WHATSAPP_PDF_TEMPLATE_NAME || '',
  WHATSAPP_TEMPLATE_LANGUAGE: process.env.WHATSAPP_TEMPLATE_LANGUAGE || 'en',
  WHATSAPP_VERIFY_TOKEN: process.env.WHATSAPP_VERIFY_TOKEN || '',
  WHATSAPP_APP_SECRET: process.env.WHATSAPP_APP_SECRET || '',
  // Official Meta Instagram Graph API (backend-only — never expose tokens to client)
  INSTAGRAM_API_VERSION: process.env.INSTAGRAM_API_VERSION || 'v21.0',
  INSTAGRAM_CACHE_TTL_MS: Number(process.env.INSTAGRAM_CACHE_TTL_MS) || 30 * 60 * 1000,
  INSTAGRAM_ACCOUNTS_JSON: process.env.INSTAGRAM_ACCOUNTS_JSON || '',
  IG_USER_ID_ROTIWALA: process.env.IG_USER_ID_ROTIWALA || '',
  IG_TOKEN_ROTIWALA: process.env.IG_TOKEN_ROTIWALA || '',
  IG_API_TYPE_ROTIWALA: process.env.IG_API_TYPE_ROTIWALA || '',
  IG_USER_ID_CHAPA_KAZI: process.env.IG_USER_ID_CHAPA_KAZI || '',
  IG_TOKEN_CHAPA_KAZI: process.env.IG_TOKEN_CHAPA_KAZI || '',
  IG_API_TYPE_CHAPA_KAZI: process.env.IG_API_TYPE_CHAPA_KAZI || '',
  IG_USER_ID_ZAM_ZAM_JEWELLERS: process.env.IG_USER_ID_ZAM_ZAM_JEWELLERS || '',
  IG_TOKEN_ZAM_ZAM_JEWELLERS: process.env.IG_TOKEN_ZAM_ZAM_JEWELLERS || '',
  IG_API_TYPE_ZAM_ZAM_JEWELLERS: process.env.IG_API_TYPE_ZAM_ZAM_JEWELLERS || '',
};

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { ENV } from './config/env.js';
import apiRoutes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Secure HTTP Headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// CORS configuration
const allowedOrigins = ENV.CORS_ORIGIN;
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or server-to-server)
      if (!origin) return callback(null, true);
      if (
        allowedOrigins.indexOf(origin) !== -1 ||
        allowedOrigins.includes('*') ||
        origin.endsWith('.vercel.app') ||
        origin.endsWith('digibuddy4u.com')
      ) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy blocked access from origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-visitor-id'],
  })
);

// Request body parsers (preserve exact raw bytes for Meta webhook HMAC signature verification)
app.use(
  express.json({
    limit: '2mb',
    verify: (req, _res, buf) => {
      if (req.originalUrl && req.originalUrl.startsWith('/api/whatsapp/webhook')) {
        req.rawBody = Buffer.from(buf);
      }
    },
  })
);
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Logging in development
if (ENV.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Mount all API routes under /api
app.use('/api', apiRoutes);

// Root route & Health check for LiteSpeed / host monitors
app.get(['/', '/health'], (req, res) => {
  res.status(200).json({
    name: 'DigiBuddy4U API',
    status: 'online',
    version: '1.0.0',
    health: '/api/health',
  });
});

// Centralized error handling
app.use(notFound);
app.use(errorHandler);

export default app;

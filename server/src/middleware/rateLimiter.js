import rateLimit from 'express-rate-limit';

// Strict rate limit for login attempts
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 login requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts from this IP, please try again after 15 minutes.',
  },
});

// Rate limit for public enquiry form submissions
export const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15, // Limit each IP to 15 enquiries per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many enquiry submissions from this IP, please try again shortly.',
  },
});

// Rate limit for automated WhatsApp PDF delivery requests
export const pdfSendLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 8, // Limit each IP to 8 personalized PDF WhatsApp sends per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    deliveryStatus: 'rate_limited',
    message: 'Too many PDF delivery requests from this IP. Please try again in a few minutes or download directly.',
  },
});

// General public API limiter
export const generalLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 120, // 120 requests per minute
  standardHeaders: true,
  legacyHeaders: false,
});

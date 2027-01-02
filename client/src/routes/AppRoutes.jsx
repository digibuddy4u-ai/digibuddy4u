import React, { Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import ErrorBoundary from '../components/common/ErrorBoundary';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { lazyWithRetry } from '../utils/lazyWithRetry';

// Keep landing HomePage eager for fastest initial LCP
import HomePage from '../pages/HomePage';

// Lazy-load secondary routes with automatic stale-chunk reload recovery
const AboutPage = lazyWithRetry(() => import('../pages/AboutPage'));
const ServicesPage = lazyWithRetry(() => import('../pages/ServicesPage'));
const ServiceDetailPage = lazyWithRetry(() => import('../pages/ServiceDetailPage'));
const PortfolioPage = lazyWithRetry(() => import('../pages/PortfolioPage'));
const RotiWalaCaseStudyPage = lazyWithRetry(() => import('../pages/RotiWalaCaseStudyPage'));
const PackagesPage = lazyWithRetry(() => import('../pages/PackagesPage'));
const PackageDetailPage = lazyWithRetry(() => import('../pages/PackageDetailPage'));
const ContactPage = lazyWithRetry(() => import('../pages/ContactPage'));
const PrivacyPolicyPage = lazyWithRetry(() => import('../pages/PrivacyPolicyPage'));
const NotFoundPage = lazyWithRetry(() => import('../pages/NotFoundPage'));

function RouteSuspenseFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-surface-light">
      <LoadingSpinner size="lg" />
    </div>
  );
}

export default function AppRoutes() {
  const location = useLocation();

  return (
    <ErrorBoundary resetKey={location.pathname}>
      <Suspense fallback={<RouteSuspenseFallback />}>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="about-us" element={<Navigate to="/about" replace />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />
            <Route path="packages" element={<PackagesPage />} />
            <Route path="packages/:slug" element={<PackageDetailPage />} />

            {/* Canonical Redirects to prevent duplicate content indexing */}
            <Route path="pricing" element={<Navigate to="/packages" replace />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="case-studies/rotiwala" element={<Navigate to="/portfolio" replace />} />
            <Route path="case-studies" element={<Navigate to="/portfolio" replace />} />
            <Route path="case-study/rotiwala" element={<Navigate to="/portfolio" replace />} />
            <Route path="case-study" element={<Navigate to="/portfolio" replace />} />

            <Route path="contact" element={<ContactPage />} />
            <Route path="contact-us" element={<Navigate to="/contact" replace />} />
            <Route path="customer/dashboard" element={<Navigate to="/" replace />} />
            <Route path="login" element={<Navigate to="/" replace />} />
            <Route path="register" element={<Navigate to="/" replace />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

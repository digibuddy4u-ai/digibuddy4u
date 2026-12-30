import React, { createContext, useContext, useState, useCallback } from 'react';
import { API_URL } from '../utils/api';

const CustomerAuthContext = createContext(null);

const STORAGE_KEY_VISITOR = 'digibuddy_visitor_id';

// Generate or retrieve persistent anonymous visitor ID for basic analytics
function getOrCreateVisitorId() {
  try {
    let vId = localStorage.getItem(STORAGE_KEY_VISITOR);
    if (!vId) {
      vId = 'vis_' + Math.random().toString(36).substring(2, 12) + '_' + Date.now();
      localStorage.setItem(STORAGE_KEY_VISITOR, vId);
    }
    return vId;
  } catch {
    return 'vis_anon_' + Date.now();
  }
}

/**
 * Login / Auth popup completely disabled per user request.
 * All enquiries go directly to WhatsApp without requiring an account or login.
 */
export function CustomerAuthProvider({ children }) {
  const [visitorId] = useState(getOrCreateVisitorId);

  // Telemetry Event Tracker (silent background analytics, never blocks UX)
  const trackEvent = useCallback(
    async (eventType, packageData = {}, metadata = {}) => {
      try {
        const payload = {
          eventType,
          packageId: packageData._id || packageData.id || null,
          packageSlug: packageData.slug || '',
          packageName: packageData.name || '',
          visitorId,
          referrer: document.referrer || '',
          landingPage: window.location.href,
          device: window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop',
          metadata,
        };

        await fetch(`${API_URL}/tracking/event`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {
        // Silently ignore tracking errors so UX is never disrupted
      }
    },
    [visitorId]
  );

  // No-op stubs kept strictly for backward compatibility
  const noopAsync = async () => false;
  const noop = () => {};

  return (
    <CustomerAuthContext.Provider
      value={{
        customer: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        visitorId,
        login: noopAsync,
        register: noopAsync,
        logout: noop,
        fetchProfile: noopAsync,
        toggleSavePackage: noopAsync,
        isPackageSaved: () => false,
        trackEvent,
        promptLogin: noop,
        authModalOpen: false,
        authModalTargetSlug: null,
        authModalReason: '',
        authModalAutoClose: null,
        closeAuthModal: noop,
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
}

export function useCustomerAuth() {
  const context = useContext(CustomerAuthContext);
  if (!context) {
    throw new Error('useCustomerAuth must be used within a CustomerAuthProvider');
  }
  return context;
}

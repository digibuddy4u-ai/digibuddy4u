import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { BRAND } from '../utils/brandConstants';
import { MAIN_PACKAGES } from '../utils/packagesCatalog';

const AddonCartContext = createContext(null);
const STORAGE_KEY = 'digibuddy_addon_cart';
const PKG_STORAGE_KEY = 'digibuddy_selected_package';

/**
 * Extracts exact numeric starting amount (if present) and billing bucket
 * strictly from approved catalog price strings. Never invents new pricing.
 */
export function parsePriceItem(priceDisplay = '') {
  const str = String(priceDisplay || '').trim();
  const lower = str.toLowerCase();
  const numMatch = str.replace(/,/g, '').match(/₹\s*(\d+)/);
  const amount = numMatch ? Number(numMatch[1]) : null;
  const isFrom = /from|starting/i.test(str);

  let bucket = 'custom';
  if (/one-time|one time|design \+ print/i.test(lower)) {
    bucket = 'oneTime';
  } else if (/\/\s*month|monthly/i.test(lower)) {
    bucket = 'monthly';
  } else if (/\/\s*campaign|campaign/i.test(lower)) {
    bucket = 'campaign';
  } else if (
    /\/\s*(shoot|day|reel|video|catalog|unit|page)/i.test(lower) ||
    amount === null
  ) {
    bucket = 'custom';
  } else {
    // Plain starting price without explicit recurring cycle (e.g. "From ₹5,000")
    bucket = 'custom';
  }

  return { amount, isFrom, bucket, raw: str || 'Custom Quote' };
}

export function resolvePackageByValue(val) {
  if (!val) return null;
  const lower = String(val).toLowerCase();
  return (
    MAIN_PACKAGES.find((p) => p.slug === val) ||
    MAIN_PACKAGES.find((p) => lower.includes(p.slug)) ||
    MAIN_PACKAGES.find((p) => lower.startsWith(p.name.split('(')[0].trim().toLowerCase())) ||
    null
  );
}

export function computePricingSummary(pkgValue, items = []) {
  const buckets = {
    oneTime: { label: 'One-Time Setup Fees', items: [], total: 0, hasFrom: false },
    monthly: { label: 'Monthly Retainers', items: [], total: 0, hasFrom: false },
    campaign: { label: 'Campaign Fees', items: [], total: 0, hasFrom: false },
    custom: { label: 'Per-Unit & Custom Quote Items', items: [], total: 0, hasFrom: true },
  };

  const pkgObj = resolvePackageByValue(pkgValue);
  if (pkgObj) {
    const pkgAmount = Number(pkgObj.monthlyPrice || 0);
    const pkgType = String(pkgObj.billingType || '').toLowerCase();
    const bucket = pkgType.includes('one')
      ? 'oneTime'
      : pkgType.includes('campaign')
      ? 'campaign'
      : 'monthly';

    buckets[bucket].items.push({
      title: `${pkgObj.name.split('(')[0].trim()} Package`,
      priceDisplay: pkgObj.priceDisplay,
      amount: pkgAmount,
      isPackage: true,
    });
    buckets[bucket].total += pkgAmount;
  }

  items.forEach((item) => {
    const parsed = parsePriceItem(item.priceDisplay);
    buckets[parsed.bucket].items.push({
      title: item.title,
      priceDisplay: parsed.raw,
      amount: parsed.amount,
      isFrom: parsed.isFrom,
      isPackage: false,
    });
    if (parsed.amount !== null && parsed.bucket !== 'custom') {
      buckets[parsed.bucket].total += parsed.amount;
      if (parsed.isFrom) buckets[parsed.bucket].hasFrom = true;
    }
  });

  return { pkgObj, buckets };
}

export function AddonCartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedPackage, setSelectedPackage] = useState(() => {
    try {
      return localStorage.getItem(PKG_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (selectedPackage) {
        localStorage.setItem(PKG_STORAGE_KEY, selectedPackage);
      } else {
        localStorage.removeItem(PKG_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedPackage]);

  const addToCart = (addon) => {
    setCartItems((prev) => {
      const exists = prev.some(
        (item) => (item._id && item._id === addon._id) || item.slug === addon.slug
      );
      if (exists) return prev;
      return [...prev, addon];
    });
  };

  const removeFromCart = (addonIdOrSlug) => {
    setCartItems((prev) =>
      prev.filter((item) => item._id !== addonIdOrSlug && item.slug !== addonIdOrSlug)
    );
  };

  const toggleCartItem = (addon) => {
    setCartItems((prev) => {
      const exists = prev.some(
        (item) => (item._id && item._id === addon._id) || item.slug === addon.slug
      );
      if (exists) {
        return prev.filter((item) =>
          item._id ? item._id !== addon._id : item.slug !== addon.slug
        );
      }
      return [...prev, addon];
    });
  };

  const isInCart = (addonIdOrSlug) =>
    cartItems.some(
      (item) => (item._id && item._id === addonIdOrSlug) || item.slug === addonIdOrSlug
    );

  const clearCart = () => setCartItems([]);
  const clearAllSelections = () => {
    setCartItems([]);
    setSelectedPackage('');
  };

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const pricingSummary = useMemo(
    () => computePricingSummary(selectedPackage, cartItems),
    [selectedPackage, cartItems]
  );

  // Structured WhatsApp message separating One-Time, Monthly, Campaign & Custom items
  const getWhatsAppUrl = (extra = {}) => {
    const { pkgObj, buckets } = pricingSummary;
    if (!pkgObj && cartItems.length === 0) {
      return BRAND.whatsappUrl;
    }

    const sections = [];
    if (extra.businessName) {
      sections.push(`*Business:* ${extra.businessName}`);
    }
    if (extra.goal) {
      sections.push(`*Primary Goal:* ${extra.goal}`);
    }

    ['oneTime', 'monthly', 'campaign', 'custom'].forEach((key) => {
      const b = buckets[key];
      if (!b || b.items.length === 0) return;
      const lines = b.items.map((it) => `• ${it.title} (${it.priceDisplay})`);
      const totalLine =
        key !== 'custom' && b.total > 0
          ? `\n  Est. ${key === 'monthly' ? 'Monthly' : key === 'campaign' ? 'Campaign' : 'One-Time'} Subtotal: ${b.hasFrom ? 'From ' : ''}₹${b.total.toLocaleString('en-IN')}`
          : '';
      sections.push(`*${b.label}:*\n${lines.join('\n')}${totalLine}`);
    });

    const message = `Hello DigiBuddy4U Team!\n\nI built a customized plan on your Packages page:\n\n${sections.join('\n\n')}\n\nPlease confirm the final quotation, deliverables, and timeline.`;
    const cleanPhone = BRAND.phone.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AddonCartContext.Provider
      value={{
        cartItems,
        totalCount: cartItems.length,
        hasAnySelection: cartItems.length > 0 || Boolean(pricingSummary.pkgObj),
        addToCart,
        removeFromCart,
        toggleCartItem,
        isInCart,
        clearCart,
        clearAllSelections,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        selectedPackage,
        setSelectedPackage,
        pricingSummary,
        getWhatsAppUrl,
      }}
    >
      {children}
    </AddonCartContext.Provider>
  );
}

export function useAddonCart() {
  const context = useContext(AddonCartContext);
  if (!context) {
    throw new Error('useAddonCart must be used within an AddonCartProvider');
  }
  return context;
}

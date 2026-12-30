import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Sparkles,
  ArrowRight,
  Download,
  Crown,
  Clock,
  Plus,
  X,
  MessageCircle,
  Eye,
  ShoppingBag,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import Button from '../components/common/Button';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import { useAddonCart } from '../context/AddonCartContext';
import { API_URL } from '../utils/api';
import { PACKAGES_CATALOG } from '../utils/packagesCatalog';
import AddonsSection from '../components/addons/AddonsSection';
import PackageEnquiryChoiceModal from '../components/packages/PackageEnquiryChoiceModal';
import {
  getOrganizationSchema,
  getBreadcrumbSchema,
  getPackageSchema,
} from '../utils/seoConfig';

export default function PackagesPage() {
  const [packages, setPackages] = useState(PACKAGES_CATALOG);
  const [enquiryModalPkg, setEnquiryModalPkg] = useState(null);
  const [detailModalPkg, setDetailModalPkg] = useState(null);
  const navigate = useNavigate();

  const { trackEvent } = useCustomerAuth();
  const { selectedPackage, setSelectedPackage, pricingSummary, openDrawer } = useAddonCart();

  useEffect(() => {
    let isMounted = true;
    async function fetchPackages() {
      try {
        const res = await fetch(`${API_URL}/packages`);
        const json = await res.json();
        if (isMounted && json.success && Array.isArray(json.data) && json.data.length >= 4) {
          const merged = json.data.map((remotePkg) => {
            const local = PACKAGES_CATALOG.find((p) => p.slug === remotePkg.slug);
            return local ? { ...remotePkg, ...local, _id: remotePkg._id || local._id } : remotePkg;
          });
          setPackages(merged);
        }
      } catch {
        // Keep local approved catalog
      }
    }
    fetchPackages();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleEnquire = (pkg) => {
    trackEvent?.('package_page_get_started_click', { slug: pkg.slug, name: pkg.name });
    setSelectedPackage(pkg.slug);
    setEnquiryModalPkg(pkg);
  };

  const handleSelectInBuilder = (pkg) => {
    setSelectedPackage(pkg.slug);
    openDrawer();
  };

  const handleDownloadPdf = async (pkg) => {
    trackEvent?.('package_page_pdf_download_click', { slug: pkg.slug, name: pkg.name });
    try {
      const res = await fetch(`${API_URL}/packages/${pkg.slug}/pdf`);
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `DigiBuddy4U_${pkg.name}_Package.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        return;
      }
    } catch {
      // Fallback straight to detail page
    }
    navigate(`/packages/${pkg.slug}`);
  };

  // Order cleanly: Digital Foundation (One-Time), Foundation (Monthly), Expansion (Popular), Ultimate (Campaign)
  const orderedSlugs = ['startup-setup', 'starter', 'growth', 'premium'];
  const orderedPackages = orderedSlugs
    .map((slug) => packages.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Digital Marketing Packages & Pricing in Ahmedabad | DigiBuddy4U"
        description="Transparent digital marketing packages in Ahmedabad: Foundation ₹10,000/mo, Digital Foundation ₹15,000 one-time, Expansion ₹20,000/mo, Ultimate ₹80,000/campaign, plus 17 on-demand add-ons."
        keywords="Social Media Marketing Packages Ahmedabad, Digital Marketing Pricing Gujarat, Website Setup Package India, DigiBuddy4U Packages"
        canonical="/packages"
        schema={[
          getOrganizationSchema(),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Packages', path: '/packages' },
          ]),
          ...packages.map((p) => getPackageSchema(p)),
        ]}
      />

      {/* ULTRA-CLEAN COMPACT EDITORIAL HEADER */}
      <section className="bg-white text-navy-950 py-7 sm:py-9 border-b border-slate-100">
        <div className="site-container max-w-[1380px] flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-2">
              <span className="w-2 h-2 rounded-full bg-accent-yellow" aria-hidden="true" />
              <span>Packages &amp; Pricing</span>
            </div>
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.9rem] text-navy-950 tracking-[-0.04em] leading-[1.05]">
              Pick a Plan. <span className="text-primary">Add What You Need</span>
              <span className="text-accent-yellow">.</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={openDrawer}
              className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-bold text-xs sm:text-sm transition-colors shadow-md"
            >
              <Sparkles className="w-4 h-4 text-accent-yellow" />
              <span>Customize Your Plan</span>
              <span className="w-7 h-7 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </span>
            </button>
            <a
              href="#addons"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-light hover:bg-primary-light border border-slate-200 text-navy-900 hover:text-primary text-xs font-bold transition-colors"
            >
              <span>Service Marketplace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* COMPACT, ALIGNED 4-PACKAGE CARDS (LOW TEXT DENSITY) */}
      <section className="py-8 sm:py-10 bg-white">
        <div className="site-container max-w-[1380px]">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 items-stretch">
            {orderedPackages.map((pkg) => {
              const isGrowth = pkg.slug === 'growth';
              const isPremium = pkg.slug === 'premium';
              const isOneTime = pkg.billingType === 'One-Time' || pkg.slug === 'startup-setup';
              const isSelected = pricingSummary.pkgObj?.slug === pkg.slug || selectedPackage === pkg.slug;
              const topHighlights = (pkg.keyHighlights || []).slice(0, 3);

              return (
                <motion.div
                  key={pkg.slug}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`relative rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all ${
                    isGrowth
                      ? 'bg-white border-2 border-primary shadow-[0_18px_40px_-16px_rgba(8,102,245,0.24)]'
                      : isPremium
                      ? 'bg-navy-950 text-white border-2 border-navy-950 shadow-[0_18px_40px_-16px_rgba(7,26,56,0.28)]'
                      : 'bg-white border border-slate-200/90 hover:border-primary/40 shadow-xs'
                  } ${isSelected ? 'ring-4 ring-accent-yellow/45' : ''}`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full ${
                          isGrowth
                            ? 'bg-accent-yellow text-navy-950'
                            : isPremium
                            ? 'bg-white/10 text-accent-yellow border border-white/15'
                            : isOneTime
                            ? 'bg-cyan-light text-navy-900'
                            : 'bg-surface-light text-slate-600'
                        }`}
                      >
                        {isGrowth
                          ? 'Most Popular'
                          : isPremium
                          ? 'Premium'
                          : isOneTime
                          ? 'One-Time Setup'
                          : 'Starter'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDownloadPdf(pkg)}
                        title={`Download ${pkg.name} PDF`}
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                          isPremium
                            ? 'bg-white/10 hover:bg-white/20 text-white'
                            : 'bg-surface-light hover:bg-primary-light text-primary'
                        }`}
                        aria-label={`Download ${pkg.name} PDF`}
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div>
                      <h2 className={`font-heading font-extrabold text-xl leading-tight ${isPremium ? 'text-white' : 'text-navy-950'}`}>
                        {pkg.name.split('(')[0].trim()}
                      </h2>
                      <div className="flex items-baseline gap-1.5 mt-2">
                        <span className={`font-heading font-black text-2xl sm:text-3xl tracking-tight ${isPremium ? 'text-white' : 'text-navy-950'}`}>
                          ₹{Number(pkg.monthlyPrice || 0).toLocaleString('en-IN')}
                        </span>
                        <span className={`text-xs font-bold ${isPremium ? 'text-slate-300' : 'text-slate-500'}`}>
                          / {isOneTime ? 'One-Time' : pkg.billingType === 'Campaign' ? 'Campaign' : 'Month'}
                        </span>
                      </div>
                      {pkg.billingType === 'Monthly' && (
                        <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-semibold text-amber-700">
                          <Clock className="w-2.5 h-2.5" />
                          {pkg.minimumCommitment || 'Minimum 3 Months'}
                        </span>
                      )}
                    </div>

                    {/* Top 3 Key Highlights Only — Full Inclusions in Animated Modal */}
                    <ul className="space-y-2 m-0 p-0 list-none pt-3 border-t border-slate-200/20">
                      {topHighlights.map((item, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-2 text-xs font-medium leading-snug ${
                            isPremium ? 'text-slate-200' : 'text-navy-900'
                          }`}
                        >
                          <Check
                            className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${
                              isPremium ? 'text-accent-yellow' : 'text-primary'
                            }`}
                            strokeWidth={3}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Compact Bottom Controls */}
                  <div className="space-y-2 pt-3 border-t border-slate-200/20">
                    <button
                      type="button"
                      onClick={() => handleEnquire(pkg)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-heading font-bold text-xs transition-all active:scale-95 ${
                        isGrowth
                          ? 'bg-accent-yellow hover:bg-yellow-400 text-navy-950 shadow-sm'
                          : isPremium
                          ? 'bg-accent-yellow hover:bg-yellow-400 text-navy-950'
                          : 'bg-primary hover:bg-primary-hover text-white'
                      }`}
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Enquire Now</span>
                    </button>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setDetailModalPkg(pkg)}
                        className={`inline-flex items-center justify-center gap-1 py-2 rounded-xl text-[11px] font-bold border transition-colors ${
                          isPremium
                            ? 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                            : 'bg-surface-light hover:bg-slate-100 border-slate-200 text-navy-900'
                        }`}
                      >
                        <Eye className="w-3 h-3" />
                        <span>Details</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectInBuilder(pkg)}
                        className={`inline-flex items-center justify-center gap-1 py-2 rounded-xl text-[11px] font-bold border transition-colors ${
                          isSelected
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : isPremium
                            ? 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                            : 'bg-white hover:bg-primary-light border-slate-200 text-primary'
                        }`}
                      >
                        {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        <span>{isSelected ? 'Added' : 'Customize'}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2-Column Sticky Editorial Service Marketplace (Max 3 Cards/Row, 3D Visuals) */}
      <AddonsSection isPackagesPage={true} />

      {/* Detailed Inclusions Modal */}
      <AnimatePresence>
        {detailModalPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailModalPkg(null)}
            className="fixed inset-0 z-[100] bg-navy-950/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${detailModalPkg.name} full inclusions`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                    {detailModalPkg.badge} &bull; {detailModalPkg.priceDisplay}
                  </span>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-navy-950 mt-0.5">
                    {detailModalPkg.name}
                  </h3>
                  <p className="text-xs text-content-muted mt-1 leading-relaxed">
                    {detailModalPkg.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailModalPkg(null)}
                  className="w-9 h-9 rounded-full bg-surface-light hover:bg-slate-200 flex items-center justify-center text-navy-900 flex-shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {Array.isArray(detailModalPkg.sections) && detailModalPkg.sections.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {detailModalPkg.sections.map((sec) => (
                    <div key={sec.title} className="p-4 rounded-2xl bg-surface-light border border-slate-200/80 space-y-2">
                      <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-primary">
                        {sec.title}
                      </h4>
                      <ul className="space-y-1.5 m-0 p-0 list-none">
                        {(sec.items || []).map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-navy-900">
                            <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 m-0 p-0 list-none">
                  {(detailModalPkg.keyHighlights || []).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-navy-900">
                      <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = detailModalPkg;
                      setDetailModalPkg(null);
                      handleEnquire(target);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire About This Plan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/packages/${detailModalPkg.slug}`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-light border border-slate-200 text-navy-900 font-bold text-xs hover:border-primary/40"
                  >
                    <span>Open Full Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(detailModalPkg)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preserved Choice Modal */}
      <PackageEnquiryChoiceModal
        isOpen={Boolean(enquiryModalPkg)}
        onClose={() => setEnquiryModalPkg(null)}
        pkg={enquiryModalPkg}
      />
    </div>
  );
}

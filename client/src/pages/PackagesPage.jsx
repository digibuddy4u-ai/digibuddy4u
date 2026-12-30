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
import CustomPackageBuilder from '../components/packages/CustomPackageBuilder';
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
    const isSame = pricingSummary.pkgObj?.slug === pkg.slug || selectedPackage === pkg.slug;
    setSelectedPackage(isSame ? '' : pkg.slug);
    if (!isSame) {
      document.getElementById('custom-builder')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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

      {/* COMPACT PURE-WHITE EDITORIAL HEADER */}
      <section className="bg-white text-navy-950 py-8 sm:py-10 lg:py-12 border-b border-slate-100">
        <div className="site-container max-w-[1380px] text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
            </span>
            <span>Transparent Pricing &amp; Marketplace</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-navy-950 tracking-[-0.035em] leading-[1.08] max-w-4xl mx-auto">
            Growth Packages &amp; <span className="text-primary">On-Demand Services</span>
            <span className="text-accent-yellow">.</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-content-muted max-w-2xl mx-auto leading-relaxed">
            Pick a fixed setup, monthly retainer, or omnichannel campaign—then customize with any of our 17 a la carte add-on services.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="#custom-builder"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-navy-900 hover:bg-primary text-white text-xs font-bold transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent-yellow" />
              <span>Open Custom Builder</span>
            </a>
            <a
              href="#addons"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-light hover:bg-primary-light border border-slate-200 text-navy-900 hover:text-primary text-xs font-bold transition-colors"
            >
              <span>Browse 17 Add-Ons</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-navy-900 text-xs font-bold transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-primary" />
              <span>Summary Drawer</span>
            </button>
          </div>
        </div>
      </section>

      {/* EQUAL-HEIGHT 4-PACKAGE CARDS (KEY DELIVERABLES ONLY — DETAILS IN MODAL) */}
      <section className="py-10 sm:py-12 lg:py-14 bg-white">
        <div className="site-container max-w-[1380px]">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {orderedPackages.map((pkg) => {
              const isGrowth = pkg.slug === 'growth';
              const isPremium = pkg.slug === 'premium';
              const isOneTime = pkg.billingType === 'One-Time' || pkg.slug === 'startup-setup';
              const isSelected = pricingSummary.pkgObj?.slug === pkg.slug || selectedPackage === pkg.slug;
              const topHighlights = (pkg.keyHighlights || []).slice(0, 5);

              return (
                <motion.div
                  key={pkg.slug}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`relative rounded-3xl p-6 flex flex-col justify-between gap-5 transition-all ${
                    isGrowth
                      ? 'bg-white border-2 border-primary shadow-[0_20px_44px_-16px_rgba(8,102,245,0.25)]'
                      : isPremium
                      ? 'bg-white border-2 border-navy-900 shadow-[0_18px_40px_-16px_rgba(7,26,56,0.2)]'
                      : 'bg-white border border-slate-200/90 shadow-card-soft hover:border-primary/40'
                  } ${isSelected ? 'ring-4 ring-accent-yellow/35' : ''}`}
                >
                  {/* Top Badge */}
                  {isGrowth && (
                    <div className="absolute -top-3 left-6">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-yellow text-navy-950 font-heading font-extrabold text-[10px] uppercase tracking-wider shadow-sm">
                        <Sparkles className="w-3 h-3 fill-current" />
                        Most Popular
                      </span>
                    </div>
                  )}
                  {isPremium && (
                    <div className="absolute -top-3 left-6">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-navy-950 text-white font-heading font-extrabold text-[10px] uppercase tracking-wider shadow-sm">
                        <Crown className="w-3 h-3 text-accent-yellow" />
                        Premium Campaign
                      </span>
                    </div>
                  )}
                  {isOneTime && (
                    <div className="absolute -top-3 left-6">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-accent text-navy-950 font-heading font-extrabold text-[10px] uppercase tracking-wider shadow-sm">
                        One-Time Setup
                      </span>
                    </div>
                  )}

                  <div className="space-y-4 pt-1">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                        {pkg.badge || pkg.billingType}
                      </span>
                      <h2 className="font-heading font-extrabold text-xl text-navy-950 leading-snug mt-1">
                        {pkg.name.split('(')[0].trim()}
                      </h2>
                      {pkg.name.includes('(') && (
                        <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                          Build Your Business from Scratch
                        </p>
                      )}
                    </div>

                    {/* Clear Price & Billing Cycle */}
                    <div className="pb-4 border-b border-slate-100">
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="font-heading font-black text-2xl sm:text-3xl text-navy-950 tracking-tight">
                          ₹{Number(pkg.monthlyPrice || 0).toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-bold text-slate-500">
                          / {pkg.billingType === 'One-Time' || isOneTime ? 'One-Time' : pkg.billingType === 'Campaign' ? 'Campaign' : 'Month'}
                        </span>
                      </div>
                      {pkg.billingType === 'Monthly' && (
                        <span className="inline-flex items-center gap-1 mt-1.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80">
                          <Clock className="w-2.5 h-2.5 text-amber-600" />
                          {pkg.minimumCommitment || 'Minimum 3 Months'}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {pkg.description}
                    </p>

                    {/* Only Key Deliverables Initially */}
                    <ul className="space-y-2 m-0 p-0 list-none">
                      {topHighlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-navy-900 font-medium leading-snug">
                          <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" strokeWidth={2.8} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clean Card Actions */}
                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    <Button
                      type="button"
                      onClick={() => handleEnquire(pkg)}
                      variant={isGrowth ? 'yellow' : 'primary'}
                      size="md"
                      className={`w-full justify-center font-heading font-bold text-xs rounded-full ${
                        isPremium ? 'bg-navy-950 hover:bg-navy-900 text-white' : ''
                      }`}
                      icon={MessageCircle}
                    >
                      Enquire Now
                    </Button>

                    <button
                      type="button"
                      onClick={() => handleSelectInBuilder(pkg)}
                      className={`w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-[11px] font-bold border transition-all ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                          : 'bg-surface-light border-slate-200 text-navy-900 hover:border-primary/40 hover:text-primary'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Selected in Builder</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Customize With Add-Ons</span>
                        </>
                      )}
                    </button>

                    <div className="grid grid-cols-2 gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => setDetailModalPkg(pkg)}
                        className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-navy-900 text-[11px] font-bold transition-colors"
                      >
                        <Eye className="w-3 h-3 text-primary" />
                        <span>All Details</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadPdf(pkg)}
                        className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-navy-900 text-[11px] font-bold transition-colors"
                      >
                        <Download className="w-3 h-3 text-primary" />
                        <span>PDF</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Custom Package Builder (Live Synced with Cart Drawer & Add-Ons) */}
      <CustomPackageBuilder />

      {/* Premium Bento Add-On Services Marketplace (All 17 On-Demand Services) */}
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

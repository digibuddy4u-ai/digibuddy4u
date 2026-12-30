import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Check,
  ArrowRight,
  Download,
  Clock,
  MessageCircle,
  Zap,
  Sparkles,
} from 'lucide-react';
import PackageEnquiryChoiceModal from '../components/packages/PackageEnquiryChoiceModal';
import { useCustomerAuth } from '../context/CustomerAuthContext';
import { API_URL } from '../utils/api';
import { PACKAGES_CATALOG } from '../utils/packagesCatalog';

function TiltPackageCard({
  pkg,
  idx,
  isGrowth,
  isPremium,
  onEnquire,
  onDownloadPdf,
  onOpenDetails,
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const topHighlights = (pkg.keyHighlights || []).slice(0, 3);
  const billingLabel = pkg.billingType === 'Campaign' ? 'Campaign' : 'Month';
  const displayName = (pkg.shortName || pkg.name || '').split('(')[0].trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className={`h-full relative ${isGrowth ? 'lg:-my-2 z-20' : 'z-10'}`}
    >
      {/* Subtle animated electric-blue glow behind Expansion card */}
      {isGrowth && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.45, 0.78, 0.45], scale: [0.98, 1.03, 0.98] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-br from-[#0866F5]/45 via-[#18D5E8]/30 to-[#0866F5]/45 blur-xl"
        />
      )}

      <motion.article
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative h-full rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-shadow duration-300 ${
          isGrowth
            ? 'bg-gradient-to-br from-[#0866F5] via-[#0A5CE6] to-[#063EA8] text-white border border-blue-400/50 shadow-[0_22px_50px_-16px_rgba(8,102,245,0.48)]'
            : isPremium
            ? 'bg-navy-950 text-white border border-navy-800 shadow-[0_18px_40px_-18px_rgba(7,26,56,0.34)] hover:shadow-[0_24px_48px_-16px_rgba(7,26,56,0.42)]'
            : 'bg-white text-navy-950 border border-slate-200/90 shadow-[0_10px_30px_-20px_rgba(7,26,56,0.16)] hover:border-primary/40 hover:shadow-[0_20px_44px_-18px_rgba(8,102,245,0.2)]'
        }`}
      >
        <div className="space-y-4">
          {/* Top badge row */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[10px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full ${
                isGrowth
                  ? 'bg-accent-yellow text-navy-950 shadow-xs'
                  : isPremium
                  ? 'bg-white/10 text-accent-yellow border border-white/15'
                  : 'bg-surface-light text-slate-600 border border-slate-200/70'
              }`}
            >
              {isGrowth ? 'Most Popular' : isPremium ? 'Premium' : 'Starter'}
            </span>

            <button
              type="button"
              onClick={(e) => onDownloadPdf(pkg, e)}
              title={`Download ${displayName} PDF`}
              aria-label={`Download ${displayName} PDF`}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                isGrowth || isPremium
                  ? 'bg-white/12 hover:bg-white/22 text-white'
                  : 'bg-surface-light hover:bg-primary-light text-primary'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Name & Price */}
          <div>
            <h3
              className={`font-heading font-extrabold text-xl sm:text-2xl leading-tight ${
                isGrowth || isPremium ? 'text-white' : 'text-navy-950'
              }`}
            >
              {displayName}
            </h3>

            <div className="flex items-baseline gap-1.5 mt-2">
              <span
                className={`font-heading font-black text-3xl sm:text-[2.15rem] tracking-tight leading-none ${
                  isGrowth || isPremium ? 'text-white' : 'text-navy-950'
                }`}
              >
                ₹{Number(pkg.monthlyPrice || 0).toLocaleString('en-IN')}
              </span>
              <span
                className={`text-xs font-bold ${
                  isGrowth ? 'text-blue-100' : isPremium ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                / {billingLabel}
              </span>
            </div>

            {pkg.billingType === 'Monthly' && (
              <span
                className={`inline-flex items-center gap-1 mt-1.5 text-[10px] font-semibold ${
                  isGrowth ? 'text-blue-100/90' : 'text-amber-700'
                }`}
              >
                <Clock className="w-2.5 h-2.5" />
                {pkg.minimumCommitment || 'Minimum 3 Months'}
              </span>
            )}
          </div>

          {/* Top 3 Core Deliverables */}
          <ul
            className={`space-y-2.5 m-0 p-0 list-none pt-3.5 border-t ${
              isGrowth ? 'border-white/20' : isPremium ? 'border-white/12' : 'border-slate-100'
            }`}
          >
            {topHighlights.map((item, i) => (
              <li
                key={i}
                className={`flex items-start gap-2 text-xs sm:text-[13px] font-medium leading-snug ${
                  isGrowth ? 'text-white/95' : isPremium ? 'text-slate-200' : 'text-navy-900'
                }`}
              >
                <Check
                  className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${
                    isGrowth || isPremium ? 'text-accent-yellow' : 'text-primary'
                  }`}
                  strokeWidth={3}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom CTA Controls */}
        <div
          className={`space-y-2 pt-3.5 border-t ${
            isGrowth ? 'border-white/20' : isPremium ? 'border-white/12' : 'border-slate-100'
          }`}
        >
          <button
            type="button"
            onClick={() => onEnquire(pkg)}
            className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-heading font-extrabold text-xs transition-all active:scale-95 ${
              isGrowth || isPremium
                ? 'bg-accent-yellow hover:bg-yellow-400 text-navy-950 shadow-sm'
                : 'bg-primary hover:bg-primary-hover text-white shadow-sm'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Enquire Now</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDetails(pkg)}
            className={`w-full inline-flex items-center justify-center gap-1 py-1.5 text-[11px] font-bold transition-colors ${
              isGrowth
                ? 'text-blue-100 hover:text-white'
                : isPremium
                ? 'text-slate-300 hover:text-accent-yellow'
                : 'text-slate-500 hover:text-primary'
            }`}
          >
            <span>View Full Inclusions</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function PricingPreviewSection() {
  const [packages, setPackages] = useState(PACKAGES_CATALOG);
  const [enquiryModalPkg, setEnquiryModalPkg] = useState(null);
  const navigate = useNavigate();
  const { trackEvent } = useCustomerAuth();

  // Synchronize with the same API + canonical PACKAGES_CATALOG used by PackagesPage
  useEffect(() => {
    let isMounted = true;
    async function loadPackages() {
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
        // Fallback already set to PACKAGES_CATALOG
      }
    }

    loadPackages();
    const handleFocus = () => loadPackages();
    window.addEventListener('focus', handleFocus);
    return () => {
      isMounted = false;
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const handleEnquire = (pkg) => {
    trackEvent?.('package_get_started_click', { slug: pkg.slug, name: pkg.name });
    setEnquiryModalPkg(pkg);
  };

  const handleOpenDetails = (pkg) => {
    trackEvent?.('package_card_click', { slug: pkg.slug, name: pkg.name });
    navigate(`/packages/${pkg.slug}`);
  };

  const handleDownloadPdf = async (pkg, e) => {
    e?.stopPropagation();
    trackEvent?.('package_pdf_download_click', { slug: pkg.slug, name: pkg.name });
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
      // Fallback to enquiry modal
    }
    handleEnquire(pkg);
  };

  const orderedRetainers = ['starter', 'growth', 'premium']
    .map((slug) => packages.find((p) => p.slug === slug))
    .filter(Boolean);

  const setupPkg =
    packages.find((p) => p.slug === 'startup-setup' || p.billingType === 'One-Time') || null;

  return (
    <section id="pricing" className="py-12 sm:py-16 bg-white relative overflow-x-clip">
      <div className="site-container max-w-[1240px]">
        {/* Compact Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-2">
              <span className="w-2 h-2 rounded-full bg-accent-yellow" aria-hidden="true" />
              <span>Packages &amp; Pricing</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-navy-950 tracking-[-0.035em] leading-[1.06]">
              Big Ideas. <span className="text-primary">Smart Plans</span>
              <span className="text-accent-yellow">.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-content-muted max-w-sm leading-relaxed">
            Transparent monthly retainers and campaign packages tailored for ambitious Indian brands.
          </p>
        </motion.div>

        {/* 3 Compact Package Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {orderedRetainers.map((pkg, idx) => (
            <TiltPackageCard
              key={pkg.slug}
              pkg={pkg}
              idx={idx}
              isGrowth={pkg.slug === 'growth'}
              isPremium={pkg.slug === 'premium'}
              onEnquire={handleEnquire}
              onDownloadPdf={handleDownloadPdf}
              onOpenDetails={handleOpenDetails}
            />
          ))}
        </div>

        {/* Compact Digital Foundation One-Time Setup Banner */}
        {setupPkg && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-6 sm:mt-7 rounded-[24px] bg-surface-light border border-slate-200/90 hover:border-primary/35 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors"
          >
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Zap className="w-5 h-5 text-accent-yellow fill-current" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-navy-950">
                    {setupPkg.shortName || setupPkg.name}
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-primary text-[11px] font-extrabold whitespace-nowrap">
                    ₹{Number(setupPkg.monthlyPrice || 0).toLocaleString('en-IN')} One-Time
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-content-muted mt-0.5 leading-relaxed">
                  Mobile-ready website, Google Business Profile, WhatsApp Business &amp; 1 model advertisement shoot — no monthly fee.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => handleEnquire(setupPkg)}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-bold text-xs transition-colors active:scale-95"
              >
                <MessageCircle className="w-3.5 h-3.5 text-accent-yellow" />
                <span>Get Started</span>
              </button>
              <Link
                to={`/packages/${setupPkg.slug}`}
                className="inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-full bg-white hover:bg-primary-light border border-slate-200 text-navy-900 hover:text-primary font-heading font-bold text-xs transition-colors"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}

        {/* Single Prominent Explore All Packages CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/packages"
            className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-navy-950 hover:bg-primary text-white font-heading font-extrabold text-sm shadow-[0_14px_30px_-14px_rgba(7,26,56,0.45)] transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-accent-yellow" />
            <span>Explore All Packages</span>
            <span className="w-8 h-8 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </span>
          </Link>
        </div>
      </div>

      {/* Preserved Choice Modal */}
      <PackageEnquiryChoiceModal
        isOpen={Boolean(enquiryModalPkg)}
        onClose={() => setEnquiryModalPkg(null)}
        pkg={enquiryModalPkg}
      />
    </section>
  );
}

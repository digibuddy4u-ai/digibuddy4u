import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Check,
  Minus,
  GitCompare,
  Sparkles,
  MessageCircle,
  Plus,
} from 'lucide-react';

const ORDERED_SLUGS = ['startup-setup', 'starter', 'growth', 'premium'];

function getComparisonGroups() {
  return [
    {
      group: 'Pricing & Commercial Terms',
      rows: [
        {
          id: 'price',
          label: 'Package Price',
          render: (p) => `₹${Number(p.monthlyPrice || 0).toLocaleString('en-IN')}`,
          key: (p) => String(p.monthlyPrice),
          highlight: true,
        },
        {
          id: 'billing',
          label: 'Billing Type',
          render: (p) => p.billingType || 'Monthly',
          key: (p) => p.billingType,
        },
        {
          id: 'commitment',
          label: 'Minimum Commitment',
          render: (p) => p.minimumCommitment || (p.billingType === 'One-Time' ? 'One-Time Setup' : '—'),
          key: (p) => p.minimumCommitment,
        },
        {
          id: 'expenses-included',
          label: 'Shoot, Model, Influencer & Ad Spend Included',
          values: {
            'startup-setup': { type: 'text', label: '1 Model Shoot Included' },
            starter: { type: 'no' },
            growth: { type: 'text', label: 'Ad Spend Separate' },
            premium: { type: 'yes', label: 'All Included*' },
          },
        },
      ],
    },
    {
      group: 'Reels & Video Production',
      rows: [
        {
          id: 'total-reels',
          label: 'Total Reels / Videos',
          values: {
            'startup-setup': { type: 'qty', label: '1 Ad Shoot' },
            starter: { type: 'qty', label: '6 / Month' },
            growth: { type: 'qty', label: '5 / Month' },
            premium: { type: 'qty', label: '10 / Campaign' },
          },
        },
        {
          id: 'ai-lifestyle-reels',
          label: 'AI / Raw / Lifestyle Reels',
          values: {
            'startup-setup': { type: 'no' },
            starter: { type: 'yes', label: 'Up to 6 / mo' },
            growth: { type: 'no' },
            premium: { type: 'no' },
          },
        },
        {
          id: 'model-reels',
          label: 'Model-Based Reels',
          values: {
            'startup-setup': { type: 'qty', label: '1 Ad (with Model)' },
            starter: { type: 'no' },
            growth: { type: 'qty', label: '3 / Month' },
            premium: { type: 'qty', label: '6 Reels' },
          },
        },
        {
          id: 'founder-reels',
          label: 'Founder-Face Reels',
          values: {
            'startup-setup': { type: 'no' },
            starter: { type: 'no' },
            growth: { type: 'qty', label: '2 / Month' },
            premium: { type: 'no' },
          },
        },
        {
          id: 'influencer-reels',
          label: 'Influencer Collaboration Reels',
          values: {
            'startup-setup': { type: 'no' },
            starter: { type: 'no' },
            growth: { type: 'no' },
            premium: { type: 'qty', label: '4 Reels' },
          },
        },
        {
          id: 'shoot-direction',
          label: 'Professional Video Shoot & Direction',
          values: {
            'startup-setup': { type: 'yes', label: 'Included' },
            starter: { type: 'no' },
            growth: { type: 'yes', label: 'Included' },
            premium: { type: 'yes', label: 'Full Production' },
          },
        },
        {
          id: 'script-storyboard',
          label: 'Script Writing & Storyboard Planning',
          values: {
            'startup-setup': { type: 'yes', label: 'Included' },
            starter: { type: 'yes', label: 'Reel Scripts' },
            growth: { type: 'yes', label: 'All Reels' },
            premium: { type: 'yes', label: 'All 10 Reels' },
          },
        },
        {
          id: 'video-editing',
          label: 'Professional Video Editing',
          values: {
            'startup-setup': { type: 'yes' },
            starter: { type: 'yes' },
            growth: { type: 'yes' },
            premium: { type: 'yes', label: 'Premium Edit' },
          },
        },
      ],
    },
    {
      group: 'Social Media Posts & Creatives',
      rows: [
        {
          id: 'total-posts',
          label: 'Social Media Posts / Creatives',
          values: {
            'startup-setup': { type: 'text', label: 'Profile Assets' },
            starter: { type: 'qty', label: '9 / Month' },
            growth: { type: 'qty', label: '15 / Month' },
            premium: { type: 'text', label: 'Full Strategy' },
          },
        },
        {
          id: 'regular-posts',
          label: 'Regular Social Posts',
          values: {
            'startup-setup': { type: 'no' },
            starter: { type: 'qty', label: '9 Posts' },
            growth: { type: 'qty', label: '10 Posts' },
            premium: { type: 'no' },
          },
        },
        {
          id: 'carousels',
          label: 'Carousel Posts',
          values: {
            'startup-setup': { type: 'no' },
            starter: { type: 'no' },
            growth: { type: 'qty', label: '3 Carousels' },
            premium: { type: 'no' },
          },
        },
        {
          id: 'memes',
          label: 'Meme / Trending Posts',
          values: {
            'startup-setup': { type: 'no' },
            starter: { type: 'no' },
            growth: { type: 'qty', label: '2 Memes' },
            premium: { type: 'no' },
          },
        },
        {
          id: 'content-writing',
          label: 'Content Writing & Captions',
          values: {
            'startup-setup': { type: 'yes', label: 'Bio & Brand Copy' },
            starter: { type: 'yes' },
            growth: { type: 'yes' },
            premium: { type: 'yes' },
          },
        },
        {
          id: 'hashtags',
          label: 'Hashtag Research',
          values: {
            'startup-setup': { type: 'no' },
            starter: { type: 'yes' },
            growth: { type: 'yes' },
            premium: { type: 'yes' },
          },
        },
        {
          id: 'calendar',
          label: 'Monthly Content Calendar & Scheduling',
          values: {
            'startup-setup': { type: 'text', label: 'Launch Guidance' },
            starter: { type: 'yes' },
            growth: { type: 'yes' },
            premium: { type: 'yes' },
          },
        },
      ],
    },
    {
      group: 'Digital Platform Setup',
      rows: [
        {
          id: 'website',
          label: 'Business Website Setup (Mobile-Ready)',
          values: {
            'startup-setup': { type: 'yes' },
            starter: { type: 'no' },
            growth: { type: 'no' },
            premium: { type: 'no' },
          },
        },
        {
          id: 'gbp',
          label: 'Google Business Profile (GBP) Setup',
          values: {
            'startup-setup': { type: 'yes' },
            starter: { type: 'no' },
            growth: { type: 'no' },
            premium: { type: 'no' },
          },
        },
        {
          id: 'whatsapp',
          label: 'WhatsApp Business Account Setup',
          values: {
            'startup-setup': { type: 'yes' },
            starter: { type: 'no' },
            growth: { type: 'no' },
            premium: { type: 'no' },
          },
        },
        {
          id: 'social-setup',
          label: 'IG, FB & LinkedIn Account Setup',
          values: {
            'startup-setup': { type: 'yes' },
            starter: { type: 'no' },
            growth: { type: 'no' },
            premium: { type: 'no' },
          },
        },
      ],
    },
    {
      group: 'Advertising, Strategy & Reporting',
      rows: [
        {
          id: 'meta-ads',
          label: 'Meta Ads Campaigns',
          values: {
            'startup-setup': { type: 'no' },
            starter: { type: 'no' },
            growth: { type: 'qty', label: '2 Campaigns' },
            premium: { type: 'qty', label: '6 Campaigns' },
          },
        },
        {
          id: 'audit',
          label: 'Account Audit & Optimization',
          values: {
            'startup-setup': { type: 'yes', label: 'Profile Setup' },
            starter: { type: 'yes' },
            growth: { type: 'yes' },
            premium: { type: 'yes', label: 'Full Positioning' },
          },
        },
        {
          id: 'brand-consult',
          label: 'Brand Positioning & Growth Consultation',
          values: {
            'startup-setup': { type: 'yes', label: 'Launch Guidance' },
            starter: { type: 'text', label: 'Basic Tips' },
            growth: { type: 'yes', label: 'Strategic Guidance' },
            premium: { type: 'yes', label: 'Full Support' },
          },
        },
        {
          id: 'pre-approval',
          label: '100% Pre-Approval Before Publishing',
          values: {
            'startup-setup': { type: 'yes' },
            starter: { type: 'yes' },
            growth: { type: 'yes' },
            premium: { type: 'yes' },
          },
        },
        {
          id: 'reporting',
          label: 'Performance Reporting',
          values: {
            'startup-setup': { type: 'text', label: 'Handover Report' },
            starter: { type: 'text', label: 'Monthly Summary' },
            growth: { type: 'text', label: 'Monthly + Ads ROI' },
            premium: { type: 'text', label: 'Executive Report' },
          },
        },
      ],
    },
  ];
}

function getCellDescriptor(row, pkg) {
  if (row.values) {
    return row.values[pkg.slug] || { type: 'no' };
  }
  return { type: 'plain', label: row.render(pkg) };
}

function getCellSignature(row, pkg) {
  if (row.key) return row.key(pkg);
  const cell = getCellDescriptor(row, pkg);
  return `${cell.type}:${cell.label || ''}`;
}

export default function PackageComparisonModal({
  isOpen,
  onClose,
  packages,
  onEnquire,
  onCustomize,
}) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const orderedPackages = useMemo(
    () =>
      ORDERED_SLUGS.map((slug) => packages.find((p) => p.slug === slug)).filter(Boolean),
    [packages]
  );

  const groups = useMemo(() => getComparisonGroups(), []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] bg-navy-950/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Compare all DigiBuddy4U packages"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1280px] max-h-[90vh] flex flex-col rounded-[28px] bg-white border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Top Modal Title Bar */}
            <div className="px-5 sm:px-7 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white flex-shrink-0">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                  <GitCompare className="w-3.5 h-3.5" />
                  <span>Side-by-Side Comparison</span>
                </div>
                <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-navy-950 leading-tight mt-0.5">
                  Compare All 4 Packages
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setOnlyDifferences((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors ${
                    onlyDifferences
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-surface-light text-navy-900 border-slate-200 hover:border-primary/40'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{onlyDifferences ? 'Showing Differences' : 'Highlight Differences'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close comparison modal"
                  className="w-9 h-9 rounded-full bg-surface-light hover:bg-slate-200 text-navy-950 flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Comparison Table with Sticky Header */}
            <div className="flex-1 overflow-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead className="sticky top-0 z-20 bg-white shadow-[0_2px_10px_rgba(7,26,56,0.06)]">
                  <tr className="border-b border-slate-200">
                    <th className="w-[24%] p-4 sm:p-5 text-xs font-heading font-extrabold uppercase tracking-wider text-slate-500 align-bottom bg-white sticky left-0 z-30 border-r border-slate-100">
                      Deliverable / Feature
                    </th>
                    {orderedPackages.map((pkg) => {
                      const isGrowth = pkg.slug === 'growth';
                      const isPremium = pkg.slug === 'premium';
                      const shortTitle = (pkg.shortName || pkg.name).split('(')[0].trim();
                      return (
                        <th
                          key={pkg.slug}
                          className={`w-[19%] p-3.5 sm:p-4 align-top text-center ${
                            isGrowth
                              ? 'bg-blue-50/95 border-x-2 border-primary/30'
                              : isPremium
                              ? 'bg-navy-950 text-white'
                              : 'bg-white'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            <span
                              className={`text-[9px] font-extrabold uppercase tracking-[0.14em] px-2 py-0.5 rounded-full ${
                                isGrowth
                                  ? 'bg-accent-yellow text-navy-950'
                                  : isPremium
                                  ? 'bg-white/10 text-accent-yellow border border-white/15'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {isGrowth
                                ? 'Most Popular'
                                : isPremium
                                ? 'Premium'
                                : pkg.billingType === 'One-Time'
                                ? 'One-Time'
                                : 'Starter'}
                            </span>
                            <div
                              className={`font-heading font-extrabold text-sm sm:text-base leading-tight ${
                                isPremium ? 'text-white' : 'text-navy-950'
                              }`}
                            >
                              {shortTitle}
                            </div>
                            <div
                              className={`font-heading font-black text-base sm:text-lg leading-none ${
                                isGrowth
                                  ? 'text-primary'
                                  : isPremium
                                  ? 'text-accent-yellow'
                                  : 'text-navy-900'
                              }`}
                            >
                              ₹{Number(pkg.monthlyPrice || 0).toLocaleString('en-IN')}
                            </div>
                            <div
                              className={`text-[10px] font-semibold ${
                                isPremium ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              / {pkg.billingType === 'One-Time' ? 'One-Time' : pkg.billingType === 'Campaign' ? 'Campaign' : 'Month'}
                            </div>
                            <div className="flex items-center gap-1 mt-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  onClose?.();
                                  onEnquire?.(pkg);
                                }}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold transition-colors ${
                                  isGrowth
                                    ? 'bg-primary hover:bg-primary-hover text-white'
                                    : isPremium
                                    ? 'bg-accent-yellow hover:bg-yellow-400 text-navy-950'
                                    : 'bg-navy-900 hover:bg-primary text-white'
                                }`}
                              >
                                <MessageCircle className="w-2.5 h-2.5" />
                                <span>Enquire</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onClose?.();
                                  onCustomize?.(pkg);
                                }}
                                aria-label={`Customize ${shortTitle}`}
                                title={`Customize ${shortTitle}`}
                                className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                                  isPremium
                                    ? 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                                    : 'bg-white hover:bg-primary-light border-slate-200 text-primary'
                                }`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                <tbody>
                  {groups.map((grp) => {
                    const visibleRows = grp.rows.filter((row) => {
                      if (!onlyDifferences) return true;
                      const sigs = new Set(orderedPackages.map((p) => getCellSignature(row, p)));
                      return sigs.size > 1;
                    });
                    if (!visibleRows.length) return null;

                    return (
                      <React.Fragment key={grp.group}>
                        <tr className="bg-slate-50/90 border-y border-slate-200/80">
                          <td
                            colSpan={orderedPackages.length + 1}
                            className="px-4 sm:px-5 py-2.5 font-heading font-extrabold text-[11px] uppercase tracking-[0.14em] text-navy-900 sticky left-0 bg-slate-50/90"
                          >
                            {grp.group}
                          </td>
                        </tr>

                        {visibleRows.map((row) => {
                          const sigs = new Set(orderedPackages.map((p) => getCellSignature(row, p)));
                          const hasDiff = sigs.size > 1;

                          return (
                            <tr
                              key={row.id}
                              className={`border-b border-slate-100 transition-colors ${
                                hasDiff && onlyDifferences
                                  ? 'bg-blue-50/20'
                                  : 'hover:bg-slate-50/60'
                              }`}
                            >
                              <td className="px-4 sm:px-5 py-3 text-xs font-semibold text-navy-900 sticky left-0 bg-white border-r border-slate-100">
                                <div className="flex items-center gap-2">
                                  <span>{row.label}</span>
                                  {hasDiff && (
                                    <span
                                      className="w-1.5 h-1.5 rounded-full bg-primary/70 flex-shrink-0"
                                      title="Differs across packages"
                                    />
                                  )}
                                </div>
                              </td>

                              {orderedPackages.map((pkg) => {
                                const cell = getCellDescriptor(row, pkg);
                                const isGrowth = pkg.slug === 'growth';
                                const isPremium = pkg.slug === 'premium';

                                return (
                                  <td
                                    key={pkg.slug}
                                    className={`px-3 py-3 text-center align-middle text-xs ${
                                      isGrowth
                                        ? 'bg-blue-50/35 border-x-2 border-primary/15'
                                        : isPremium
                                        ? 'bg-slate-50/40'
                                        : ''
                                    }`}
                                  >
                                    {cell.type === 'yes' && (
                                      <div className="inline-flex flex-col items-center gap-0.5">
                                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                                          <Check className="w-3 h-3" strokeWidth={3} />
                                        </span>
                                        {cell.label && (
                                          <span className="text-[10px] font-bold text-emerald-800">
                                            {cell.label}
                                          </span>
                                        )}
                                      </div>
                                    )}

                                    {cell.type === 'no' && (
                                      <span
                                        className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-400"
                                        title="Not included"
                                      >
                                        <Minus className="w-3 h-3" />
                                      </span>
                                    )}

                                    {cell.type === 'qty' && (
                                      <span
                                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap ${
                                          isGrowth
                                            ? 'bg-primary text-white shadow-xs'
                                            : isPremium
                                            ? 'bg-navy-950 text-accent-yellow'
                                            : 'bg-primary/10 text-primary'
                                        }`}
                                      >
                                        {cell.label}
                                      </span>
                                    )}

                                    {(cell.type === 'text' || cell.type === 'plain') && (
                                      <span
                                        className={`text-[11px] ${
                                          row.highlight
                                            ? 'font-heading font-black text-navy-950 text-sm'
                                            : 'font-semibold text-navy-900'
                                        }`}
                                      >
                                        {cell.label}
                                      </span>
                                    )}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Footer Disclaimer Note */}
            <div className="px-5 sm:px-7 py-3 bg-surface-light border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 flex-shrink-0">
              <span>
                * Ultimate (₹80,000/campaign) includes Influencer fees, Model charges, Meta Ads spend, travel, studio rental, props &amp; costumes.
              </span>
              <span className="font-semibold text-navy-900">
                Blue dot indicates a difference across plans.
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

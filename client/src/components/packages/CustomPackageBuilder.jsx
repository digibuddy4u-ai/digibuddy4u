import React, { useState } from 'react';
import { Check, MessageCircle, Sparkles, ArrowRight, RotateCcw, ShoppingBag, Trash2 } from 'lucide-react';
import { useAddonCart } from '../../context/AddonCartContext';
import { MAIN_PACKAGES } from '../../utils/packagesCatalog';

const GOALS = [
  'Brand Awareness & Reels',
  'Local Leads & Google Maps',
  'Website / E-commerce Launch',
  'Full-Scale Growth & Automation',
];

export default function CustomPackageBuilder() {
  const [goal, setGoal] = useState(GOALS[0]);
  const [businessName, setBusinessName] = useState('');

  const {
    cartItems,
    totalCount,
    selectedPackage,
    setSelectedPackage,
    removeFromCart,
    clearAllSelections,
    openDrawer,
    pricingSummary,
    getWhatsAppUrl,
  } = useAddonCart();

  const { pkgObj, buckets } = pricingSummary;
  const activeBuckets = ['oneTime', 'monthly', 'campaign', 'custom']
    .map((key) => ({ key, ...buckets[key] }))
    .filter((b) => b.items.length > 0);

  const handleReset = () => {
    setGoal(GOALS[0]);
    setBusinessName('');
    clearAllSelections();
  };

  const whatsappUrl = getWhatsAppUrl({
    goal,
    businessName: businessName.trim() || undefined,
  });

  return (
    <section
      id="custom-builder"
      className="py-10 sm:py-12 lg:py-14 bg-white border-t border-slate-100 scroll-mt-24"
    >
      <div className="site-container max-w-[1380px]">
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_18px_48px_-20px_rgba(7,26,56,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Interactive Controls */}
          <div className="lg:col-span-7 xl:col-span-8 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  <Sparkles className="w-3.5 h-3.5 text-accent-yellow fill-accent-yellow" />
                  <span>Interactive Package Builder</span>
                </span>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-navy-900 mt-1 tracking-tight">
                  Customize Your Plan Live
                </h2>
                <p className="text-xs sm:text-sm text-content-muted mt-1">
                  Pick a base package and combine any of the 17 add-on services below. Totals stay separated by billing type.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-primary transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* 1. Primary Goal */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                1. Primary Goal
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {GOALS.map((g) => {
                  const active = goal === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGoal(g)}
                      className={`text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                        active
                          ? 'bg-primary text-white border-primary shadow-sm'
                          : 'bg-surface-light/70 text-navy-900 border-slate-200 hover:border-primary/40'
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Choose Base Package */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                2. Choose Base Package (Synced With Cards Above)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {MAIN_PACKAGES.map((pkg) => {
                  const active = pkgObj?.slug === pkg.slug || selectedPackage === pkg.slug;
                  return (
                    <button
                      key={pkg.slug}
                      type="button"
                      onClick={() => setSelectedPackage(active ? '' : pkg.slug)}
                      className={`text-left p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-2 ${
                        active
                          ? 'bg-primary-light/75 border-primary shadow-xs'
                          : 'bg-white border-slate-200 hover:border-primary/40'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-heading font-bold text-xs sm:text-sm text-navy-900 truncate">
                          {pkg.name.split('(')[0].trim()}
                        </div>
                        <div className="text-[11px] font-mono font-semibold text-primary mt-0.5">
                          {pkg.priceDisplay}
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          active ? 'bg-primary text-white' : 'bg-slate-100 text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setSelectedPackage('')}
                  className={`text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                    !pkgObj
                      ? 'bg-primary-light/75 border-primary shadow-xs'
                      : 'bg-white border-slate-200 hover:border-primary/40'
                  }`}
                >
                  <div>
                    <div className="font-heading font-bold text-xs sm:text-sm text-navy-900">
                      Add-Ons Only
                    </div>
                    <div className="text-[11px] text-content-muted mt-0.5">No base plan</div>
                  </div>
                </button>
              </div>
            </div>

            {/* 3. Selected Add-Ons Quick Manager */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                  3. Selected Add-On Services ({totalCount})
                </div>
                <a
                  href="#addons"
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Browse All 17 Add-Ons ↓
                </a>
              </div>

              {cartItems.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {cartItems.map((item) => (
                    <span
                      key={item.slug || item._id}
                      className="inline-flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-full bg-surface-light border border-slate-200 text-xs font-semibold text-navy-900"
                    >
                      <span>{item.title}</span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item._id || item.slug)}
                        className="w-5 h-5 rounded-full bg-white hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition-colors"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-surface-light/70 border border-dashed border-slate-300 text-xs text-slate-500">
                  Click <strong>+ Add</strong> on any service in the marketplace below to include it here automatically.
                </div>
              )}
            </div>
          </div>

          {/* Right Live Separated Summary */}
          <div className="lg:col-span-5 xl:col-span-4 bg-navy-950 text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-yellow">
                  Live Pricing Estimate
                </span>
                <button
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-accent hover:underline"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Open Drawer</span>
                </button>
              </div>

              {activeBuckets.length > 0 ? (
                <div className="space-y-2.5">
                  {activeBuckets.map((b) => (
                    <div
                      key={b.key}
                      className="p-3.5 rounded-2xl bg-white/[0.07] border border-white/10 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold">
                        <span className="text-slate-200">{b.label}</span>
                        {b.key !== 'custom' ? (
                          <span className="text-accent-yellow font-mono">
                            {b.hasFrom ? 'From ' : ''}₹{b.total.toLocaleString('en-IN')}
                          </span>
                        ) : (
                          <span className="text-cyan-accent text-[11px]">Per-unit / Custom</span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {b.items.length} {b.items.length === 1 ? 'item' : 'items'} included
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 text-xs text-slate-300 leading-relaxed">
                  Select a package or any add-on service to view separated One-Time, Monthly, Campaign, and Custom totals.
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Business Name (Optional)
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your Brand Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-accent-yellow"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-accent-yellow hover:bg-accent-yellowHover text-navy-950 font-heading font-extrabold text-sm transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Plan on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-[10px] text-slate-400 text-center">
                Only approved catalog rates used &bull; Final quote confirmed after call
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

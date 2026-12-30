import React from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Trash2,
  MessageCircle,
  ArrowRight,
  ShoppingBag,
  Package,
} from 'lucide-react';
import { useAddonCart } from '../../context/AddonCartContext';
import { MAIN_PACKAGES } from '../../utils/packagesCatalog';

export default function AddonCartDrawer() {
  const {
    cartItems,
    totalCount,
    hasAnySelection,
    isDrawerOpen,
    closeDrawer,
    removeFromCart,
    clearAllSelections,
    selectedPackage,
    setSelectedPackage,
    pricingSummary,
    getWhatsAppUrl,
  } = useAddonCart();

  if (!isDrawerOpen) return null;

  const { pkgObj, buckets } = pricingSummary;
  const activeBuckets = ['oneTime', 'monthly', 'campaign', 'custom']
    .map((key) => ({ key, ...buckets[key] }))
    .filter((b) => b.items.length > 0);

  return (
    <div className="fixed inset-0 z-[9999] flex justify-end animate-in fade-in duration-200">
      <div
        className="fixed inset-0 bg-navy-950/55 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between z-10 border-l border-slate-200">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-surface-light">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-navy-950 text-base leading-tight">
                Your Custom Plan Summary
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {pkgObj ? `${pkgObj.shortName || pkgObj.name} + ` : ''}
                {totalCount} {totalCount === 1 ? 'add-on' : 'add-ons'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-navy-950 flex items-center justify-center transition-colors"
            aria-label="Close summary drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Editable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Base Package Selector */}
          <div className="p-3.5 rounded-2xl bg-primary-light/60 border border-primary/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-primary">
              <Package className="w-4 h-4" />
              <span>Base Package</span>
            </div>
            <select
              value={pkgObj?.slug || ''}
              onChange={(e) => setSelectedPackage(e.target.value)}
              className="w-full text-xs font-semibold bg-white border border-primary/20 rounded-xl px-3 py-2.5 text-navy-950 focus:outline-none focus:ring-2 focus:ring-primary/25"
            >
              <option value="">No Base Package (Add-Ons Only)</option>
              {MAIN_PACKAGES.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name.split('(')[0].trim()} — {p.priceDisplay}
                </option>
              ))}
            </select>
          </div>

          {!hasAnySelection ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="font-heading font-bold text-navy-900 text-base">
                Nothing selected yet
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Pick a base package or click <strong>+ Add</strong> on any of our 17 on-demand services to build your custom quote.
              </p>
            </div>
          ) : (
            <>
              {/* Editable Selected Add-Ons List */}
              {cartItems.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <span>Selected Add-Ons ({totalCount})</span>
                    <button
                      type="button"
                      onClick={clearAllSelections}
                      className="text-slate-400 hover:text-red-500 transition-colors"
                    >
                      Clear all
                    </button>
                  </div>

                  {cartItems.map((item, idx) => (
                    <div
                      key={item.slug || item._id || idx}
                      className="p-3 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-heading font-bold text-navy-950 text-xs sm:text-[13px] truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] font-mono font-semibold text-primary mt-0.5">
                          {item.priceDisplay}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item._id || item.slug)}
                        className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center flex-shrink-0 transition-colors"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Separated 4-Bucket Estimated Pricing Breakdown */}
              <div className="pt-2 space-y-2.5 border-t border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-navy-900 block">
                  Estimated Pricing Breakdown
                </span>
                {activeBuckets.map((b) => (
                  <div
                    key={b.key}
                    className="p-3.5 rounded-2xl bg-surface-light border border-slate-200/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-navy-900">
                      <span>{b.label}</span>
                      {b.key !== 'custom' ? (
                        <span className="text-primary font-mono">
                          {b.hasFrom ? 'From ' : ''}₹{b.total.toLocaleString('en-IN')}
                        </span>
                      ) : (
                        <span className="text-amber-700 text-[11px]">Per-unit / Custom</span>
                      )}
                    </div>
                    <div className="space-y-0.5 text-[11px] text-slate-500">
                      {b.items.map((it, i) => (
                        <div key={`${b.key}-${i}`} className="flex justify-between gap-2">
                          <span className="truncate">{it.title}</span>
                          <span className="font-mono whitespace-nowrap">{it.priceDisplay}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {hasAnySelection && (
          <div className="p-5 border-t border-slate-200 bg-surface-light space-y-2.5">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-heading font-extrabold text-sm shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Send Plan on WhatsApp</span>
            </a>

            <Link
              to={`/contact?plan=${encodeURIComponent(
                [pkgObj?.name, ...cartItems.map((i) => i.title)].filter(Boolean).join(', ')
              )}`}
              onClick={closeDrawer}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-bold text-xs transition-all"
            >
              <span>Submit Formal Inquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <p className="text-[10px] text-center text-slate-400">
              Estimated starting figures &bull; Final quote confirmed after scope review
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

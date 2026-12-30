import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { BRAND } from '../../utils/brandConstants';
import { MAIN_PACKAGES } from '../../utils/packagesCatalog';

const GOALS = [
  'Brand Awareness & Reels',
  'Local Leads & Google Maps',
  'Website / E-commerce Launch',
  'Full-Scale Growth & Automation',
];

const CAPABILITIES = [
  'Social Media Management',
  'Reels & Video Production',
  'AI Reel Editing',
  'Meta / Google Ads',
  'SEO & Google Business Profile',
  'Branding & Graphic Design',
  'Website Development',
  'Web / Mobile App',
  'Custom Software / CRM',
  'WhatsApp & AI Automation',
];

export default function CustomPackageBuilder() {
  const [goal, setGoal] = useState(GOALS[0]);
  const [selectedCaps, setSelectedCaps] = useState([
    'Social Media Management',
    'Reels & Video Production',
  ]);
  const [basePkgSlug, setBasePkgSlug] = useState('growth');
  const [businessName, setBusinessName] = useState('');

  const toggleCap = (cap) => {
    setSelectedCaps((prev) =>
      prev.includes(cap) ? prev.filter((c) => c !== cap) : [...prev, cap]
    );
  };

  const selectedPackage =
    basePkgSlug === 'custom'
      ? { name: 'Custom Quote', priceLabel: 'Tailored to scope' }
      : MAIN_PACKAGES.find((p) => p.slug === basePkgSlug) || {
          name: 'Custom Quote',
          priceLabel: 'Tailored to scope',
        };

  const whatsappText = encodeURIComponent(
    `Hi DigiBuddy4U! I built a custom package brief:\n\n` +
      `Business: ${businessName.trim() || 'Not specified'}\n` +
      `Primary Goal: ${goal}\n` +
      `Starting Base: ${selectedPackage.name} (${selectedPackage.priceLabel || selectedPackage.priceDisplay || 'Custom'})\n` +
      `Capabilities Needed:\n${selectedCaps.length ? selectedCaps.map((c) => `• ${c}`).join('\n') : '• Need advice on best mix'}\n\n` +
      `Please share a tailored proposal and timeline.`
  );
  const whatsappUrl = `https://wa.me/${BRAND.phoneRaw || '916352478028'}?text=${whatsappText}`;

  const resetBuilder = () => {
    setGoal(GOALS[0]);
    setSelectedCaps(['Social Media Management', 'Reels & Video Production']);
    setBasePkgSlug('growth');
    setBusinessName('');
  };

  return (
    <section id="custom-builder" className="py-10 sm:py-12 lg:py-14 bg-white border-t border-slate-100 scroll-mt-24">
      <div className="site-container">
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_18px_48px_-20px_rgba(7,26,56,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Builder Controls */}
          <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  <Sparkles className="w-3.5 h-3.5 text-accent-yellow fill-accent-yellow" />
                  <span>Custom Package Builder</span>
                </span>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-navy-900 mt-1 tracking-tight">
                  Build Your Ideal Growth Plan
                </h2>
              </div>
              <button
                type="button"
                onClick={resetBuilder}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-primary transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* 1. Primary Goal */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                1. What is your main goal?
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

            {/* 2. Capabilities Needed */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                2. Select capabilities you need
              </div>
              <div className="flex flex-wrap gap-2">
                {CAPABILITIES.map((cap) => {
                  const active = selectedCaps.includes(cap);
                  return (
                    <motion.button
                      key={cap}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => toggleCap(cap)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold transition-all ${
                        active
                          ? 'bg-navy-900 text-white border-navy-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-primary/40 hover:text-primary'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 text-accent-yellow" strokeWidth={2.8} />}
                      <span>{cap}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* 3. Starting Base Plan */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                3. Starting package reference
              </div>
              <div className="flex flex-wrap gap-2">
                {MAIN_PACKAGES.map((pkg) => {
                  const active = basePkgSlug === pkg.slug;
                  return (
                    <button
                      key={pkg.slug}
                      type="button"
                      onClick={() => setBasePkgSlug(pkg.slug)}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                        active
                          ? 'bg-primary-light text-primary border-primary'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-primary/40'
                      }`}
                    >
                      {pkg.name.split('(')[0].trim()} &middot; {pkg.priceLabel || pkg.priceDisplay}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setBasePkgSlug('custom')}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                    basePkgSlug === 'custom'
                      ? 'bg-primary-light text-primary border-primary'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-primary/40'
                  }`}
                >
                  Custom Quote
                </button>
              </div>
            </div>
          </div>

          {/* Right Live Summary Panel */}
          <div className="lg:col-span-4 bg-navy-950 text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-yellow block">
                Your Custom Brief
              </span>

              <div>
                <div className="text-xs text-slate-400">Starting Reference</div>
                <div className="font-heading font-extrabold text-xl text-white mt-0.5">
                  {selectedPackage.name.split('(')[0].trim()}
                </div>
                <div className="text-sm font-semibold text-cyan-accent mt-0.5">
                  {selectedPackage.priceLabel || selectedPackage.priceDisplay || 'Tailored to scope'}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="text-xs text-slate-400 mb-1.5">Primary Goal</div>
                <div className="text-sm font-semibold text-white">{goal}</div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="text-xs text-slate-400 mb-2">
                  Selected Capabilities ({selectedCaps.length})
                </div>
                {selectedCaps.length > 0 ? (
                  <ul className="space-y-1 text-xs text-slate-200 m-0 p-0 list-none max-h-36 overflow-y-auto pr-1">
                    {selectedCaps.map((cap) => (
                      <li key={cap} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow flex-shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-400">
                    Tell us your goals on WhatsApp and we&apos;ll suggest the best mix.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Business Name (Optional)
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your Brand Name"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-accent-yellow"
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
                <span>Send Brief on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-slate-400 text-center">
                Final quote is confirmed transparently after reviewing your exact scope.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Check,
  XCircle,
  Download,
  MessageCircle,
  ArrowRight,
  Plus,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

/**
 * Curated visual deliverable cards for each of the 4 official packages.
 * Reuses consistent 16:10 high-resolution WebP visuals from `/images/addons/` and `/images/packages/`
 * with plain-English explanations matching exact commercial deliverables in PACKAGES_CATALOG.
 */
const PACKAGE_VISUAL_DELIVERABLES = {
  'startup-setup': [
    {
      title: 'Mobile-Ready Business Website',
      qty: 'Included',
      image: '/images/addons/website-basic.webp',
      desc: 'A fast, responsive landing website so customers can view your business, services, and click to call or WhatsApp immediately.',
    },
    {
      title: 'Google Business Profile Setup',
      qty: 'Included',
      image: '/images/addons/google-profile-setup.webp',
      desc: 'Official GBP setup, location pin verification guidance, photos, business hours, and review links so local buyers find you on Maps.',
    },
    {
      title: 'WhatsApp Business Setup',
      qty: 'Included',
      image: '/images/addons/whatsapp-business-setup.webp',
      desc: 'Branded profile, automated greeting/away messages, quick replies, and click-to-WhatsApp link for effortless enquiry handling.',
    },
    {
      title: 'Social Accounts & Branding Setup',
      qty: 'IG, FB & LinkedIn',
      image: '/images/packages/social-posts-carousels.webp',
      desc: 'Complete setup and optimization of Instagram, Facebook, and LinkedIn with crisp bios, contact buttons, and brand messaging.',
    },
    {
      title: '1 Model Advertisement Shoot',
      qty: '1 Ad Shoot',
      image: '/images/packages/model-reels.webp',
      desc: 'Includes 1 model arranged for your launch advertisement shoot, complete with concept planning, storyboarding, and script writing.',
    },
    {
      title: 'Shoot Direction & Editing',
      qty: 'Included',
      image: '/images/addons/ai-reel-editing.webp',
      desc: 'Professional video direction, clean editing, audio sync, and launch guidance for confident brand presentation.',
    },
  ],
  starter: [
    {
      title: 'AI or Lifestyle Reels',
      qty: '6 / Month',
      image: '/images/addons/ugc-videos.webp',
      desc: 'Six vertical short-form reels crafted from AI visuals or your raw/lifestyle clips, built to hold attention and boost reach.',
    },
    {
      title: 'Social Media Posts',
      qty: '9 / Month',
      image: '/images/packages/social-posts-carousels.webp',
      desc: 'Nine custom branded posts tailored for Instagram and Facebook to keep your feed active, cohesive, and informative.',
    },
    {
      title: 'Video Editing & Audio Sync',
      qty: 'Included',
      image: '/images/addons/ai-reel-editing.webp',
      desc: 'Crisp cuts, hook optimization, dynamic captions, and trending audio sync across all 6 monthly reels.',
    },
    {
      title: 'Content Calendar & Scripts',
      qty: 'Monthly',
      image: '/images/addons/catalog-design.webp',
      desc: 'Structured monthly posting schedule, reel script writing, engaging captions, and niche hashtag research.',
    },
    {
      title: 'Account Audit & Management',
      qty: 'IG & FB',
      image: '/images/addons/logo-design.webp',
      desc: 'Baseline profile audit, bio improvement tips, and scheduled peak-hour publishing across Instagram and Facebook.',
    },
    {
      title: 'Monthly Performance Summary',
      qty: 'Monthly Report',
      image: '/images/addons/seo-advance-on-page-and-off-page.webp',
      desc: 'Clear summary of monthly reach and engagement so you always know how your content is performing.',
    },
  ],
  growth: [
    {
      title: 'Model-Based Reels',
      qty: '3 / Month',
      image: '/images/packages/model-reels.webp',
      desc: 'Three studio or on-location reels featuring a model showcasing your product or service for high visual appeal and ad readiness.',
    },
    {
      title: 'Founder-Face Reels',
      qty: '2 / Month',
      image: '/images/packages/founder-reels.webp',
      desc: 'Two founder-led speaking reels with creative direction so customers build direct trust with the real face behind your brand.',
    },
    {
      title: 'Posts, Carousels & Memes',
      qty: '15 / Month',
      image: '/images/packages/social-posts-carousels.webp',
      desc: '10 regular posts, 3 educational/product carousels, and 2 trending niche memes designed for shares, saves, and brand recall.',
    },
    {
      title: 'Meta Ads Campaigns',
      qty: '2 Campaigns',
      image: '/images/addons/meta-ads.webp',
      desc: 'Setup, audience targeting, monitoring, and reporting for 2 Facebook & Instagram ad campaigns (ad spend paid directly to Meta).',
    },
    {
      title: 'Video Shoot & Direction',
      qty: 'Included',
      image: '/images/addons/corporate-videos-shoot-on-camera.webp',
      desc: 'End-to-end shoot planning, script writing, on-set direction, and professional editing for all 5 monthly reels.',
    },
    {
      title: 'Monthly Strategy & ROI Report',
      qty: 'Monthly Report',
      image: '/images/addons/seo-advance-on-page-and-off-page.webp',
      desc: 'Comprehensive monthly social growth and Meta Ads performance breakdown with recommendations for the next cycle.',
    },
  ],
  premium: [
    {
      title: 'Model-Based Reels',
      qty: '6 Reels',
      image: '/images/packages/model-reels.webp',
      desc: 'Six professionally produced, high-conversion model reels with booking charges, concepts, storyboards, and scripts included.',
    },
    {
      title: 'Influencer Collaboration Reels',
      qty: '4 Reels',
      image: '/images/addons/influencer-marketing.webp',
      desc: 'Four creator collaboration reels amplifying your brand across targeted audiences — influencer collaboration fees included.',
    },
    {
      title: 'Meta Ads Campaigns Run',
      qty: '6 Campaigns',
      image: '/images/addons/meta-ads.webp',
      desc: 'Strategy, setup, targeting, optimization, and monitoring for 6 Meta Ads campaigns — with ad spend included in the campaign price.',
    },
    {
      title: 'Full Production Shoot & Direction',
      qty: '10 Total Reels',
      image: '/images/addons/corporate-videos-shoot-on-camera.webp',
      desc: 'Creative direction, studio/location rental, travel, props, costumes, and equipment coordinated end-to-end for every shoot.',
    },
    {
      title: 'Premium Editing & Sound Design',
      qty: 'All 10 Reels',
      image: '/images/addons/ai-reel-editing.webp',
      desc: 'Cinematic post-production, sound design, dynamic typography, and pacing engineered for strong retention and ad performance.',
    },
    {
      title: 'Brand Positioning & Strategy',
      qty: 'Omnichannel',
      image: '/images/addons/logo-design.webp',
      desc: 'Senior growth consultation, creative campaign planning, social media management, content calendar, and executive reporting.',
    },
  ],
};

export default function PackageVisualDetailModal({
  pkg,
  isOpen,
  onClose,
  onEnquire,
  onCustomize,
  onDownloadPdf,
  onOpenFullPage,
}) {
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

  const visuals = pkg ? PACKAGE_VISUAL_DELIVERABLES[pkg.slug] || [] : [];
  const isGrowth = pkg?.slug === 'growth';
  const isPremium = pkg?.slug === 'premium';
  const isOneTime = pkg?.billingType === 'One-Time' || pkg?.slug === 'startup-setup';

  return (
    <AnimatePresence>
      {isOpen && pkg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] bg-navy-950/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`${pkg.name} visual package details`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-[28px] bg-white border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div
              className={`px-5 sm:px-7 py-5 border-b flex items-start justify-between gap-4 flex-shrink-0 ${
                isPremium
                  ? 'bg-navy-950 text-white border-navy-800'
                  : isGrowth
                  ? 'bg-gradient-to-r from-[#0866F5] to-[#0A4FC4] text-white border-blue-500/40'
                  : 'bg-white text-navy-950 border-slate-200'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full ${
                      isGrowth || isPremium
                        ? 'bg-accent-yellow text-navy-950'
                        : isOneTime
                        ? 'bg-cyan-light text-navy-900'
                        : 'bg-primary/10 text-primary'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  {pkg.billingType === 'Monthly' && (
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                        isGrowth || isPremium ? 'text-white/85' : 'text-amber-700'
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      {pkg.minimumCommitment || 'Minimum 3 Months'}
                    </span>
                  )}
                  {isOneTime && (
                    <span className="text-[10px] font-semibold text-emerald-700">
                      One-Time Setup • No Monthly Fee
                    </span>
                  )}
                </div>

                <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl leading-tight">
                  {pkg.name}
                </h2>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-0.5">
                  <span className="font-heading font-black text-2xl sm:text-3xl leading-none">
                    ₹{Number(pkg.monthlyPrice || 0).toLocaleString('en-IN')}
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      isGrowth || isPremium ? 'text-white/80' : 'text-slate-500'
                    }`}
                  >
                    / {isOneTime ? 'One-Time' : pkg.billingType === 'Campaign' ? 'Campaign' : 'Month'}
                  </span>
                  <span
                    className={`text-xs hidden sm:inline ${
                      isGrowth || isPremium ? 'text-white/80' : 'text-content-muted'
                    }`}
                  >
                    &mdash; {pkg.description}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close package details"
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ${
                  isGrowth || isPremium
                    ? 'bg-white/15 hover:bg-white/25 text-white'
                    : 'bg-surface-light hover:bg-slate-200 text-navy-950'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Visual Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-7">
              {/* Visual Deliverable Showcase */}
              {visuals.length > 0 && (
                <section className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading font-extrabold text-sm sm:text-base text-navy-950 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <span>What You Actually Get (Visual Breakdown)</span>
                    </h3>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {visuals.length} key deliverables
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {visuals.map((item) => (
                      <article
                        key={item.title}
                        className="group rounded-2xl overflow-hidden bg-white border border-slate-200/85 hover:border-primary/40 shadow-xs hover:shadow-md transition-all flex flex-col"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                          />
                        </div>
                        <div className="p-3.5 flex-1 flex flex-col gap-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-heading font-extrabold text-xs sm:text-[13px] text-navy-950 leading-snug">
                              {item.title}
                            </h4>
                            <span className="text-[10px] font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
                              {item.qty}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* Included All-In Expenses Note (Ultimate ₹80,000) */}
              {Array.isArray(pkg.additionalCostsList) && pkg.additionalCostsList.length > 0 && (
                <section className="rounded-2xl bg-emerald-50 border border-emerald-200/90 p-4 sm:p-5 space-y-2.5">
                  <h3 className="font-heading font-extrabold text-xs sm:text-sm text-emerald-900 flex items-center gap-2 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>All Production &amp; Ad Expenses Included Inside ₹{Number(pkg.monthlyPrice).toLocaleString('en-IN')}</span>
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 m-0 p-0 list-none">
                    {pkg.additionalCostsList.map((cost, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-semibold text-emerald-950">
                        <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={3} />
                        <span>{cost}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Complete Included Deliverables Grouped by Section */}
              {Array.isArray(pkg.sections) && pkg.sections.length > 0 && (
                <section className="space-y-3">
                  <h3 className="font-heading font-extrabold text-sm sm:text-base text-navy-950">
                    Complete Included Deliverables
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {pkg.sections.map((sec) => (
                      <div
                        key={sec.title}
                        className="p-4 rounded-2xl bg-surface-light border border-slate-200/80 space-y-2"
                      >
                        <h4 className="font-heading font-bold text-[11px] uppercase tracking-wider text-primary">
                          {sec.title}
                        </h4>
                        <ul className="space-y-1.5 m-0 p-0 list-none">
                          {(sec.items || []).map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs font-medium text-navy-900">
                              <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Clear Exclusions */}
              {Array.isArray(pkg.exclusions) && pkg.exclusions.length > 0 && (
                <section className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5">
                  <h3 className="font-heading font-extrabold text-xs sm:text-sm text-navy-900 uppercase tracking-wider">
                    What Is Not Included
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 m-0 p-0 list-none">
                    {pkg.exclusions.map((ex, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <XCircle className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Sticky Action Footer */}
            <div className="px-5 sm:px-7 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose?.();
                    onEnquire?.(pkg);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-yellow hover:bg-yellow-400 text-navy-950 font-heading font-extrabold text-xs shadow-xs transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Enquire Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose?.();
                    onCustomize?.(pkg);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-bold text-xs transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-accent-yellow" />
                  <span>Customize Package</span>
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => onDownloadPdf?.(pkg)}
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose?.();
                    onOpenFullPage?.(pkg);
                  }}
                  className="inline-flex items-center gap-1 text-slate-600 hover:text-navy-950"
                >
                  <span>Full Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

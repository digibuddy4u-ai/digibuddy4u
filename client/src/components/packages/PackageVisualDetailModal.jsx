import React, { useEffect, useState } from 'react';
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
  ChevronDown,
  Wallet,
  Users,
  Calendar,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { PACKAGE_DETAIL_GROUPS } from '../../utils/packageDetailBreakdown';

function AccordionSection({
  id,
  title,
  badge,
  icon: Icon,
  isOpen,
  onToggle,
  accent = 'default',
  children,
}) {
  const accentStyles =
    accent === 'emerald'
      ? 'bg-emerald-50/70 border-emerald-200'
      : accent === 'amber'
      ? 'bg-amber-50/60 border-amber-200'
      : 'bg-white border-slate-200/90';

  return (
    <div className={`rounded-2xl border overflow-hidden transition-colors ${accentStyles}`}>
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {Icon && (
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                accent === 'emerald'
                  ? 'bg-emerald-100 text-emerald-700'
                  : accent === 'amber'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-primary/10 text-primary'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </span>
          )}
          <span className="font-heading font-extrabold text-xs sm:text-sm text-navy-950 truncate">
            {title}
          </span>
          {badge && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 whitespace-nowrap flex-shrink-0">
              {badge}
            </span>
          )}
        </div>

        <ChevronDown
          className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-primary' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-slate-100">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PackageVisualDetailModal({
  pkg,
  isOpen,
  onClose,
  onEnquire,
  onCustomize,
  onDownloadPdf,
  onOpenFullPage,
}) {
  const [openSections, setOpenSections] = useState({
    'content-production': true,
    shooting: true,
    'included-expenses': true,
  });

  useEffect(() => {
    if (!isOpen) return;
    // Reset default open accordions whenever switching package
    setOpenSections({
      'content-production': true,
      shooting: pkg?.slug !== 'starter',
      'branding-smm': pkg?.slug === 'startup-setup',
      'included-expenses': pkg?.slug === 'premium',
    });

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
  }, [isOpen, pkg?.slug, onClose]);

  const breakdown = pkg ? PACKAGE_DETAIL_GROUPS[pkg.slug] : null;
  const isGrowth = pkg?.slug === 'growth';
  const isPremium = pkg?.slug === 'premium';
  const isOneTime = pkg?.billingType === 'One-Time' || pkg?.slug === 'startup-setup';

  const allSectionIds = breakdown
    ? [
        ...breakdown.groups.map((g) => g.id),
        'included-expenses',
        'exclusions',
        'client-responsibilities',
        'duration-delivery',
        'terms-commitment',
      ]
    : [];

  const allExpanded = allSectionIds.length > 0 && allSectionIds.every((id) => openSections[id]);

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenSections({});
    } else {
      const next = {};
      allSectionIds.forEach((id) => {
        next[id] = true;
      });
      setOpenSections(next);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && pkg && breakdown && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] bg-navy-950/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`${pkg.name} detailed scope and deliverables`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-[28px] bg-white border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* COMPACT PACKAGE SUMMARY HEADER */}
            <div
              className={`px-5 sm:px-7 py-4 sm:py-5 border-b flex-shrink-0 ${
                isPremium
                  ? 'bg-navy-950 text-white border-navy-800'
                  : isGrowth
                  ? 'bg-gradient-to-r from-[#0866F5] to-[#0A4FC4] text-white border-blue-500/40'
                  : 'bg-white text-navy-950 border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-[0.15em] px-2.5 py-0.5 rounded-full ${
                        isGrowth || isPremium
                          ? 'bg-accent-yellow text-navy-950'
                          : isOneTime
                          ? 'bg-cyan-light text-navy-900'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isGrowth || isPremium
                          ? 'bg-white/15 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <Clock className="w-2.5 h-2.5" />
                      {pkg.minimumCommitment || (isOneTime ? 'One-Time Setup' : pkg.billingType)}
                    </span>
                  </div>

                  <h2 className="font-heading font-extrabold text-xl sm:text-2xl leading-tight">
                    {pkg.name}
                  </h2>

                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mt-1">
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
                      className={`text-[11px] hidden sm:inline ${
                        isGrowth || isPremium ? 'text-white/75' : 'text-slate-500'
                      }`}
                    >
                      &bull; {pkg.billingSubtitle}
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

              {/* Compact Key Quantity Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
                {breakdown.summaryStats.map((stat) => (
                  <div
                    key={stat.label}
                    className={`rounded-xl px-3 py-2 border ${
                      isGrowth || isPremium
                        ? 'bg-white/10 border-white/15'
                        : 'bg-surface-light border-slate-200/80'
                    }`}
                  >
                    <div
                      className={`text-[10px] font-semibold uppercase tracking-wider ${
                        isGrowth || isPremium ? 'text-white/70' : 'text-slate-500'
                      }`}
                    >
                      {stat.label}
                    </div>
                    <div className="font-heading font-extrabold text-xs sm:text-[13px] mt-0.5 truncate">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SCROLLABLE BODY */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-7 py-5 space-y-4 bg-[#F8FAFC]">
              {/* Clear Agency Fee vs Third-Party Expenses Distinction */}
              <div
                className={`rounded-2xl p-4 border flex flex-col sm:flex-row gap-3 ${
                  isPremium
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-blue-50/70 border-blue-200/80'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isPremium ? 'bg-emerald-600 text-white' : 'bg-primary text-white'
                  }`}
                >
                  <Wallet className="w-4 h-4" />
                </div>
                <div className="min-w-0 space-y-1 text-xs">
                  <div
                    className={`font-heading font-extrabold text-xs sm:text-[13px] ${
                      isPremium ? 'text-emerald-950' : 'text-navy-950'
                    }`}
                  >
                    {breakdown.feeSplitNote.title}
                  </div>
                  <p className="text-slate-700 leading-relaxed m-0">
                    <strong className="text-navy-950">Included in Fee:</strong>{' '}
                    {breakdown.feeSplitNote.agencyFee}
                  </p>
                  <p className="text-slate-700 leading-relaxed m-0">
                    <strong className={isPremium ? 'text-emerald-900' : 'text-amber-800'}>
                      {isPremium ? 'Expense Transparency:' : 'Not Included / Separate:'}
                    </strong>{' '}
                    {breakdown.feeSplitNote.separateCosts}
                  </p>
                </div>
              </div>

              {/* Deliverable Groups Heading + Expand/Collapse All */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <h3 className="font-heading font-extrabold text-xs sm:text-sm uppercase tracking-[0.12em] text-navy-900">
                  Detailed Scope Breakdown (6 Service Areas)
                </h3>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="text-xs font-bold text-primary hover:underline flex-shrink-0"
                >
                  {allExpanded ? 'Collapse All' : 'Expand All'}
                </button>
              </div>

              {/* 6 Deliverable Groups as Compact Horizontal Visual Accordions */}
              <div className="space-y-2.5">
                {breakdown.groups.map((grp) => (
                  <AccordionSection
                    key={grp.id}
                    id={grp.id}
                    title={grp.title}
                    badge={`${grp.items.length} ${grp.items.length === 1 ? 'item' : 'items'}`}
                    isOpen={Boolean(openSections[grp.id])}
                    onToggle={toggleSection}
                  >
                    <div className="space-y-3 pt-2">
                      {grp.items.map((item) => (
                        <article
                          key={item.title}
                          className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 overflow-hidden flex flex-col sm:flex-row"
                        >
                          {/* Compact Left Image */}
                          <div className="sm:w-44 md:w-48 aspect-[16/10] sm:aspect-auto sm:min-h-[128px] overflow-hidden bg-slate-100 flex-shrink-0 border-b sm:border-b-0 sm:border-r border-slate-200/70">
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              className="w-full h-full object-cover object-center"
                            />
                          </div>

                          {/* Right Structured Breakdown */}
                          <div className="p-3.5 sm:p-4 flex-1 min-w-0 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="font-heading font-extrabold text-sm text-navy-950 leading-snug">
                                {item.title}
                              </h4>
                              <span
                                className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                                  item.qty === 'Not Included'
                                    ? 'bg-slate-200 text-slate-600'
                                    : 'bg-primary text-white'
                                }`}
                              >
                                {item.qty}
                              </span>
                            </div>

                            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              <span>Method:</span>
                              <span className="text-navy-900">{item.method}</span>
                            </div>

                            <ul className="space-y-1 m-0 p-0 list-none">
                              {item.inclusions.map((inc, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                                >
                                  <Check
                                    className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5"
                                    strokeWidth={2.5}
                                  />
                                  <span>{inc}</span>
                                </li>
                              ))}
                            </ul>

                            {item.limitation && (
                              <div className="flex items-start gap-1.5 pt-1 text-[11px] text-amber-900 bg-amber-50/90 border border-amber-200/80 rounded-lg px-2.5 py-1.5">
                                <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                                <span>{item.limitation}</span>
                              </div>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  </AccordionSection>
                ))}
              </div>

              {/* 5 SEPARATE EXPANDABLE POLICY & EXPENSE SECTIONS */}
              <div className="pt-2 space-y-2.5">
                <h3 className="font-heading font-extrabold text-xs sm:text-sm uppercase tracking-[0.12em] text-navy-900">
                  Expenses, Responsibilities &amp; Terms
                </h3>

                {/* 1. Included Expenses */}
                <AccordionSection
                  id="included-expenses"
                  title="Included Expenses"
                  badge={isPremium ? 'All Listed Included' : `${breakdown.includedExpenses.length} items`}
                  icon={ShieldCheck}
                  accent={isPremium ? 'emerald' : 'default'}
                  isOpen={Boolean(openSections['included-expenses'])}
                  onToggle={toggleSection}
                >
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 m-0 pt-2.5 p-0 list-none">
                    {breakdown.includedExpenses.map((exp, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs font-medium text-navy-900">
                        <Check
                          className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${
                            isPremium ? 'text-emerald-600' : 'text-primary'
                          }`}
                          strokeWidth={3}
                        />
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionSection>

                {/* 2. Additional Charges & Exclusions */}
                <AccordionSection
                  id="exclusions"
                  title="Additional Charges and Exclusions"
                  badge={`${(pkg.exclusions || []).length} items`}
                  icon={XCircle}
                  accent="amber"
                  isOpen={Boolean(openSections.exclusions)}
                  onToggle={toggleSection}
                >
                  <ul className="space-y-1.5 m-0 pt-2.5 p-0 list-none">
                    {(pkg.exclusions || []).map((ex, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <XCircle className="w-3.5 h-3.5 text-amber-700 flex-shrink-0 mt-0.5" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionSection>

                {/* 3. Client Responsibilities */}
                <AccordionSection
                  id="client-responsibilities"
                  title="Client Responsibilities"
                  badge={`${(pkg.clientRequirements || []).length} items`}
                  icon={Users}
                  isOpen={Boolean(openSections['client-responsibilities'])}
                  onToggle={toggleSection}
                >
                  <ul className="space-y-1.5 m-0 pt-2.5 p-0 list-none">
                    {(pkg.clientRequirements || []).map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionSection>

                {/* 4. Campaign Duration & Delivery */}
                <AccordionSection
                  id="duration-delivery"
                  title="Campaign Duration and Delivery"
                  icon={Calendar}
                  isOpen={Boolean(openSections['duration-delivery'])}
                  onToggle={toggleSection}
                >
                  <div className="pt-2.5 space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-surface-light border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Billing Cycle
                        </div>
                        <div className="font-heading font-bold text-navy-950 mt-0.5">
                          {breakdown.durationAndDelivery.billing}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-surface-light border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Minimum Commitment
                        </div>
                        <div className="font-heading font-bold text-navy-950 mt-0.5">
                          {breakdown.durationAndDelivery.commitment}
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-600 leading-relaxed m-0">
                      {breakdown.durationAndDelivery.note}
                    </p>

                    {Array.isArray(pkg.monthlyWorkflow) && pkg.monthlyWorkflow.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          Standard Workflow Phases
                        </div>
                        {pkg.monthlyWorkflow.map((step, i) => (
                          <div
                            key={i}
                            className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 py-1.5 border-b border-slate-100 last:border-b-0"
                          >
                            <span className="font-heading font-bold text-navy-950 sm:w-36 flex-shrink-0">
                              {step.dayRange}
                            </span>
                            <span className="text-slate-600">{step.activity}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </AccordionSection>

                {/* 5. Terms & Minimum Commitment */}
                <AccordionSection
                  id="terms-commitment"
                  title="Terms and Minimum Commitment"
                  icon={FileText}
                  isOpen={Boolean(openSections['terms-commitment'])}
                  onToggle={toggleSection}
                >
                  <div className="pt-2.5 space-y-2">
                    {pkg.note && (
                      <div className="text-xs font-bold text-navy-950 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2">
                        {pkg.note}
                      </div>
                    )}
                    <ul className="space-y-1.5 m-0 p-0 list-none">
                      {(pkg.generalTerms || []).map((term, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-slate-500 flex-shrink-0 mt-0.5" />
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AccordionSection>
              </div>
            </div>

            {/* STICKY ACTION FOOTER WITH PRICE REMINDER */}
            <div className="px-4 sm:px-7 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <div className="hidden md:flex flex-col pr-3 mr-1 border-r border-slate-200">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {pkg.shortName || pkg.name}
                  </span>
                  <span className="font-heading font-black text-sm text-navy-950 leading-tight">
                    ₹{Number(pkg.monthlyPrice || 0).toLocaleString('en-IN')}{' '}
                    <span className="text-[10px] font-bold text-slate-500">
                      / {isOneTime ? 'One-Time' : pkg.billingType === 'Campaign' ? 'Campaign' : 'Mo'}
                    </span>
                  </span>
                </div>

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

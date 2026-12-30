import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Download,
  MessageCircle,
  Building2,
  Phone,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { API_URL } from '../../utils/api';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

const OFFICIAL_WHATSAPP_NUMBER = '916352478028';

function formatPackagePrice(pkg) {
  if (pkg?.priceDisplay) return pkg.priceDisplay;
  if (pkg?.monthlyPrice != null) {
    const cycle =
      pkg.billingType === 'One-Time' || pkg.slug === 'startup-setup'
        ? 'One-Time'
        : pkg.billingType === 'Campaign'
        ? 'Campaign'
        : 'Month';
    return `₹${Number(pkg.monthlyPrice).toLocaleString('en-IN')} / ${cycle}`;
  }
  return 'Contact for pricing';
}

function buildWhatsAppUrl({ businessName, whatsappNumber, pkg }) {
  const pkgName = pkg?.name || 'Package';
  const pkgPrice = formatPackagePrice(pkg);

  const message = [
    'New Package Enquiry',
    '',
    `Business Name: ${businessName}`,
    `WhatsApp Number: ${whatsappNumber}`,
    `Selected Package: ${pkgName}`,
    `Package Price: ${pkgPrice}`,
    'Source: Website PDF Download',
  ].join('\n');

  return `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

async function triggerPdfDownload(pkg) {
  const slug = pkg?.slug;
  if (!slug) return false;
  try {
    const res = await fetch(`${API_URL}/packages/${slug}/pdf`);
    if (!res.ok) return false;
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const safeName = String(pkg.name || slug).replace(/[^a-zA-Z0-9_-]+/g, '_');
    const a = document.createElement('a');
    a.href = url;
    a.download = `DigiBuddy4U_${safeName}_Package.pdf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    return true;
  } catch {
    return false;
  }
}

export default function PackagePdfLeadModal({ pkg, isOpen, onClose }) {
  const { trackEvent } = useCustomerAuth();
  const [businessName, setBusinessName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(null); // { waUrl, pdfOk }

  useEffect(() => {
    if (!isOpen) return;
    setBusinessName('');
    setWhatsappNumber('');
    setErrors({});
    setSubmitting(false);
    setCompleted(null);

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

  const validate = () => {
    const nextErrors = {};
    const trimmedName = businessName.trim();
    const digitsOnly = whatsappNumber.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.businessName = 'Please enter your business name.';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.whatsappNumber = 'Please enter a valid WhatsApp number (10–15 digits).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pkg || submitting) return;
    if (!validate()) return;

    const cleanBusinessName = businessName.trim();
    const cleanCustomerNumber = whatsappNumber.trim();
    const waUrl = buildWhatsAppUrl({
      businessName: cleanBusinessName,
      whatsappNumber: cleanCustomerNumber,
      pkg,
    });

    setSubmitting(true);
    trackEvent?.('package_pdf_download_submit', {
      slug: pkg.slug,
      name: pkg.name,
      businessName: cleanBusinessName,
    });

    // Open WhatsApp synchronously within the user gesture so popup blockers don't block it
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // Download the selected package PDF
    const pdfOk = await triggerPdfDownload(pkg);

    setSubmitting(false);
    setCompleted({ waUrl, pdfOk });
  };

  const pkgPrice = pkg ? formatPackagePrice(pkg) : '';

  return (
    <AnimatePresence>
      {isOpen && pkg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] bg-navy-950/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Download ${pkg.name} PDF`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[26px] bg-white border border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary">
                  <Download className="w-3.5 h-3.5" />
                  <span>Package Brochure PDF</span>
                </div>
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-navy-950 leading-snug mt-0.5 truncate">
                  {pkg.name}
                </h3>
                <div className="text-xs font-bold text-primary mt-0.5">{pkgPrice}</div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close download form"
                className="w-8 h-8 rounded-full bg-surface-light hover:bg-slate-200 text-navy-900 flex items-center justify-center transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {completed ? (
              <div className="p-6 space-y-4 text-center">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <h4 className="font-heading font-extrabold text-base text-navy-950">
                    {completed.pdfOk ? 'PDF Download Started' : 'Enquiry Ready on WhatsApp'}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {completed.pdfOk
                      ? 'WhatsApp has been opened with your prefilled enquiry. Please confirm and tap Send inside WhatsApp.'
                      : 'WhatsApp has been opened with your prefilled enquiry so our team can send your brochure directly. Please confirm and tap Send inside WhatsApp.'}
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <a
                    href={completed.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-heading font-extrabold text-xs transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Open WhatsApp (+91 63524 78028)</span>
                  </a>

                  {completed.pdfOk && (
                    <button
                      type="button"
                      onClick={() => triggerPdfDownload(pkg)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-surface-light hover:bg-slate-200 border border-slate-200 text-navy-900 font-heading font-bold text-xs transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-primary" />
                      <span>Download PDF Again</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed m-0">
                  Enter your business name and WhatsApp number to download the official PDF and open your prefilled WhatsApp enquiry.
                </p>

                {/* Field 1: Business Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="pdf-lead-business"
                    className="block text-xs font-heading font-bold text-navy-950"
                  >
                    Business Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="pdf-lead-business"
                      type="text"
                      required
                      autoFocus
                      value={businessName}
                      onChange={(e) => {
                        setBusinessName(e.target.value);
                        if (errors.businessName) {
                          setErrors((prev) => ({ ...prev, businessName: undefined }));
                        }
                      }}
                      placeholder="e.g. Acme Foods Pvt Ltd"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-light border text-sm text-navy-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.businessName
                          ? 'border-rose-400 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                      }`}
                    />
                  </div>
                  {errors.businessName && (
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-rose-600 m-0">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      <span>{errors.businessName}</span>
                    </p>
                  )}
                </div>

                {/* Field 2: WhatsApp Number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="pdf-lead-whatsapp"
                    className="block text-xs font-heading font-bold text-navy-950"
                  >
                    WhatsApp Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="pdf-lead-whatsapp"
                      type="tel"
                      required
                      value={whatsappNumber}
                      onChange={(e) => {
                        setWhatsappNumber(e.target.value);
                        if (errors.whatsappNumber) {
                          setErrors((prev) => ({ ...prev, whatsappNumber: undefined }));
                        }
                      }}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-light border text-sm text-navy-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.whatsappNumber
                          ? 'border-rose-400 focus:ring-rose-200'
                          : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                      }`}
                    />
                  </div>
                  {errors.whatsappNumber && (
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-rose-600 m-0">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      <span>{errors.whatsappNumber}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-70 text-white font-heading font-extrabold text-sm shadow-md transition-all active:scale-95"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Preparing PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-accent-yellow" />
                      <span>Download PDF &amp; Continue to WhatsApp</span>
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-500 m-0 leading-snug">
                  Opens WhatsApp (+91 63524 78028) with a prefilled enquiry for you to confirm and send.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

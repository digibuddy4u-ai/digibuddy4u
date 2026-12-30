import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Download,
  Building2,
  Phone,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Send,
  AlertTriangle,
} from 'lucide-react';
import { API_URL } from '../../utils/api';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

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

function buildFallbackFilename(businessName, pkgName) {
  const clean = (val, fb) =>
    String(val || '')
      .trim()
      .replace(/\([^)]*\)/g, '')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || fb;
  return `DigiBuddy4U_${clean(businessName, 'Client')}_${clean(pkgName, 'Package')}_Package.pdf`;
}

export default function PackagePdfLeadModal({ pkg, isOpen, onClose }) {
  const { trackEvent } = useCustomerAuth();
  const [businessName, setBusinessName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  // result shape: { ok, status, message, filename, recipient, messageId, downloadUrl }

  useEffect(() => {
    if (!isOpen) return;
    setBusinessName('');
    setWhatsappNumber('');
    setConsent(false);
    setErrors({});
    setSubmitting(false);
    setResult(null);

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

    if (!consent) {
      nextErrors.consent = 'Please confirm consent to receive the brochure on WhatsApp.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleDirectDownload = async (overrideUrl, overrideFilename) => {
    if (!pkg) return;
    const cleanName = businessName.trim();
    const cleanPhone = whatsappNumber.trim();
    const url =
      overrideUrl ||
      `${API_URL}/packages/${encodeURIComponent(pkg.slug)}/pdf?businessName=${encodeURIComponent(cleanName)}&whatsappNumber=${encodeURIComponent(cleanPhone)}`;
    const filename = overrideFilename || buildFallbackFilename(cleanName, pkg.name);

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('PDF download failed');
      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(blobUrl);
      document.body.removeChild(a);
    } catch {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pkg || submitting) return;
    if (!validate()) return;

    const cleanBusinessName = businessName.trim();
    const cleanCustomerNumber = whatsappNumber.trim();

    setSubmitting(true);
    trackEvent?.('package_pdf_whatsapp_send_attempt', {
      slug: pkg.slug,
      name: pkg.name,
      businessName: cleanBusinessName,
    });

    try {
      const res = await fetch(`${API_URL}/packages/${encodeURIComponent(pkg.slug)}/send-pdf`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: cleanBusinessName,
          whatsappNumber: cleanCustomerNumber,
          consent: true,
        }),
      });

      const data = await res.json().catch(() => ({}));
      const fullDownloadUrl = data.downloadUrl
        ? data.downloadUrl.startsWith('http')
          ? data.downloadUrl
          : `${API_URL}${data.downloadUrl}`
        : `${API_URL}/packages/${encodeURIComponent(pkg.slug)}/pdf?businessName=${encodeURIComponent(cleanBusinessName)}&whatsappNumber=${encodeURIComponent(cleanCustomerNumber)}`;

      if (res.ok && data.success) {
        setResult({
          ok: true,
          status: data.deliveryStatus || 'sent',
          message:
            data.message ||
            'Your personalized package brochure PDF has been dispatched to your WhatsApp.',
          filename: data.filename || buildFallbackFilename(cleanBusinessName, pkg.name),
          recipient: data.recipient || cleanCustomerNumber,
          messageId: data.messageId || null,
          downloadUrl: fullDownloadUrl,
        });
      } else {
        setResult({
          ok: false,
          status: data.deliveryStatus || 'failed',
          message:
            data.message ||
            'WhatsApp delivery could not be completed right now. You can download your personalized PDF directly below.',
          filename: data.filename || buildFallbackFilename(cleanBusinessName, pkg.name),
          recipient: data.recipient || cleanCustomerNumber,
          messageId: null,
          downloadUrl: fullDownloadUrl,
        });
      }
    } catch {
      const fallbackUrl = `${API_URL}/packages/${encodeURIComponent(pkg.slug)}/pdf?businessName=${encodeURIComponent(cleanBusinessName)}&whatsappNumber=${encodeURIComponent(cleanCustomerNumber)}`;
      setResult({
        ok: false,
        status: 'network_error',
        message:
          'Unable to reach the WhatsApp delivery service right now. You can download your personalized PDF directly below.',
        filename: buildFallbackFilename(cleanBusinessName, pkg.name),
        recipient: cleanCustomerNumber,
        messageId: null,
        downloadUrl: fallbackUrl,
      });
    } finally {
      setSubmitting(false);
    }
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
          aria-label={`Get personalized ${pkg.name} PDF on WhatsApp`}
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
                  <span>Personalized Package Brochure</span>
                </div>
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-navy-950 leading-snug mt-0.5 truncate">
                  {pkg.name}
                </h3>
                <div className="text-xs font-bold text-primary mt-0.5">{pkgPrice}</div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close download modal"
                className="w-8 h-8 rounded-full bg-surface-light hover:bg-slate-200 text-navy-900 flex items-center justify-center transition-colors flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {result ? (
              <div className="p-6 space-y-4">
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center mx-auto ${
                    result.ok
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                      : 'bg-amber-50 text-amber-600 border-amber-200'
                  }`}
                >
                  {result.ok ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : (
                    <AlertTriangle className="w-6 h-6" />
                  )}
                </div>

                <div className="text-center space-y-1">
                  <h4 className="font-heading font-extrabold text-base text-navy-950">
                    {result.ok
                      ? 'Sent to Your WhatsApp!'
                      : 'WhatsApp Delivery Unavailable'}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed m-0">
                    {result.message}
                  </p>
                </div>

                {/* Actual Delivery Status Details */}
                <div className="rounded-xl bg-surface-light border border-slate-200 p-3 text-[11px] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 font-semibold">Status</span>
                    <span
                      className={`font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full text-[10px] ${
                        result.ok
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {result.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 font-semibold">Recipient</span>
                    <span className="font-bold text-navy-950">+{String(result.recipient).replace(/^\+/, '')}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 font-semibold">File</span>
                    <span className="font-semibold text-navy-900 truncate max-w-[210px]" title={result.filename}>
                      {result.filename}
                    </span>
                  </div>
                  {result.messageId && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500 font-semibold">Ref ID</span>
                      <span className="font-mono text-[10px] text-slate-600 truncate max-w-[200px]" title={result.messageId}>
                        {result.messageId}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleDirectDownload(result.downloadUrl, result.filename)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-heading font-extrabold text-xs transition-colors shadow-sm ${
                      result.ok
                        ? 'bg-surface-light hover:bg-slate-200 border border-slate-200 text-navy-900'
                        : 'bg-primary hover:bg-primary-hover text-white'
                    }`}
                  >
                    <Download className={`w-3.5 h-3.5 ${result.ok ? 'text-primary' : 'text-accent-yellow'}`} />
                    <span>
                      {result.ok ? 'Save Local Copy (PDF)' : 'Download Personalized PDF Directly'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-2 text-xs font-bold text-slate-500 hover:text-navy-950 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed m-0">
                  We will generate a personalized PDF prepared exclusively for your business and send it to your WhatsApp from <strong className="text-navy-950">+91 63524 78028</strong>.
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

                {/* Consent Checkbox */}
                <div className="space-y-1.5">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) {
                          setErrors((prev) => ({ ...prev, consent: undefined }));
                        }
                      }}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary accent-[#0866F5]"
                    />
                    <span className="text-[11px] text-slate-600 leading-snug">
                      I consent to receive the requested personalized package brochure PDF on my WhatsApp number from DigiBuddy4U (+91 63524 78028). <span className="text-rose-500">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-rose-600 m-0">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      <span>{errors.consent}</span>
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
                      <span>Generating &amp; Sending PDF...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-accent-yellow" />
                      <span>Send PDF to My WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

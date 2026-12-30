import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Share2,
  TrendingUp,
  Palette,
  Video,
  Search,
  PenTool,
  Bot,
  Layout,
  Layers,
  Smartphone,
  Cpu,
  ShoppingBag,
  Wrench,
  Code2,
  Compass,
  ExternalLink,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ServiceHeroVisual from '../components/services/ServiceHeroVisual';
import { BRAND } from '../utils/brandConstants';
import { FALLBACK_SERVICES } from '../utils/servicesCatalog';
import { PORTFOLIO_PROJECTS } from '../utils/portfolioData';
import { MAIN_PACKAGES } from '../utils/packagesCatalog';
import {
  getDivisionForSlug,
  getServiceEnhancement,
} from '../utils/serviceEnhancements';
import { api } from '../utils/api';
import { useSiteSettings } from '../context/SiteSettingsContext';
import {
  getOrganizationSchema,
  getServiceSchema,
  getBreadcrumbSchema,
} from '../utils/seoConfig';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Share2,
  TrendingUp,
  Palette,
  Video,
  Search,
  PenTool,
  Bot,
  Layout,
  Layers,
  Smartphone,
  Cpu,
  ShoppingBag,
  Wrench,
  Code2,
  Figma: PenTool,
  Compass,
};

function getServiceIcon(iconName) {
  return ICON_MAP[iconName] || Layers;
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { settings } = useSiteSettings();

  const initialCatalogMatch = FALLBACK_SERVICES.find((s) => s.slug === slug) || null;
  const [service, setService] = useState(initialCatalogMatch);
  const [loading, setLoading] = useState(!initialCatalogMatch);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  // Enquiry Form State (preserved WhatsApp-first flow)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: initialCatalogMatch?.title || '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

  const roadmapRef = useRef(null);
  const roadmapLineRef = useRef(null);

  // Fetch service data by slug with instant catalog pre-render
  useEffect(() => {
    let isMounted = true;
    const localMatch = FALLBACK_SERVICES.find((s) => s.slug === slug) || null;
    if (localMatch) {
      setService(localMatch);
      setLoading(false);
      setError('');
      setFormData((prev) => ({ ...prev, service: localMatch.title }));
    }

    async function loadService() {
      try {
        if (!localMatch) setLoading(true);
        setError('');
        const res = await api.get(`/services/${slug}`);
        if (isMounted) {
          if (res.success && res.data) {
            setService((prev) => ({
              ...res.data,
              seo: prev?.seo || res.data.seo,
            }));
            setFormData((prev) => ({ ...prev, service: res.data.title }));
          } else if (!localMatch) {
            setError('Service not found.');
          }
        }
      } catch {
        if (isMounted && !localMatch) {
          setError('Unable to load service details. Please try again.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadService();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSubmitSuccess(false);
    setOpenFaq(0);
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const enhancement = useMemo(() => getServiceEnhancement(slug), [slug]);
  const division = useMemo(() => getDivisionForSlug(slug), [slug]);

  // GSAP ScrollTrigger animated roadmap line
  useEffect(() => {
    const container = roadmapRef.current;
    const line = roadmapLineRef.current;
    if (!container || !line) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 76%',
            end: 'bottom 58%',
            scrub: 0.45,
          },
        }
      );

      const cards = container.querySelectorAll('[data-roadmap-step]');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: container,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(line, { scaleX: 1 });
    });

    return () => mm.revert();
  }, [slug]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('Please enter your Name, Email, and Message.');
      return;
    }

    setSubmitting(true);
    const serviceName = formData.service || service?.title || 'General Enquiry';
    const text = encodeURIComponent(
      `Hi DigiBuddy4U! I am interested in "${serviceName}".\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nPhone: ${formData.phone.trim() || 'N/A'}\nCompany: ${formData.company.trim() || 'N/A'}\n\nMessage:\n${formData.message.trim()}`
    );
    const whatsappLink = `https://wa.me/${BRAND.phoneRaw || '916352478028'}?text=${text}`;

    setLastWhatsappUrl(whatsappLink);
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
    setSubmitSuccess(true);
    setSubmitting(false);

    // Background log without blocking WhatsApp flow
    api
      .post('/enquiries', {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || undefined,
        company: formData.company.trim() || undefined,
        service: serviceName,
        message: formData.message.trim(),
      })
      .catch(() => {});

    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: service?.title || '',
      message: '',
    });
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-24 bg-white">
        <LoadingSpinner size="lg" text="Loading service details..." />
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
        <SEO
          title="Service Not Found"
          description="The requested service could not be found."
          noindex={true}
        />
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 mx-auto flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-navy-900">
          Service Not Found
        </h1>
        <p className="text-content-muted">
          We couldn&apos;t find the requested service under{' '}
          <code className="text-primary font-mono font-bold">/services/{slug}</code>.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Button to="/services" variant="primary">
            Browse All Services
          </Button>
          <Button to="/" variant="secondary">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const subServices = Array.isArray(service.subServices) ? service.subServices : [];
  const faqs =
    Array.isArray(service.faqs) && service.faqs.length > 0
      ? service.faqs
      : enhancement.faqs;

  // Match verified real client projects
  const relatedProjects = (enhancement.relatedPortfolioIds || [])
    .map((id) => PORTFOLIO_PROJECTS.find((p) => p.id === id))
    .filter(Boolean);

  // Match approved DigiBuddy4U packages
  const recommendedPackages = (enhancement.recommendedPackageSlugs || [])
    .map((pSlug) => MAIN_PACKAGES.find((p) => p.slug === pSlug))
    .filter(Boolean);

  // Resolve complementary services cleanly (API or catalog fallback)
  const relatedServices =
    Array.isArray(service.relatedServices) && service.relatedServices.length > 0
      ? service.relatedServices.slice(0, 3)
      : (enhancement.defaultRelatedSlugs || [])
          .map((rSlug) => FALLBACK_SERVICES.find((s) => s.slug === rSlug))
          .filter(Boolean)
          .slice(0, 3);

  const rawAddress = (settings.address || '').trim();
  const displayAddress =
    rawAddress && rawAddress.toLowerCase() !== 'india' ? rawAddress : BRAND.address;

  const serviceWhatsAppUrl = `https://wa.me/${BRAND.phoneRaw || '916352478028'}?text=${encodeURIComponent(
    `Hi DigiBuddy4U, I am interested in discussing your "${service.title}" service for my business.`
  )}`;

  const scrollToEnquiry = () => {
    document.getElementById('service-enquiry')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="bg-white text-navy-950">
      <SEO
        title={service.seo?.title || `${service.title} in Ahmedabad | DigiBuddy4U`}
        description={service.seo?.metaDescription || service.shortDescription}
        keywords={service.seo?.keywords}
        canonical={`/services/${service.slug}`}
        schema={[
          getOrganizationSchema(),
          getServiceSchema(service),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />

      {/* ============================================================
          1. COMPACT EDITORIAL HERO WITH INTERACTIVE 3D VISUAL
         ============================================================ */}
      <section className="relative bg-white pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-14 border-b border-slate-100 overflow-x-clip">
        <div className="site-container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-content-muted">
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <Link to="/services" className="hover:text-primary transition-colors">
              Services
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span className="text-navy-900 font-semibold">{division.label}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-4 sm:space-y-5"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
                </span>
                <span>{division.label}</span>
              </div>

              <h1 className="font-heading font-extrabold text-navy-900 tracking-[-0.04em] leading-[1.06] text-3xl sm:text-4xl lg:text-[2.95rem] xl:text-[3.4rem]">
                <span>{service.title}</span>
                <span className="text-accent-yellow">.</span>
              </h1>

              <p className="text-sm sm:text-base text-content-muted leading-relaxed max-w-xl">
                {service.shortDescription}
              </p>

              {service.highlight && (
                <p className="text-xs sm:text-sm font-semibold text-navy-900 border-l-2 border-accent-yellow pl-3.5 max-w-lg">
                  {service.highlight}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={scrollToEnquiry}
                  className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-bold text-sm transition-all duration-300 shadow-[0_10px_24px_-10px_rgba(7,26,56,0.4)]"
                >
                  <span>Start a Project</span>
                  <span className="w-8 h-8 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                </button>

                <a
                  href={serviceWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-[#25D366]/50 text-navy-900 hover:text-[#1DA851] text-sm font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>

            {/* Right Interactive 3D Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <ServiceHeroVisual serviceSlug={service.slug} visualType={enhancement.visualType} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. STORY & BUSINESS BENEFITS — COMPACT 2×2 SIDE-BY-SIDE
         ============================================================ */}
      <section className="py-10 sm:py-12 lg:py-14 bg-white border-b border-slate-100">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3.5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                Why It Matters
              </span>
              <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] leading-[1.12] text-2xl sm:text-3xl xl:text-[2.3rem]">
                {enhancement.storyTitle}
              </h2>
              <p className="text-sm sm:text-[15px] text-content-muted leading-relaxed">
                {enhancement.storyBody}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {enhancement.benefits.map((benefit, idx) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="p-5 rounded-2xl border border-slate-200/80 hover:border-primary/35 bg-surface-light/40 hover:bg-white transition-all group"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="font-heading font-black text-base text-primary tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="w-4 h-[2px] rounded-full bg-accent-yellow" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-navy-900 group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13.5px] text-content-muted leading-relaxed">
                    {benefit.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. SUB-SERVICES COMPACT GRID (All Existing Sub-Services Preserved)
         ============================================================ */}
      {subServices.length > 0 && (
        <section className="py-10 sm:py-12 lg:py-14 bg-surface-light/60 border-b border-slate-100">
          <div className="site-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                  Capabilities Included
                </span>
                <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-2xl sm:text-3xl mt-1">
                  Everything Inside <span className="text-primary">{service.title.split('&')[0].trim()}</span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-content-muted max-w-sm">
                Pick the exact modules your brand needs now and scale smoothly anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {subServices.map((sub, idx) => (
                <motion.div
                  key={sub.slug || sub.name || idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.04 }}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/85 hover:border-primary/40 shadow-2xs hover:shadow-card-soft transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-[11px] font-bold font-mono text-primary bg-primary-light px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading font-bold text-[15px] text-navy-900 leading-snug">
                        {sub.name}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-content-muted leading-relaxed">
                        {sub.shortDescription}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          4. COMPACT SCROLL-ANIMATED EXECUTION ROADMAP
         ============================================================ */}
      <section className="py-10 sm:py-12 lg:py-14 bg-white border-b border-slate-100">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                Execution Process
              </span>
              <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-2xl sm:text-3xl mt-1">
                How We Deliver <span className="text-primary">Step by Step</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={scrollToEnquiry}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:underline"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div ref={roadmapRef} className="relative">
            <div className="hidden lg:block relative h-[2px] bg-slate-200 rounded-full mb-6">
              <div
                ref={roadmapLineRef}
                className="absolute inset-0 origin-left bg-gradient-to-r from-primary via-cyan-accent to-accent-yellow rounded-full"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {enhancement.roadmap.map((item) => (
                <div
                  key={item.step}
                  data-roadmap-step
                  className="pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-200 space-y-1.5"
                >
                  <span className="font-heading font-black text-2xl sm:text-3xl text-primary tabular-nums block">
                    {item.step}
                  </span>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-navy-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-content-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. REAL CLIENT WORK + RELEVANT PACKAGES (Compact Stacked Flow)
         ============================================================ */}
      {relatedProjects.length > 0 && (
        <section className="py-10 sm:py-12 lg:py-14 bg-surface-light/60 border-b border-slate-100">
          <div className="site-container">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                  Real Client Work
                </span>
                <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-2xl sm:text-3xl mt-1">
                  Active Brand Engagements
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-primary hover:underline"
              >
                <span>View Full Portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 flex flex-col justify-between gap-4 shadow-2xs hover:shadow-card-soft transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-surface-light border border-slate-200 p-1 flex items-center justify-center flex-shrink-0">
                        <img
                          src={project.logo}
                          alt={project.client}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-heading font-bold text-sm text-navy-900 truncate">
                          {project.client}
                        </h3>
                        <p className="text-[11px] text-content-muted truncate">
                          {project.industry}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] text-content-muted leading-relaxed line-clamp-3">
                      {project.overview}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    {project.instagramUrl ? (
                      <a
                        href={project.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : project.googleBusinessUrl ? (
                      <a
                        href={project.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                      >
                        <span>Google Profile</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <Link
                        to="/portfolio"
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}

                    <span className="text-[11px] font-medium text-slate-400">
                      {project.location.split(',')[0]}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {recommendedPackages.length > 0 && (
              <div className="mt-10 pt-8 border-t border-slate-200/80">
                <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
                  <h3 className="font-heading font-bold text-xl text-navy-900">
                    Relevant Packages
                  </h3>
                  <Link
                    to="/packages"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                  >
                    <span>Compare All Packages</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recommendedPackages.map((pkg) => (
                    <Link
                      key={pkg.slug}
                      to={`/packages/${pkg.slug}`}
                      className="group p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-primary flex items-center justify-between gap-4 transition-all"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {pkg.badge || 'Package'}
                        </span>
                        <div className="font-heading font-bold text-base text-navy-900 group-hover:text-primary transition-colors truncate">
                          {pkg.name}
                        </div>
                        <div className="font-heading font-extrabold text-lg text-navy-900 mt-0.5">
                          {pkg.priceLabel || pkg.priceDisplay}
                        </div>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-primary-light text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ============================================================
          6. FAQs + SINGLE CONSULTATION CTA / ENQUIRY (Side-by-Side!)
         ============================================================ */}
      <section
        id="service-enquiry"
        className="py-10 sm:py-12 lg:py-14 bg-white scroll-mt-24"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Compact FAQ Accordion + Direct Contact */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                  Quick Answers
                </span>
                <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-2xl sm:text-3xl mt-1">
                  Frequently Asked Questions
                </h2>
              </div>

              {faqs && faqs.length > 0 && (
                <div className="border-t border-slate-200/90">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx} className="border-b border-slate-200/90">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full py-3.5 flex items-center justify-between gap-3 text-left"
                        >
                          <span className="font-heading font-bold text-sm sm:text-[15px] text-navy-900">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 flex-shrink-0 transition-transform duration-250 ${
                              isOpen ? 'rotate-180 text-primary' : 'text-slate-400'
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <p className="pb-4 text-xs sm:text-sm text-content-muted leading-relaxed">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <a
                  href={`tel:${settings.phone || BRAND.phone}`}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-light border border-slate-200/80 text-navy-900 font-semibold hover:border-primary/40 transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{settings.phone || BRAND.phone}</span>
                </a>
                <a
                  href={`mailto:${settings.email || BRAND.email}`}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-light border border-slate-200/80 text-navy-900 font-semibold hover:border-primary/40 transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="truncate">{settings.email || BRAND.email}</span>
                </a>
              </div>

              <Link
                to="/contact#location-map"
                className="flex items-start gap-2 text-xs text-content-muted hover:text-primary transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                <span>{displayAddress}</span>
              </Link>
            </div>

            {/* Right: Single Clear WhatsApp Consultation Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-surface-light/70 border border-slate-200/90 p-5 sm:p-6 lg:p-7">
                {submitSuccess ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-navy-900">
                      WhatsApp Enquiry Ready!
                    </h3>
                    <p className="text-xs sm:text-sm text-content-muted max-w-md mx-auto">
                      Your message for <strong>{service.title}</strong> has been prepared for WhatsApp.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      <a
                        href={lastWhatsappUrl || serviceWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs shadow-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>Open WhatsApp Chat</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitSuccess(false)}
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-3.5">
                    <div className="pb-2.5 border-b border-slate-200/80">
                      <h3 className="font-heading font-bold text-lg text-navy-900">
                        Request a Free Consultation
                      </h3>
                      <p className="text-xs text-content-muted mt-0.5">
                        Get a tailored roadmap for {service.title} straight on WhatsApp.
                      </p>
                    </div>

                    {formError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-navy-900 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleFormChange}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-navy-900 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleFormChange}
                          placeholder="rahul@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-navy-900 mb-1">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleFormChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-navy-900 mb-1">
                          Business Name
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleFormChange}
                          placeholder="Your Brand Name"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-navy-900 mb-1">
                        Selected Service
                      </label>
                      <input
                        type="text"
                        name="service"
                        readOnly
                        value={formData.service}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-navy-900 font-semibold text-xs cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-navy-900 mb-1">
                        How can we help? *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={3}
                        value={formData.message}
                        onChange={handleFormChange}
                        placeholder="Share your goals, target city, or timeline..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={submitting}
                      className="w-full justify-center font-bold rounded-full"
                      icon={MessageCircle}
                    >
                      {submitting ? 'Opening WhatsApp...' : 'Send Enquiry on WhatsApp'}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          7. COMPLEMENTARY SERVICES (Compact Strip)
         ============================================================ */}
      {relatedServices.length > 0 && (
        <section className="py-8 sm:py-10 bg-surface-light/60 border-t border-slate-100">
          <div className="site-container">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="font-heading font-bold text-lg sm:text-xl text-navy-900">
                Complementary Services
              </h2>
              <Link to="/services" className="text-xs sm:text-sm font-bold text-primary hover:underline">
                View All Services →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedServices.map((rel) => {
                const RelIcon = getServiceIcon(rel.icon);
                return (
                  <Link
                    key={rel.slug}
                    to={`/services/${rel.slug}`}
                    className="group p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-primary/40 transition-all flex items-start gap-3.5"
                  >
                    <span className="w-10 h-10 rounded-xl bg-primary-light text-primary group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                      <RelIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading font-bold text-sm text-navy-900 group-hover:text-primary transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-content-muted line-clamp-2 mt-1">
                        {rel.shortDescription}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

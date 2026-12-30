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
          1. EDITORIAL HERO WITH SERVICE-SPECIFIC INTERACTIVE 3D VISUAL
         ============================================================ */}
      <section className="relative bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-slate-100 overflow-x-clip">
        <div className="site-container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-content-muted">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
                </span>
                <span>{division.label}</span>
              </div>

              <h1 className="font-heading font-extrabold text-navy-900 tracking-[-0.04em] leading-[1.06] text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-[4rem]">
                <span>{service.title}</span>
                <span className="text-accent-yellow">.</span>
              </h1>

              <p className="text-base sm:text-lg text-content-muted leading-relaxed max-w-xl">
                {service.shortDescription}
              </p>

              {service.highlight && (
                <p className="text-sm font-semibold text-navy-900 border-l-2 border-accent-yellow pl-4 max-w-lg">
                  {service.highlight}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={scrollToEnquiry}
                  className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-bold text-sm sm:text-base transition-all duration-300 shadow-[0_12px_30px_-12px_rgba(7,26,56,0.45)]"
                >
                  <span>Start a Project</span>
                  <span className="w-9 h-9 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                    <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                </button>

                <a
                  href={serviceWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-[#25D366]/50 text-navy-900 hover:text-[#1DA851] text-sm font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
                  <span>WhatsApp Consultation</span>
                </a>
              </div>
            </motion.div>

            {/* Right Interactive 3D Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <ServiceHeroVisual visualType={enhancement.visualType} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. VISUAL STORYTELLING & BUSINESS BENEFITS (Hairline Editorial)
         ============================================================ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                Why It Matters
              </span>
              <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] leading-[1.12] text-3xl sm:text-4xl xl:text-[2.75rem]">
                {enhancement.storyTitle}
              </h2>
              <p className="text-base text-content-muted leading-relaxed">
                {enhancement.storyBody}
              </p>
            </div>

            <div className="lg:col-span-7 border-t border-slate-200/90">
              {enhancement.benefits.map((benefit, idx) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="py-7 sm:py-8 border-b border-slate-200/90 grid grid-cols-1 sm:grid-cols-[72px_1fr] gap-3 sm:gap-6 items-start group"
                >
                  <span className="font-heading font-black text-2xl sm:text-3xl text-slate-200 group-hover:text-primary transition-colors tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-navy-900 group-hover:text-primary transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-content-muted leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. SUB-SERVICES ANIMATED GRID (All Existing Sub-Services Preserved)
         ============================================================ */}
      {subServices.length > 0 && (
        <section className="py-16 sm:py-24 bg-surface-light/60 border-b border-slate-100">
          <div className="site-container">
            <div className="max-w-3xl mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                Capabilities Included
              </span>
              <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-3xl sm:text-4xl lg:text-5xl">
                Everything Inside <span className="text-primary">{service.title.split('&')[0].trim()}</span>
              </h2>
              <p className="text-base text-content-muted">
                Practical modules tailored to your goals—pick exactly what your brand needs now and scale anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {subServices.map((sub, idx) => (
                <motion.div
                  key={sub.slug || sub.name || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/85 hover:border-primary/40 shadow-[0_6px_24px_-12px_rgba(7,26,56,0.08)] hover:shadow-[0_18px_38px_-14px_rgba(8,102,245,0.16)] transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold font-mono text-primary bg-primary-light px-2.5 py-1 rounded-full">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-accent-yellow" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-navy-900 leading-snug">
                      {sub.name}
                    </h3>
                    <p className="text-sm text-content-muted leading-relaxed">
                      {sub.shortDescription}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          4. SCROLL-ANIMATED EXECUTION ROADMAP (GSAP ScrollTrigger)
         ============================================================ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                Execution Process
              </span>
              <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-3xl sm:text-4xl lg:text-5xl">
                How We Deliver <span className="text-primary">Step by Step</span>
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-primary transition-colors group"
            >
              <span>Book a Discovery Call</span>
              <ArrowRight className="w-4 h-4 text-primary transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div ref={roadmapRef} className="relative">
            {/* Horizontal scrubbed progress bar on desktop */}
            <div className="hidden lg:block relative h-[2px] bg-slate-200 rounded-full mb-10">
              <div
                ref={roadmapLineRef}
                className="absolute inset-0 origin-left bg-gradient-to-r from-primary via-cyan-accent to-accent-yellow rounded-full"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
              {enhancement.roadmap.map((item) => (
                <div
                  key={item.step}
                  data-roadmap-step
                  className="pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-200 space-y-3"
                >
                  <span className="font-heading font-black text-4xl text-primary/90 tabular-nums block">
                    {item.step}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-navy-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-content-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. REAL CLIENT WORK & CASE STUDIES (Strictly Verified Projects)
         ============================================================ */}
      {relatedProjects.length > 0 && (
        <section className="py-16 sm:py-24 bg-surface-light/60 border-b border-slate-100">
          <div className="site-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div className="space-y-2.5 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                  Real Client Work
                </span>
                <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-3xl sm:text-4xl">
                  Active Brand Engagements
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                <span>View Full Portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_6px_24px_-12px_rgba(7,26,56,0.08)] hover:shadow-[0_18px_36px_-14px_rgba(7,26,56,0.14)] transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-surface-light border border-slate-200 p-1.5 flex items-center justify-center flex-shrink-0">
                        <img
                          src={project.logo}
                          alt={project.client}
                          className="w-full h-full object-contain rounded-xl"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-heading font-bold text-base text-navy-900 truncate">
                          {project.client}
                        </h3>
                        <p className="text-xs text-content-muted truncate">
                          {project.industry}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-content-muted leading-relaxed">
                      {project.overview}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.services.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-surface-light border border-slate-200/80 text-[11px] font-semibold text-navy-900"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    {project.instagramUrl ? (
                      <a
                        href={project.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                      >
                        <span>View Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : project.googleBusinessUrl ? (
                      <a
                        href={project.googleBusinessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                      >
                        <span>Google Business Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        to="/portfolio"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                      >
                        <span>Explore Project</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    <span className="text-[11px] font-medium text-slate-400">
                      {project.location.split(',')[0]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          6. RECOMMENDED PACKAGES (Approved Real Pricing Only)
         ============================================================ */}
      {recommendedPackages.length > 0 && (
        <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
          <div className="site-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div className="space-y-2.5 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                  Transparent Pricing
                </span>
                <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-3xl sm:text-4xl">
                  Relevant Growth Packages
                </h2>
              </div>
              <Link
                to="/packages"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                <span>Compare All Packages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedPackages.map((pkg) => (
                <Link
                  key={pkg.slug}
                  to={`/packages/${pkg.slug}`}
                  className="group p-7 rounded-3xl bg-white border border-slate-200/90 hover:border-primary shadow-[0_6px_24px_-12px_rgba(7,26,56,0.08)] hover:shadow-[0_20px_42px_-14px_rgba(8,102,245,0.18)] transition-all flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-primary bg-primary-light px-3 py-1 rounded-full">
                      {pkg.badge || 'Package'}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-navy-900 group-hover:text-primary transition-colors">
                      {pkg.name}
                    </h3>
                    <div className="font-heading font-extrabold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                      {pkg.priceLabel || pkg.priceDisplay}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-primary">
                    <span>View Deliverables</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          7. FREQUENTLY ASKED QUESTIONS (Smooth Framer Motion Accordion)
         ============================================================ */}
      {faqs && faqs.length > 0 && (
        <section className="py-16 sm:py-24 bg-surface-light/60 border-b border-slate-100">
          <div className="site-container max-w-4xl">
            <div className="text-center mb-12 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                Common Questions
              </span>
              <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] text-3xl sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="border-t border-slate-200/90">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="border-b border-slate-200/90">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-heading font-bold text-base sm:text-lg text-navy-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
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
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-[15px] text-content-muted leading-relaxed max-w-3xl">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================
          8. CONSULTATION CTA & PRESERVED WHATSAPP ENQUIRY FORM
         ============================================================ */}
      <section
        id="service-enquiry"
        className="py-16 sm:py-24 bg-white scroll-mt-24"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Direct Contact Block */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary block">
                Start a Conversation
              </span>
              <h2 className="font-heading font-extrabold text-navy-900 tracking-[-0.03em] leading-[1.1] text-3xl sm:text-4xl">
                Ready to Grow with{' '}
                <span className="text-primary">{service.title.split('&')[0].trim()}</span>
                <span className="text-accent-yellow">?</span>
              </h2>
              <p className="text-base text-content-muted leading-relaxed">
                Share your goals and we&apos;ll send back a clear, practical roadmap—no pressure, no corporate fluff.
              </p>

              <div className="pt-2 space-y-3.5 text-sm">
                <a
                  href={serviceWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#1DA851] font-semibold hover:underline"
                >
                  <span className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
                  </span>
                  <span>Chat on WhatsApp ({settings.phone || BRAND.phone})</span>
                </a>
                <a
                  href={`tel:${settings.phone || BRAND.phone}`}
                  className="flex items-center gap-3 text-navy-900 font-medium hover:text-primary transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-primary" />
                  </span>
                  <span>{settings.phone || BRAND.phone}</span>
                </a>
                <a
                  href={`mailto:${settings.email || BRAND.email}`}
                  className="flex items-center gap-3 text-navy-900 font-medium hover:text-primary transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-primary" />
                  </span>
                  <span>{settings.email || BRAND.email}</span>
                </a>
                <Link
                  to="/contact#location-map"
                  className="flex items-start gap-3 text-content-muted hover:text-primary transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-primary" />
                  </span>
                  <span className="leading-snug pt-2 text-[13px]">{displayAddress}</span>
                </Link>
              </div>
            </div>

            {/* Right WhatsApp-Connected Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-surface-light/70 border border-slate-200/90 p-6 sm:p-8 lg:p-10">
                {submitSuccess ? (
                  <div className="py-10 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-navy-900">
                      WhatsApp Enquiry Ready!
                    </h3>
                    <p className="text-sm text-content-muted max-w-md mx-auto">
                      Your message for <strong>{service.title}</strong> has been prepared for WhatsApp. If it didn&apos;t open automatically, tap below.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                      <a
                        href={lastWhatsappUrl || serviceWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-sm transition-colors"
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
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <h3 className="font-heading font-bold text-xl text-navy-900 pb-3 border-b border-slate-200/80">
                      Request a Free Consultation
                    </h3>

                    {formError && (
                      <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-navy-900 mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleFormChange}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-navy-900 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleFormChange}
                          placeholder="rahul@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-navy-900 mb-1.5">
                          Phone / WhatsApp Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleFormChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-navy-900 mb-1.5">
                          Business Name (Optional)
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleFormChange}
                          placeholder="e.g. Your Brand Name"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-navy-900 mb-1.5">
                        Selected Service
                      </label>
                      <input
                        type="text"
                        name="service"
                        readOnly
                        value={formData.service}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-navy-900 font-semibold text-sm cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-navy-900 mb-1.5">
                        How can we help your business? *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleFormChange}
                        placeholder="Tell us about your brand goals, target city, or timeline..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                      />
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={submitting}
                        className="w-full justify-center font-bold rounded-full"
                        icon={MessageCircle}
                      >
                        {submitting ? 'Opening WhatsApp...' : 'Send Enquiry on WhatsApp'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          9. COMPLEMENTARY SERVICES
         ============================================================ */}
      {relatedServices.length > 0 && (
        <section className="py-14 sm:py-20 bg-surface-light/60 border-t border-slate-100">
          <div className="site-container">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy-900">
                Complementary Services
              </h2>
              <Link to="/services" className="text-sm font-bold text-primary hover:underline">
                View All Services →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => {
                const RelIcon = getServiceIcon(rel.icon);
                return (
                  <Link
                    key={rel.slug}
                    to={`/services/${rel.slug}`}
                    className="group p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 hover:border-primary/40 shadow-[0_6px_24px_-12px_rgba(7,26,56,0.08)] hover:shadow-[0_18px_36px_-14px_rgba(8,102,245,0.14)] transition-all flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <span className="w-11 h-11 rounded-2xl bg-primary-light text-primary group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center">
                        <RelIcon className="w-5 h-5" />
                      </span>
                      <h3 className="font-heading font-bold text-lg text-navy-900 group-hover:text-primary transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-sm text-content-muted line-clamp-2 leading-relaxed">
                        {rel.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-primary pt-3 border-t border-slate-100">
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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

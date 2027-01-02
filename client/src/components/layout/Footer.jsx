import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  Heart,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedInIcon } from '../common/SocialIcons';
import Logo from '../common/Logo';
import { BRAND } from '../../utils/brandConstants';
import { CLIENT_BRANDS } from '../../utils/clientsData';
import { useSiteSettings } from '../../context/SiteSettingsContext';
import { lazyWithRetry } from '../../utils/lazyWithRetry';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Three.js 3D sculpture so initial page LCP stays lightweight
const FooterInfinity3D = lazyWithRetry(() => import('./FooterInfinity3D'));

const WORDMARK_DIGI = 'DigiBuddy'.split('');
const WORDMARK_4U = '4U'.split('');

export default function Footer() {
  const { settings } = useSiteSettings();
  const currentYear = new Date().getFullYear();

  const footerRef = useRef(null);
  const heroTextRef = useRef(null);
  const magneticBtnRef = useRef(null);
  const magneticInnerRef = useRef(null);
  const wordmarkRef = useRef(null);
  const scrollStateRef = useRef({ progress: 0 });
  const [shouldLoad3D, setShouldLoad3D] = useState(false);

  const rawAddress = (settings.address || '').trim();
  const displayAddress =
    rawAddress && rawAddress.toLowerCase() !== 'india' ? rawAddress : BRAND.address;

  // Trigger lazy Three.js load shortly before the user reaches the footer
  useEffect(() => {
    const el = footerRef.current;
    if (!el || shouldLoad3D) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad3D(true);
          io.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shouldLoad3D]);

  // GSAP ScrollTrigger choreography + scroll state feed for the 3D sculpture
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Smooth scroll progress fed into Three.js sculpture without React re-renders
      ScrollTrigger.create({
        trigger: footer,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          scrollStateRef.current.progress = self.progress;
        },
      });

      // Staggered entrance for the left hero typography block
      const heroItems = heroTextRef.current?.querySelectorAll('[data-footer-hero]');
      if (heroItems?.length) {
        gsap.fromTo(
          heroItems,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: heroTextRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      // Oversized bottom wordmark staggered letter reveal
      const letters = wordmarkRef.current?.querySelectorAll('[data-wordmark-char]');
      if (letters?.length) {
        gsap.fromTo(
          letters,
          { yPercent: 108, opacity: 0.001 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.04,
            ease: 'power4.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: wordmarkRef.current,
              start: 'top 95%',
              once: true,
            },
          }
        );
      }

      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => cancelAnimationFrame(rafId);
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      scrollStateRef.current.progress = 0.5;
    });

    return () => mm.revert();
  }, []);

  // Magnetic "Start a Project" button interaction
  useEffect(() => {
    const btn = magneticBtnRef.current;
    const inner = magneticInnerRef.current;
    if (!btn || !inner) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: fine)').matches;

    if (prefersReducedMotion || !hasFinePointer) return;

    const btnX = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
    const btnY = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
    const innerX = gsap.quickTo(inner, 'x', { duration: 0.35, ease: 'power3.out' });
    const innerY = gsap.quickTo(inner, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      btnX(relX * 0.28);
      btnY(relY * 0.28);
      innerX(relX * 0.14);
      innerY(relY * 0.14);
    };

    const onLeave = () => {
      btnX(0);
      btnY(0);
      innerX(0);
      innerY(0);
    };

    btn.addEventListener('pointermove', onMove);
    btn.addEventListener('pointerleave', onLeave);

    return () => {
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-white text-slate-600 border-t border-slate-200/80 overflow-x-clip"
    >
      {/* Subtle pure-white gallery aura behind the 3D sculpture (minimal, airy) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[34rem] h-[34rem] rounded-full bg-primary/[0.035] blur-3xl -translate-y-1/4 translate-x-1/4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-1/4 w-[20rem] h-[20rem] rounded-full bg-accent-yellow/[0.06] blur-3xl"
      />

      <div className="site-container relative z-10">
        {/* 1. ASYMMETRIC HERO BAND — Bold Left Typography + Right Interactive 3D Infinity Sculpture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-10 items-center py-10 sm:py-12 lg:py-14 border-b border-slate-200/80">
          {/* Left Column — Editorial Headline & Magnetic CTA */}
          <div ref={heroTextRef} className="lg:col-span-6 space-y-6 sm:space-y-7">
            <div
              data-footer-hero
              className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary"
            >
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="w-1.5 h-1.5 rounded-full bg-accent-yellow" />
              </span>
              <span>Unlimited Digital Growth</span>
            </div>

            <h2
              data-footer-hero
              className="font-heading font-extrabold text-navy-900 tracking-[-0.04em] leading-[1.03] text-4xl sm:text-5xl md:text-[3.35rem] lg:text-[3.5rem] xl:text-[4.25rem]"
            >
              <span className="block">Let&apos;s Build</span>
              <span className="block">Something</span>
              <span className="block text-primary">
                Extraordinary<span className="text-accent-yellow">.</span>
              </span>
            </h2>

            <p
              data-footer-hero
              className="text-base sm:text-[17px] text-content-muted leading-relaxed max-w-md"
            >
              {settings.footerBio ||
                'DigiBuddy4U is your full-service digital growth and technology partner. We empower modern businesses through strategic marketing, viral-ready video reels, performance ads, custom websites, and tailored software solutions.'}
            </p>

            {/* Magnetic Start a Project CTA + WhatsApp */}
            <div
              data-footer-hero
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                ref={magneticBtnRef}
                to="/contact"
                className="group relative inline-flex items-center gap-3.5 pl-7 pr-3 py-3 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-bold text-sm sm:text-base shadow-[0_14px_34px_-12px_rgba(7,26,56,0.45)] hover:shadow-[0_18px_40px_-10px_rgba(8,102,245,0.5)] transition-colors duration-300 will-change-transform"
              >
                <span
                  ref={magneticInnerRef}
                  className="inline-flex items-center gap-3.5 will-change-transform"
                >
                  <span>Start a Project</span>
                  <span className="w-10 h-10 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg] group-hover:scale-105">
                    <ArrowRight className="w-5 h-5" strokeWidth={2.4} />
                  </span>
                </span>
              </Link>

              <a
                href={settings.whatsappUrl || BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-[#25D366]/50 text-navy-900 hover:text-[#1DA851] text-sm font-semibold transition-all duration-300 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-current" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Right Column — Large Interactive 3D Infinity Sculpture */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="w-full h-[250px] sm:h-[300px] md:h-[330px] lg:h-[360px] xl:h-[390px] relative">
              {shouldLoad3D ? (
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-28 h-14 rounded-full bg-primary/5 animate-pulse" />
                    </div>
                  }
                >
                  <FooterInfinity3D scrollStateRef={scrollStateRef} />
                </Suspense>
              ) : (
                <div className="w-full h-full" aria-hidden="true" />
              )}
            </div>
          </div>
        </div>

        {/* 2. EDITORIAL DIRECTORY — Preserves All Contact Details, Nav, Services, Socials & Client Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-7 xl:gap-10 py-8 sm:py-10 lg:py-12 border-b border-slate-200/80">
          {/* Brand Contact & Socials */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Logo variant="dark" showTagline={true} size="md" />

            <div className="flex flex-col gap-2.5 text-sm pt-1">
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-2.5 text-slate-700 hover:text-primary transition-colors font-medium w-fit"
              >
                <span className="w-8 h-8 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span className="break-all">{settings.email}</span>
              </a>

              <a
                href={`tel:${settings.phone}`}
                className="inline-flex items-center gap-2.5 text-slate-700 hover:text-primary transition-colors font-medium w-fit"
              >
                <span className="w-8 h-8 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center text-navy-900 flex-shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span>{settings.phone}</span>
              </a>

              <a
                href={settings.whatsappUrl || BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#1DA851] hover:underline transition-colors font-medium w-fit"
              >
                <span className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-[#25D366] flex-shrink-0">
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                </span>
                <span>Chat on WhatsApp ({settings.phone})</span>
              </a>

              <Link
                to="/contact#location-map"
                className="inline-flex items-start gap-2.5 text-slate-600 hover:text-primary transition-colors font-medium max-w-xs"
              >
                <span className="w-8 h-8 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="leading-snug text-xs sm:text-[13px] pt-1">
                  {displayAddress}
                </span>
              </Link>
            </div>

            {/* Social Media Channels */}
            <div className="pt-1">
              <span className="text-[11px] font-bold text-navy-900 uppercase tracking-[0.16em] block mb-2.5">
                Follow DigiBuddy4U
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={settings.socials?.instagram || BRAND.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow DigiBuddy4U on Instagram"
                  title="Follow us on Instagram"
                  className="w-9 h-9 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center text-slate-700 hover:text-pink-600 hover:border-pink-300 hover:bg-pink-50 transition-all group"
                >
                  <InstagramIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href={settings.socials?.facebook || BRAND.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow DigiBuddy4U on Facebook"
                  title="Connect on Facebook"
                  className="w-9 h-9 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#1877F2] hover:border-blue-300 hover:bg-blue-50 transition-all group"
                >
                  <FacebookIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href={settings.socials?.linkedin || BRAND.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with DigiBuddy4U on LinkedIn"
                  title="Connect on LinkedIn"
                  className="w-9 h-9 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#0A66C2] hover:border-sky-300 hover:bg-sky-50 transition-all group"
                >
                  <LinkedInIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href={settings.whatsappUrl || BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Direct WhatsApp message"
                  title="WhatsApp Us"
                  className="w-9 h-9 rounded-full bg-surface-light border border-slate-200 flex items-center justify-center text-[#25D366] hover:border-emerald-300 hover:bg-emerald-50 transition-all group"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform fill-current" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading font-bold text-navy-900 text-[11px] tracking-[0.18em] uppercase">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-600 hover:text-primary transition-colors font-medium">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 hover:text-primary transition-colors font-medium">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-primary transition-colors font-medium">
                  Services (All 14)
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-slate-600 hover:text-primary transition-colors font-medium">
                  Packages &amp; Pricing
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-slate-600 hover:text-primary transition-colors font-medium">
                  Client Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-600 hover:text-primary transition-colors font-medium">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-slate-600 hover:text-primary transition-colors font-medium">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Digital Marketing Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading font-bold text-primary text-[11px] tracking-[0.18em] uppercase">
              Digital Marketing
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/services/social-media-marketing" className="hover:text-primary transition-colors font-medium">
                  Social Media Marketing (SMM)
                </Link>
              </li>
              <li>
                <Link to="/services/performance-marketing" className="hover:text-primary transition-colors font-medium">
                  Performance Marketing &amp; Paid Ads
                </Link>
              </li>
              <li>
                <Link to="/services/branding-creative-design" className="hover:text-primary transition-colors font-medium">
                  Branding &amp; Creative Design
                </Link>
              </li>
              <li>
                <Link to="/services/video-production-content-creation" className="hover:text-primary transition-colors font-medium">
                  Reels &amp; Video Production
                </Link>
              </li>
            </ul>
          </div>

          {/* IT & Software Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading font-bold text-navy-900 text-[11px] tracking-[0.18em] uppercase">
              IT &amp; Software
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/services/website-development" className="hover:text-primary transition-colors font-medium">
                  Website Design &amp; Development
                </Link>
              </li>
              <li>
                <Link to="/services/web-application-development" className="hover:text-primary transition-colors font-medium">
                  Custom Web Applications
                </Link>
              </li>
              <li>
                <Link to="/services/mobile-app-development" className="hover:text-primary transition-colors font-medium">
                  Mobile Apps (Android &amp; Flutter)
                </Link>
              </li>
              <li>
                <Link to="/services/custom-software-development" className="hover:text-primary transition-colors font-medium">
                  Custom ERP &amp; Software
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Showcase */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading font-bold text-navy-900 text-[11px] tracking-[0.18em] uppercase">
              Verified Brands
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strategic video editing, content writing, social media management &amp; brand growth for UAE &amp; India businesses.
            </p>
            <div className="flex items-center flex-wrap gap-1.5 pt-0.5">
              {CLIENT_BRANDS.map((client) => (
                <div
                  key={client.id}
                  title={client.name}
                  className="w-8 h-8 rounded-full bg-surface-light p-1 border border-slate-200 flex items-center justify-center flex-shrink-0"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    width={24}
                    height={24}
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              ))}
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <span>Explore Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#25D366] flex-shrink-0" />
              <span>Verified Deliverables</span>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM META BAR + ANIMATED BACK TO TOP BUTTON */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-center sm:text-left">
            <p>
              &copy; {currentYear} {BRAND.name}. All rights reserved. {BRAND.tagline}.
            </p>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              Built with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for brand growth
            </span>
          </div>

          <div className="flex items-center gap-5 sm:gap-6">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors font-medium">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-primary transition-colors font-medium">
              Support &amp; Contact
            </Link>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-full bg-surface-light hover:bg-navy-900 border border-slate-200 hover:border-navy-900 text-navy-900 hover:text-white font-semibold transition-all duration-300"
            >
              <span>Back to Top</span>
              <span className="w-7 h-7 rounded-full bg-white group-hover:bg-accent-yellow text-navy-900 flex items-center justify-center transition-all duration-300 shadow-2xs group-hover:-translate-y-0.5">
                <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. OVERSIZED DISPLAY WORDMARK WITH SCROLL-TRIGGERED REVEAL */}
      <div
        ref={wordmarkRef}
        className="w-full overflow-hidden pt-1 pb-3 sm:pb-4 lg:pb-5 select-none px-2 sm:px-4"
        aria-hidden="true"
      >
        <div
          className="font-heading font-black tracking-[-0.055em] leading-[0.86] text-center whitespace-nowrap flex items-baseline justify-center"
          style={{ fontSize: 'clamp(2.8rem, 11.2vw, 10.5rem)' }}
        >
          {WORDMARK_DIGI.map((char, idx) => (
            <span
              key={`digi-${idx}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <span
                data-wordmark-char
                className="inline-block text-navy-900 will-change-transform"
              >
                {char}
              </span>
            </span>
          ))}
          {WORDMARK_4U.map((char, idx) => (
            <span
              key={`u-${idx}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <span
                data-wordmark-char
                className="inline-block text-primary will-change-transform"
              >
                {char}
              </span>
            </span>
          ))}
          <span className="inline-block overflow-hidden align-bottom">
            <span
              data-wordmark-char
              className="inline-block text-accent-yellow will-change-transform"
            >
              .
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}

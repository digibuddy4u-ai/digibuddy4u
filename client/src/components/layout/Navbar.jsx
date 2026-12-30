import React, { useState, useEffect, useRef, useMemo } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  TrendingUp,
  Code2,
  Share2,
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
  Sparkles,
  Home,
  Calendar,
  Phone,
  CheckCircle2,
  Target,
} from 'lucide-react';
import Logo from '../common/Logo';
import { BRAND, NAV_LINKS } from '../../utils/brandConstants';
import { FALLBACK_SERVICES } from '../../utils/servicesCatalog';
import { groupServicesByDivision } from '../../utils/serviceEnhancements';
import { api } from '../../utils/api';
import { useSiteSettings } from '../../context/SiteSettingsContext';
import { useAddonCart } from '../../context/AddonCartContext';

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
};

function getServiceIcon(iconName) {
  return ICON_MAP[iconName] || Layers;
}

const DIVISION_ACCENT = {
  blue: {
    dot: 'bg-primary',
    label: 'text-primary',
    iconBg: 'bg-primary-light text-primary group-hover:bg-primary group-hover:text-white',
    hoverRow: 'hover:bg-primary-light/55',
    border: 'border-primary/15',
  },
  yellow: {
    dot: 'bg-accent-yellow',
    label: 'text-navy-900',
    iconBg: 'bg-accent-yellow/15 text-navy-900 group-hover:bg-accent-yellow group-hover:text-navy-950',
    hoverRow: 'hover:bg-accent-yellow/10',
    border: 'border-accent-yellow/30',
  },
  cyan: {
    dot: 'bg-cyan-accent',
    label: 'text-cyan-hover',
    iconBg: 'bg-cyan-light text-navy-900 group-hover:bg-cyan-accent group-hover:text-navy-950',
    hoverRow: 'hover:bg-cyan-light/55',
    border: 'border-cyan-accent/30',
  },
};

export default function Navbar() {
  const { settings } = useSiteSettings();
  const location = useLocation();
  const { totalCount, openDrawer } = useAddonCart();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileDivisionOpen, setMobileDivisionOpen] = useState('digital-marketing');
  const [servicesData, setServicesData] = useState([]);

  const closeTimerRef = useRef(null);
  const headerRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setMegaOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname, location.search]);

  // Subtle elevation on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fetch live services while seamlessly falling back to complete catalog
  useEffect(() => {
    let mounted = true;
    async function fetchServices() {
      try {
        const res = await api.get('/services');
        if (mounted && res.success && Array.isArray(res.data) && res.data.length > 0) {
          setServicesData(res.data);
        }
      } catch {
        // Silent fallback to local catalog
      }
    }
    fetchServices();
    return () => {
      mounted = false;
    };
  }, []);

  // Close mega menu on Escape or outside click
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setIsOpen(false);
      }
    };
    const onOutsideClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onOutsideClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onOutsideClick);
    };
  }, []);

  // Cleanup hover close timer
  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  const activeServices = servicesData.length > 0 ? servicesData : FALLBACK_SERVICES;
  const divisionGroups = useMemo(
    () => groupServicesByDivision(activeServices),
    [activeServices]
  );

  const openMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setMegaOpen(true);
  };

  const scheduleMegaClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setMegaOpen(false), 240);
  };

  const isLinkActive = (link) => {
    if (link.dropdownType === 'services') {
      return location.pathname.startsWith('/services') || megaOpen;
    }
    if (link.path === '/') return location.pathname === '/';
    return location.pathname.startsWith(link.path);
  };

  return (
    <>
      <header
        ref={headerRef}
        aria-label="Site Header"
        className="sticky top-2.5 sm:top-4 z-50 w-full px-3 sm:px-5 lg:px-6 pointer-events-none"
      >
        <div className="max-w-[1380px] mx-auto relative pointer-events-auto">
          {/* Clean Floating White Navigation Capsule */}
          <div
            className={`rounded-full bg-white transition-all duration-300 flex items-center justify-between gap-3 px-4 sm:px-5 lg:px-6 ${
              isScrolled
                ? 'bg-white/95 backdrop-blur-xl py-2 sm:py-2.5 border border-slate-200/90 shadow-[0_14px_38px_-12px_rgba(7,26,56,0.14)]'
                : 'bg-white/90 backdrop-blur-lg py-2.5 sm:py-3 border border-slate-200/75 shadow-[0_8px_28px_-10px_rgba(7,26,56,0.08)]'
            }`}
          >
            {/* Brand Logo */}
            <div className="flex items-center flex-shrink-0">
              <Logo variant="dark" showTagline={false} size="sm" />
            </div>

            {/* Desktop Clean Typography Navigation (No unnecessary icons!) */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-1 xl:gap-1.5"
            >
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link);

                if (link.dropdownType === 'services') {
                  return (
                    <div
                      key={link.name}
                      onMouseEnter={openMega}
                      onMouseLeave={scheduleMegaClose}
                      className="relative"
                    >
                      <button
                        type="button"
                        onClick={() => setMegaOpen((prev) => !prev)}
                        aria-expanded={megaOpen}
                        aria-haspopup="true"
                        aria-controls="services-mega-menu"
                        className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13.5px] xl:text-sm font-semibold transition-colors duration-200 ${
                          active
                            ? 'text-primary'
                            : 'text-navy-900/80 hover:text-navy-950'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="nav-active-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-0 rounded-full bg-primary-light -z-10"
                          />
                        )}
                        <span>Services</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            megaOpen ? 'rotate-180 text-primary' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === '/'}
                    onMouseEnter={scheduleMegaClose}
                    className={`relative inline-flex items-center px-4 py-2 rounded-full text-[13.5px] xl:text-sm font-semibold transition-colors duration-200 ${
                      active
                        ? 'text-primary'
                        : 'text-navy-900/80 hover:text-navy-950'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-primary-light -z-10"
                      />
                    )}
                    <span>{link.name}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Right Actions — Modern "Let's Talk" CTA */}
            <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
              {totalCount > 0 && (
                <button
                  type="button"
                  onClick={openDrawer}
                  aria-label="View shortlisted add-ons"
                  title="View Shortlisted Add-Ons"
                  className="relative w-10 h-10 rounded-full bg-surface-light hover:bg-primary-light border border-slate-200 text-navy-900 hover:text-primary transition-colors flex items-center justify-center"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] h-[18px] rounded-full bg-accent-yellow text-navy-950 text-[10px] font-extrabold flex items-center justify-center shadow-xs">
                    {totalCount}
                  </span>
                </button>
              )}

              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-bold text-sm transition-all duration-300 shadow-[0_8px_20px_-8px_rgba(7,26,56,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(8,102,245,0.5)]"
              >
                <span>Let&apos;s Talk</span>
                <span className="w-7 h-7 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-45deg]">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
                </span>
              </Link>
            </div>

            {/* Mobile Top Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              {totalCount > 0 && (
                <button
                  type="button"
                  onClick={openDrawer}
                  aria-label="View shortlisted add-ons"
                  className="relative w-9 h-9 rounded-full bg-primary-light text-primary flex items-center justify-center"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] rounded-full bg-accent-yellow text-navy-950 text-[10px] font-extrabold flex items-center justify-center">
                    {totalCount}
                  </span>
                </button>
              )}

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 pl-3.5 pr-1.5 py-1.5 rounded-full bg-navy-900 text-white font-heading font-bold text-xs"
              >
                <span>Let&apos;s Talk</span>
                <span className="w-5 h-5 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                className="w-9 h-9 rounded-full bg-surface-light border border-slate-200 text-navy-900 flex items-center justify-center hover:bg-slate-100 transition-colors"
              >
                {isOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* ==========================================================
              WIDE CENTERED 3-DIVISION MEGA MENU (Flex-centered, Zero Transform Conflict)
             ========================================================== */}
          <AnimatePresence>
            {megaOpen && (
              <div
                id="services-mega-menu"
                role="region"
                aria-label="Services Mega Menu"
                className="hidden lg:flex justify-center absolute left-0 right-0 top-full z-50 pointer-events-none"
              >
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleMegaClose}
                  className="w-full max-w-[1300px] pt-3 px-2 xl:px-4 pointer-events-auto"
                >
                  <div className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_28px_70px_-18px_rgba(7,26,56,0.18)] overflow-hidden">
                    {/* 3 Balanced Open Columns — Full Official Service Names, Zero Truncation */}
                    <div className="grid grid-cols-3 divide-x divide-slate-100 px-6 lg:px-7 xl:px-9 py-7 xl:py-8">
                      {divisionGroups.map((group, groupIdx) => {
                        const theme = DIVISION_ACCENT[group.accent] || DIVISION_ACCENT.blue;

                        return (
                          <div
                            key={group.id}
                            className={`min-w-0 ${
                              groupIdx === 0
                                ? 'pr-5 lg:pr-6 xl:pr-8'
                                : groupIdx === 1
                                ? 'px-5 lg:px-6 xl:px-8'
                                : 'pl-5 lg:pl-6 xl:pl-8'
                            }`}
                          >
                            {/* Clean Division Header */}
                            <div className="flex items-center gap-2.5 pb-3.5 mb-3.5 border-b border-slate-100">
                              <span
                                className={`w-2 h-2 rounded-full flex-shrink-0 ${theme.dot}`}
                                aria-hidden="true"
                              />
                              <span className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-navy-900">
                                {group.label}
                              </span>
                            </div>

                            {/* All Service Links Displayed Directly With Full Names */}
                            <ul className="m-0 p-0 list-none space-y-1">
                              {group.services.map((svc, idx) => {
                                const Icon = getServiceIcon(svc.icon);
                                const isCurrent = location.pathname === `/services/${svc.slug}`;
                                return (
                                  <motion.li
                                    key={svc.slug}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                      duration: 0.18,
                                      delay: 0.02 + groupIdx * 0.03 + idx * 0.015,
                                      ease: 'easeOut',
                                    }}
                                  >
                                    <Link
                                      to={`/services/${svc.slug}`}
                                      onClick={() => setMegaOpen(false)}
                                      className={`group flex items-center gap-3 px-2.5 py-2 rounded-xl transition-all duration-200 hover:bg-primary-light/70 ${
                                        isCurrent ? 'bg-primary-light/80' : ''
                                      }`}
                                    >
                                      <span
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                                          isCurrent
                                            ? 'bg-primary text-white'
                                            : 'bg-primary-light/75 text-primary group-hover:bg-primary group-hover:text-white'
                                        }`}
                                      >
                                        <Icon className="w-4 h-4" />
                                      </span>
                                      <span
                                        className={`flex-1 min-w-0 text-[13.5px] font-semibold leading-snug whitespace-normal break-words transition-colors ${
                                          isCurrent
                                            ? 'text-primary'
                                            : 'text-navy-900 group-hover:text-primary'
                                        }`}
                                      >
                                        {svc.title}
                                      </span>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 flex-shrink-0" />
                                    </Link>
                                  </motion.li>
                                );
                              })}
                            </ul>
                          </div>
                        );
                      })}
                    </div>

                    {/* Clean Mega-Menu Footer Strip */}
                    <div className="bg-surface-light/80 border-t border-slate-100 px-6 lg:px-7 xl:px-9 py-4 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
                        <Link
                          to="/services"
                          onClick={() => setMegaOpen(false)}
                          className="inline-flex items-center gap-1.5 text-navy-900 hover:text-primary transition-colors group"
                        >
                          <span>Explore All {activeServices.length} Services</span>
                          <ArrowRight className="w-3.5 h-3.5 text-primary transition-transform group-hover:translate-x-1" />
                        </Link>
                        <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden="true" />
                        <Link
                          to="/packages"
                          onClick={() => setMegaOpen(false)}
                          className="text-slate-600 hover:text-primary transition-colors"
                        >
                          View Packages &amp; Pricing
                        </Link>
                        <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden="true" />
                        <Link
                          to="/portfolio"
                          onClick={() => setMegaOpen(false)}
                          className="text-slate-600 hover:text-primary transition-colors"
                        >
                          Real Client Work
                        </Link>
                      </div>

                      <a
                        href={settings.whatsappUrl || BRAND.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#1DA851] hover:text-[#15803D] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                        <span>Need advice? Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* ==========================================================
              MOBILE FLOATING DRAWER (Expandable Category Accordions)
             ========================================================== */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="lg:hidden absolute top-[calc(100%+10px)] inset-x-0 rounded-3xl bg-white border border-slate-200/90 shadow-2xl p-5 max-h-[76vh] overflow-y-auto"
              >
                <div className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    if (link.dropdownType === 'services') {
                      return (
                        <div key={link.name} className="border-y border-slate-100 py-1 my-1">
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            aria-expanded={mobileServicesOpen}
                            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[15px] font-semibold text-navy-900 hover:bg-surface-light"
                          >
                            <span>Services</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                mobileServicesOpen ? 'rotate-180 text-primary' : 'text-slate-400'
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {mobileServicesOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.24, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                <div className="px-1 pb-3 pt-1.5 space-y-2">
                                  {divisionGroups.map((group) => {
                                    const theme = DIVISION_ACCENT[group.accent] || DIVISION_ACCENT.blue;
                                    const isDivOpen = mobileDivisionOpen === group.id;
                                    return (
                                      <div
                                        key={group.id}
                                        className="rounded-2xl border border-slate-200/80 bg-surface-light/50 overflow-hidden"
                                      >
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setMobileDivisionOpen(isDivOpen ? null : group.id)
                                          }
                                          aria-expanded={isDivOpen}
                                          className="w-full flex items-center justify-between px-3.5 py-2.5 text-left"
                                        >
                                          <span className="flex items-center gap-2">
                                            <span className={`w-2 h-2 rounded-full ${theme.dot}`} />
                                            <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                                              {group.label}
                                            </span>
                                          </span>
                                          <ChevronDown
                                            className={`w-4 h-4 transition-transform duration-200 ${
                                              isDivOpen ? 'rotate-180 text-primary' : 'text-slate-400'
                                            }`}
                                          />
                                        </button>

                                        <AnimatePresence initial={false}>
                                          {isDivOpen && (
                                            <motion.div
                                              initial={{ height: 0, opacity: 0 }}
                                              animate={{ height: 'auto', opacity: 1 }}
                                              exit={{ height: 0, opacity: 0 }}
                                              transition={{ duration: 0.2, ease: 'easeOut' }}
                                              className="overflow-hidden"
                                            >
                                              <div className="bg-white border-t border-slate-100 p-2 space-y-0.5">
                                                {group.services.map((svc) => {
                                                  const Icon = getServiceIcon(svc.icon);
                                                  return (
                                                    <Link
                                                      key={svc.slug}
                                                      to={`/services/${svc.slug}`}
                                                      onClick={() => setIsOpen(false)}
                                                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13.5px] font-medium text-navy-900 hover:bg-primary-light/70 hover:text-primary transition-colors"
                                                    >
                                                      <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                                                      <span className="leading-snug whitespace-normal break-words">
                                                        {svc.title}
                                                      </span>
                                                    </Link>
                                                  );
                                                })}
                                              </div>
                                            </motion.div>
                                          )}
                                        </AnimatePresence>
                                      </div>
                                    );
                                  })}

                                  <Link
                                    to="/services"
                                    onClick={() => setIsOpen(false)}
                                    className="inline-flex items-center gap-1.5 px-2.5 pt-1 text-xs font-bold text-primary"
                                  >
                                    <span>View All {activeServices.length} Services</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </Link>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    const active = isLinkActive(link);
                    return (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === '/'}
                        onClick={() => setIsOpen(false)}
                        className={`block px-3 py-2.5 rounded-xl text-[15px] font-semibold transition-colors ${
                          active
                            ? 'bg-primary-light text-primary'
                            : 'text-navy-900 hover:bg-surface-light'
                        }`}
                      >
                        {link.name}
                      </NavLink>
                    );
                  })}
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col gap-2.5">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-navy-900 text-white font-heading font-bold text-sm"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4 text-accent-yellow" />
                  </Link>
                  <a
                    href={settings.whatsappUrl || BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#25D366]/10 text-[#1DA851] font-semibold text-sm border border-[#25D366]/25"
                  >
                    <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Compact Mobile Bottom Dock (Preserves thumb-friendly quick navigation) */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-50 lg:hidden max-w-[calc(100vw-20px)]"
      >
        <div className="flex items-center gap-1 p-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_12px_36px_rgba(7,26,56,0.16)]">
          {[
            { to: '/', label: 'Home', icon: Home, match: location.pathname === '/' },
            { to: '/portfolio', label: 'Portfolio', icon: CheckCircle2, match: location.pathname.startsWith('/portfolio') },
            { to: '/packages', label: 'Packages', icon: Calendar, match: location.pathname.startsWith('/packages') },
            { to: '/services', label: 'Services', icon: Target, match: location.pathname.startsWith('/services') },
            { to: '/contact', label: 'Contact', icon: Phone, match: location.pathname === '/contact' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                title={item.label}
                aria-label={item.label}
                className={`flex items-center justify-center transition-all duration-200 ${
                  item.match
                    ? 'w-12 h-10 rounded-full bg-navy-900 text-white shadow-sm'
                    : 'w-11 h-10 rounded-full text-slate-500 hover:text-navy-900 hover:bg-slate-100/70'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={item.match ? 2.2 : 1.9} />
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

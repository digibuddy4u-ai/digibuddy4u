import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import {
  Plus,
  Check,
  Target,
  Search,
  MapPin,
  TrendingUp,
  Globe,
  Layout,
  Code2,
  Camera,
  Smartphone,
  Video,
  Users,
  Palette,
  CreditCard,
  BookOpen,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAddonCart } from '../../context/AddonCartContext';
import { API_URL } from '../../utils/api';
import AddonDetailModal from './AddonDetailModal';
import AddonMarketplaceCard, { getServiceMediaSrc } from './AddonMarketplaceCard';

// Icon Map helper for add-ons
const ICON_MAP = {
  Target,
  Search,
  MapPin,
  TrendingUp,
  Globe,
  Layout,
  Code2,
  Camera,
  Smartphone,
  Video,
  Users,
  Palette,
  CreditCard,
  BookOpen,
  Sparkles,
  MessageCircle,
};

// 6 Core Featured Add-ons upfront on Home Page
const FEATURED_SIX_SLUGS = [
  'google-profile-setup',
  'website-basic',
  'corporate-videos-shoot-on-camera',
  'meta-ads',
  'seo-advance-on-page-and-off-page',
  'logo-design',
];

// Fallback baseline 17 add-ons with concise, point-to-point inclusions and exclusions
const ALL_ADDONS = [
  {
    title: 'Google Business Profile Setup',
    slug: 'google-profile-setup',
    category: 'Local Growth & Maps',
    badge: 'Local SEO',
    priceDisplay: '₹1,000 one-time',
    iconName: 'MapPin',
    subtitle: 'Complete GBP verification, Maps ranking & local review optimization.',
    shortDescription: 'Complete Google Business Profile setup, official verification assistance, and local category optimization. Helps local clients discover, call, and navigate to your business on Google Maps.',
    inclusions: [
      'Profile Setup & Verification',
      'Google Maps Location Pin Setup',
      'Photos, Logo & Cover Upload',
      'WhatsApp & Call Button Setup',
      'Products & Services Listing',
      'Review QR Code & Direct Link',
    ],
    exclusions: [
      'Google postcard delivery time depends on Google',
      'Paid Google Ads / Maps ads budget not included',
    ],
  },
  {
    title: 'Website Development',
    slug: 'website-basic',
    category: 'Website & IT',
    badge: 'Sub-Second Load',
    priceDisplay: 'From ₹5,000 one-time',
    iconName: 'Layout',
    subtitle: 'Modern, high-converting responsive business sites & landing pages.',
    shortDescription: 'Modern, high-speed single-page website or landing page with mobile responsiveness. Features click-to-WhatsApp action, contact forms, and instant speed optimization.',
    inclusions: [
      'Mobile & Desktop Responsive Design',
      'Click-to-Call & WhatsApp Lead Forms',
      'Sub-Second Page Load Speed',
      'Essential On-Page SEO Setup',
      'Social Links & Google Maps Embed',
      '1 Month Technical Support',
    ],
    exclusions: [
      'Domain & hosting renewal (billed at actuals)',
      'Online payment gateway (available in Custom Portal)',
    ],
  },
  {
    title: 'Corporate Video & Camera Shoot',
    slug: 'corporate-videos-shoot-on-camera',
    category: 'Video & Production',
    badge: 'Cinema 4K Quality',
    priceDisplay: 'From ₹5,000 / shoot day',
    iconName: 'Camera',
    subtitle: 'Cinema camera & iPhone shoots with pro lighting and creative direction.',
    shortDescription: 'High-end 4K production shoot inside Ahmedabad using cinematic mirrorless cameras, studio lighting, and pro mics. Perfect for founder stories, factory tours, and brand ad films.',
    inclusions: [
      'Cinema 4K Camera & Prime Lenses',
      'Studio Softbox Lighting Setup',
      'Wireless Collar Microphones',
      'Director & Cameraman On-Set',
      'Founder & Office B-Roll Coverage',
      'All Raw 4K Footage Delivery',
    ],
    exclusions: [
      'Video editing & motion graphics (billed separately)',
      'Travel outside Ahmedabad city limits',
    ],
  },
  {
    title: 'Meta & Google Ads Setup',
    slug: 'meta-ads',
    category: 'Paid Advertising',
    badge: 'High ROAS',
    priceDisplay: 'From ₹1,000 / campaign',
    iconName: 'Target',
    subtitle: 'High-converting Facebook, Instagram & Google search ad campaigns.',
    shortDescription: 'High-converting Facebook & Instagram ad campaigns with custom audience targeting. Includes A/B creative testing and direct WhatsApp / lead form conversion funnels.',
    inclusions: [
      'Meta Ads Account & Pixel Setup',
      'Target Audience & Radius Research',
      '2-3 Ad Creative Variations',
      'Click-to-WhatsApp Lead Funnel',
      'A/B Testing of Headlines & Copy',
      'Campaign Performance Report',
    ],
    exclusions: [
      'Direct ad spend budget paid directly to Meta',
      'Video shooting (available as Video add-on)',
    ],
  },
  {
    title: 'SEO & Online Presence',
    slug: 'seo-advance-on-page-and-off-page',
    category: 'Search Engine Optimization',
    badge: 'Full Scale Growth',
    priceDisplay: 'From ₹5,000',
    iconName: 'Globe',
    subtitle: 'Technical audit, on-page SEO & high-authority local search visibility.',
    shortDescription: 'Comprehensive technical SEO audit, high-authority backlink building, and local citation outreach. Drives sustainable organic rankings and long-term customer search traffic.',
    inclusions: [
      'Full Technical SEO & Speed Audit',
      'On-Page Meta Tags & Schema Markup',
      'High-Authority Local Citations',
      'Google Search Console & GA4 Setup',
      'Keyword Ranking & Growth Report',
    ],
    exclusions: [
      'Guaranteed #1 ranking for global generic keywords',
      'Paid third-party backlink fees',
    ],
  },
  {
    title: 'Brand Identity & Logo Design',
    slug: 'logo-design',
    category: 'Branding & Identity',
    badge: 'Vector Brand Mark',
    priceDisplay: 'From ₹3,500 one-time',
    iconName: 'Palette',
    subtitle: 'Creative vector logo marks, visiting card design & brand guidelines.',
    shortDescription: 'Distinctive, custom vector logo mark paired with brand typography rules and high-contrast color codes. Delivered in full resolution across all web and print vector formats.',
    inclusions: [
      '3 Unique Vector Logo Concepts',
      'Up to 3 Revision Rounds',
      'Vector Source Files (AI, SVG, PNG, PDF)',
      'Brand Color Codes (HEX, RGB, CMYK)',
      'Typography & Font Pairings',
      'Full Commercial Copyright',
    ],
    exclusions: [
      'Government trademark registration fee',
      'Physical printing of stationery',
    ],
  },
  {
    title: 'Google Ads Setup',
    slug: 'google-ads',
    category: 'Paid Advertising',
    badge: 'High Intent',
    priceDisplay: 'From ₹1,000 / campaign',
    iconName: 'Search',
    subtitle: 'Search, Display, and Performance Max ad campaigns capturing active buyers.',
    shortDescription: 'Intent-driven Google Search, Display, and Performance Max ad campaigns. Captures ready-to-buy prospects actively searching for your services in your target city.',
    inclusions: [
      'Google Search & Call-Only Ads',
      'Negative Keywords List (No Budget Waste)',
      'High-Converting Ad Copy & Extensions',
      'Conversion Tracking Setup',
      'Local Radius & Geo Targeting',
    ],
    exclusions: [
      'Direct click spend paid to Google',
      'Landing page design (available separately)',
    ],
  },
  {
    title: 'SEO Basic (On Page)',
    slug: 'seo-basic-on-page',
    category: 'Search Engine Optimization',
    badge: 'Essential',
    priceDisplay: '₹5,000',
    iconName: 'TrendingUp',
    subtitle: 'Meta titles, headings & image alt optimization across your core website.',
    shortDescription: 'Meta title, meta description, heading structure, and image alt text optimization across your website. Ensures search engines properly understand and index your core pages.',
    inclusions: [
      'Meta Titles & Descriptions (Up to 8 Pages)',
      'H1, H2, H3 Heading Structure Audit',
      'Image Alt Tags for Google Search',
      'XML Sitemap & Robots.txt Setup',
      'Google Search Console Indexing',
    ],
    exclusions: [
      'Off-page backlink outreach (available in SEO Advance)',
      'Ongoing monthly retainer maintenance',
    ],
  },
  {
    title: 'Advance Custom Website & Portal',
    slug: 'website-advance',
    category: 'Website & IT',
    badge: 'Custom Web Portal',
    priceDisplay: 'Starting From ₹12,000 one-time',
    iconName: 'Code2',
    subtitle: 'Custom multi-page business portal built with React, Node.js & Tailwind.',
    shortDescription: 'Custom multi-page web platform or business portal built with modern React, Tailwind, and Node.js. Includes interactive UX, custom inquiry management, and scalable cloud hosting.',
    inclusions: [
      'Custom Full-Stack Build (React & Node.js)',
      'Multi-Page Dynamic Architecture',
      'Admin Dashboard & Content Manager',
      'Payment Gateway Integration',
      'Instant WhatsApp & Email Lead Alerts',
      '3 Months Technical Support',
    ],
    exclusions: [
      'Cloud hosting & domain registration fees',
      'Third-party SMS/WhatsApp API message credits',
    ],
  },
  {
    title: 'Corporate Videos Shoot on iPhone',
    slug: 'corporate-videos-shoot-on-iphone',
    category: 'Video & Production',
    badge: 'Social First',
    priceDisplay: 'From ₹5,000 / shoot day',
    iconName: 'Smartphone',
    subtitle: 'Agile 4K iPhone shoots with gimbal stabilization & wireless mics for reels.',
    shortDescription: 'Agile 4K iPhone video shoot with motorized gimbal stabilization and clip-on wireless microphones. Ideal for high-retention vertical reels, behind-the-scenes, and office vibes.',
    inclusions: [
      '4K ProRes Shoot (iPhone 15/16 Pro Max)',
      '3-Axis Motorized Gimbal Stabilization',
      'Dual Wireless Collar Mics',
      'Portable Bi-Color LED Lighting',
      '9:16 Framing for Instagram Reels',
      'Same-Day Raw Clips Cloud Transfer',
    ],
    exclusions: [
      'Reels editing & captions (available as add-on)',
      'Travel outside Ahmedabad',
    ],
  },
  {
    title: 'Product Photography',
    slug: 'product-photography',
    category: 'Video & Production',
    badge: 'Studio Lighting',
    priceDisplay: 'From ₹5,000',
    iconName: 'Camera',
    subtitle: 'High-res studio & lifestyle product photography formatted for web & ads.',
    shortDescription: 'High-resolution studio and lifestyle product photography with specialized background sets and lighting. Retouched and formatted for ecommerce listings and social media feeds.',
    inclusions: [
      'Studio Shoot for 15-20 Products',
      'White & Lifestyle Background Staging',
      'Multiple Angles (Front, 45°, Close-Up)',
      'Digital Retouching & Color Balance',
      'Web-Optimized Images for Amazon & Shopify',
    ],
    exclusions: [
      'Professional model fees (if required)',
      'Product transport courier to studio',
    ],
  },
  {
    title: 'UGC Videos',
    slug: 'ugc-videos',
    category: 'Video & Production',
    badge: 'High Engagement',
    priceDisplay: 'From ₹5,000 / video',
    iconName: 'Video',
    subtitle: 'Authentic User-Generated Content style reels with relatable creators.',
    shortDescription: 'Authentic User-Generated Content (UGC) style videos featuring relatable creators or staff presentations. Proven to build organic social trust and slash customer acquisition costs.',
    inclusions: [
      'Authentic Creator Testimonial / Review',
      'High-Retention Script & 3-Second Hook',
      'Vertical 9:16 Full HD/4K Video',
      'Animated Captions, Sound FX & Cuts',
      'Full Commercial Advertising Rights',
    ],
    exclusions: [
      'Celebrity / mega-influencer collaboration',
      'Sample product shipping to creator',
    ],
  },
  {
    title: 'Influencer Marketing',
    slug: 'influencer-marketing',
    category: 'Paid Advertising',
    badge: 'Targeted Reach',
    priceDisplay: 'Starting From ₹10,000 / campaign',
    iconName: 'Users',
    subtitle: 'Micro and niche influencer identification, outreach & shoot coordination.',
    shortDescription: 'Targeted micro and niche influencer identification, outreach, campaign briefing, and shoot coordination. Amplifies your brand recognition across verified local target audiences.',
    inclusions: [
      'Shortlist of 5-10 Relevant Local Influencers',
      'Outreach, Negotiation & Contracts',
      'Creative Script & Talking Points Brief',
      'Review of Video Drafts Before Posting',
      'Campaign Reach & Engagement Report',
    ],
    exclusions: [
      'Direct influencer collaboration fee (payout)',
      'Product samples/meals given to influencers',
    ],
  },
  {
    title: 'Business Card Design & Printing',
    slug: 'business-card-design-and-printing',
    category: 'Branding & Identity',
    badge: 'Print Ready',
    priceDisplay: 'From ₹2,000 (Design + Print)',
    iconName: 'CreditCard',
    subtitle: 'Premium visiting cards with spot UV, velvet matte & doorstep delivery.',
    shortDescription: 'Premium double-sided visiting card design with spot UV, velvet matte lamination, or gold foil options. Includes bespoke graphic design plus physical printing delivered to you.',
    inclusions: [
      'Double-Sided Custom Card Design',
      '350-400 GSM Heavy Art Card Stock',
      'Velvet Matte or Gloss Lamination',
      'Print Run of 500 or 1,000 Cards',
      'QR Code to WhatsApp or Maps',
      'Free Doorstep Delivery in Ahmedabad',
    ],
    exclusions: [
      'Luxury foil/spot UV finish (minor extra charge)',
      'Shipping outside Gujarat',
    ],
  },
  {
    title: 'Catalog & Menu Design',
    slug: 'catalog-design',
    category: 'Branding & Identity',
    badge: 'Multi-Page Layout',
    priceDisplay: 'From ₹4,500 / catalog',
    iconName: 'BookOpen',
    subtitle: 'Polished digital & printable product catalogs, brochures, and menus.',
    shortDescription: 'Structured, polished digital and printable product catalog, brochure, or restaurant menu. Features organized visual hierarchy designed to make customer ordering seamless.',
    inclusions: [
      '4 to 8-Page Custom Catalog / Menu',
      'Product Specs, Badges & Pricing Grid',
      'Print-Ready CMYK PDF with Bleed',
      'Digital PDF with Click-to-WhatsApp Buttons',
      'Up to 3 Rounds of Price Revisions',
    ],
    exclusions: [
      'Physical bulk offset paper printing',
      'Product photography shoots',
    ],
  },
  {
    title: 'AI & Reel Editing',
    slug: 'ai-reel-editing',
    category: 'Video & Production',
    badge: 'AI & Video Creation',
    priceDisplay: '₹2,000 / reel',
    iconName: 'Video',
    subtitle: '1 complete AI reel with content writing, video editing & animated captions.',
    shortDescription: 'Complete 1 AI video reel creation for your business. We handle everything from script and content writing to high-retention video editing, kinetic animated captions, and audio sync.',
    inclusions: [
      '1 Complete High-Retention AI Video Reel',
      'Professional Script & Content Writing',
      'Advanced Video Editing & Transitions',
      'Kinetic Animated Auto-Captions',
      'AI Voiceover or Trending Audio Sync',
      'Hook Optimization & Hashtag Suggestions',
    ],
    exclusions: [
      'On-site physical camera shooting',
      'Daily social account management',
    ],
  },
  {
    title: 'WhatsApp Business Setup',
    slug: 'whatsapp-business-setup',
    category: 'Local Growth & Maps',
    badge: 'Channel Setup',
    priceDisplay: '₹1,000 one-time',
    iconName: 'MessageCircle',
    subtitle: 'Official WhatsApp Business profile, auto-replies & product catalog.',
    shortDescription: 'Get your WhatsApp Business account professionally configured to communicate with customers and showcase your products or services. Includes profile branding, catalog setup, and automated messaging.',
    inclusions: [
      'Official WhatsApp Business App Setup',
      'Branded Profile (Logo, Bio, Hours, Links)',
      'Products & Services Catalog (Up to 10 Items)',
      'Automated Greeting & Away Messages',
      'Quick Replies for Common Questions',
      'Click-to-WhatsApp Link & QR Code',
    ],
    exclusions: [
      'Green Tick Meta Verification SaaS fees',
      'Bulk spam broadcasting tools',
    ],
  },
];

// Helper to assign a consistent gradient and icon to any addon
const getAddonVisuals = (addon) => {
  const slug = addon?.slug || '';
  if (slug.includes('google-profile')) {
    return { icon: MapPin, gradient: 'from-violet-600 to-indigo-500 shadow-violet-500/25' };
  }
  if (slug.includes('website-advance')) {
    return { icon: Code2, gradient: 'from-rose-600 to-red-500 shadow-rose-500/25' };
  }
  if (slug.includes('website')) {
    return { icon: Layout, gradient: 'from-pink-500 to-rose-600 shadow-pink-500/25' };
  }
  if (slug.includes('camera') || slug.includes('shoot-on-camera')) {
    return { icon: Camera, gradient: 'from-amber-500 to-orange-500 shadow-orange-500/25' };
  }
  if (slug.includes('iphone')) {
    return { icon: Smartphone, gradient: 'from-orange-500 to-amber-600 shadow-amber-500/25' };
  }
  if (slug.includes('meta-ads')) {
    return { icon: Target, gradient: 'from-purple-600 to-fuchsia-500 shadow-purple-500/25' };
  }
  if (slug.includes('google-ads')) {
    return { icon: Search, gradient: 'from-blue-600 to-indigo-600 shadow-blue-500/25' };
  }
  if (slug.includes('seo-advance') || slug.includes('seo-advance-on-page-and-off-page')) {
    return { icon: Globe, gradient: 'from-blue-600 to-cyan-500 shadow-blue-500/25' };
  }
  if (slug.includes('seo')) {
    return { icon: TrendingUp, gradient: 'from-cyan-600 to-blue-500 shadow-cyan-500/25' };
  }
  if (slug.includes('logo')) {
    return { icon: Palette, gradient: 'from-amber-500 to-yellow-500 shadow-amber-500/25' };
  }
  if (slug.includes('business-card')) {
    return { icon: CreditCard, gradient: 'from-emerald-600 to-teal-500 shadow-emerald-500/25' };
  }
  if (slug.includes('catalog')) {
    return { icon: BookOpen, gradient: 'from-indigo-600 to-purple-600 shadow-indigo-500/25' };
  }
  if (slug.includes('photography')) {
    return { icon: Camera, gradient: 'from-orange-600 to-red-500 shadow-orange-500/25' };
  }
  if (slug.includes('ugc')) {
    return { icon: Video, gradient: 'from-pink-600 to-purple-600 shadow-pink-500/25' };
  }
  if (slug.includes('influencer')) {
    return { icon: Users, gradient: 'from-violet-600 to-pink-500 shadow-violet-500/25' };
  }
  if (slug.includes('ai-reel')) {
    return { icon: Video, gradient: 'from-fuchsia-600 to-purple-600 shadow-fuchsia-500/25' };
  }
  if (slug.includes('whatsapp')) {
    return { icon: MessageCircle, gradient: 'from-emerald-500 to-green-600 shadow-emerald-500/25' };
  }
  const FallbackIcon = ICON_MAP[addon?.iconName] || Sparkles;
  return { icon: FallbackIcon, gradient: 'from-blue-600 to-indigo-600 shadow-blue-500/25' };
};

const CATEGORIES = [
  'All',
  'Paid Advertising',
  'Video & Production',
  'Website & IT',
  'Branding & Identity',
  'Search Engine Optimization',
  'Local Growth & Maps',
];

const MARKETPLACE_CATEGORIES = [
  { id: 'Video & Production', label: 'Video & Production', short: 'Shoots, Reels & UGC' },
  { id: 'Paid Advertising', label: 'Paid Advertising', short: 'Meta, Google & Influencers' },
  { id: 'Branding & Identity', label: 'Branding & Identity', short: 'Logos, Print & Catalogs' },
  { id: 'Local Growth & Maps', label: 'Local Growth & Maps', short: 'GBP & WhatsApp Setup' },
  { id: 'Website & IT', label: 'Website & IT', short: 'Websites & Custom Portals' },
  { id: 'Search Engine Optimization', label: 'SEO & Search', short: 'On-Page & Technical SEO' },
];

export default function AddonsSection({ isPackagesPage = false }) {
  const [addons, setAddons] = useState(ALL_ADDONS);
  const [selectedCategory, setSelectedCategory] = useState('Video & Production');
  const [selectedAddonForModal, setSelectedAddonForModal] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const gridRef = useRef(null);
  const carouselRef = useRef(null);
  const location = useLocation();

  const onPackagesPage = isPackagesPage || location.pathname.startsWith('/packages');
  const { toggleCartItem, isInCart, totalCount, openDrawer, pricingSummary } = useAddonCart();
  const badgeCount = totalCount + (pricingSummary?.pkgObj ? 1 : 0);

  // Smooth GSAP transition when switching categories in the sticky marketplace
  useEffect(() => {
    if (!onPackagesPage || !gridRef.current) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const cards = gridRef.current.querySelectorAll('[data-mp-card]');
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 20, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.42, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [selectedCategory, onPackagesPage]);

  useEffect(() => {
    let isMounted = true;
    async function fetchAddons() {
      try {
        const res = await fetch(`${API_URL}/addons`);
        const json = await res.json();
        if (isMounted && json.success && Array.isArray(json.data) && json.data.length > 0) {
          // Merge remote with local subtitle, inclusions, exclusions fallbacks
          const merged = json.data.map((remote) => {
            const local = ALL_ADDONS.find((a) => a.slug === remote.slug);
            return local
              ? {
                  ...local,
                  ...remote,
                  subtitle: local.subtitle || remote.shortDescription,
                  inclusions: local.inclusions || remote.inclusions || [],
                  exclusions: local.exclusions || remote.exclusions || [],
                }
              : remote;
          });
          setAddons(merged);
        }
      } catch (err) {
        // Fallback already in place
      }
    }

    fetchAddons();

    const handleFocus = () => fetchAddons();
    window.addEventListener('focus', handleFocus);

    return () => {
      isMounted = false;
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  // On Home Page: Show the 6 core featured ones
  // On Packages Page: Show ONLY the active selected category (no 17-card wall!)
  const publishedAddons = addons.filter((item) => item.isPublished !== false);
  const displayAddons = onPackagesPage
    ? publishedAddons.filter((item) => item.category === selectedCategory)
    : FEATURED_SIX_SLUGS.map((slug) => addons.find((a) => a.slug === slug)).filter(Boolean);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardEl = el.querySelector('[data-home-addon-card]');
    if (!cardEl) return;
    const step = cardEl.offsetWidth + 20;
    const nextIdx = Math.round(el.scrollLeft / step);
    setActiveSlide(Math.max(0, Math.min(displayAddons.length - 1, nextIdx)));
  };

  const scrollCarouselBy = (dir) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardEl = el.querySelector('[data-home-addon-card]');
    const step = cardEl ? cardEl.offsetWidth + 20 : 340;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToSlide = (idx) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardEl = el.querySelector('[data-home-addon-card]');
    const step = cardEl ? cardEl.offsetWidth + 20 : 340;
    el.scrollTo({ left: idx * step, behavior: 'smooth' });
    setActiveSlide(idx);
  };

  return (
    <section
      id="addons"
      className={`${
        onPackagesPage ? 'py-10 sm:py-12 lg:py-16 bg-white overflow-x-clip' : 'py-12 sm:py-16 bg-white overflow-x-clip'
      } border-t border-slate-100 relative`}
    >
      <div className={`site-container relative z-10 ${onPackagesPage ? 'max-w-[1380px]' : 'max-w-[1240px]'} mx-auto`}>
        {onPackagesPage ? (
          /* ================================================================
             2-COLUMN STICKY EDITORIAL SERVICE MARKETPLACE
             LEFT: Sticky Category Navigation | RIGHT: Max 3-Col 3D Cards
             ================================================================ */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT STICKY CATEGORY NAVIGATION */}
            <div className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-accent-yellow" aria-hidden="true" />
                  <span>17 On-Demand Services</span>
                </div>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-navy-950 tracking-[-0.035em] leading-[1.06]">
                  Service <span className="text-primary">Marketplace</span>
                  <span className="text-accent-yellow">.</span>
                </h2>
                <p className="text-xs sm:text-sm text-content-muted mt-2 leading-relaxed">
                  Browse by category. Add any capability to build your custom quote.
                </p>
              </div>

              {/* Category Rail (horizontal scroll on mobile, vertical sticky list on desktop) */}
              <nav
                aria-label="Add-on service categories"
                className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 -mx-1 px-1 lg:mx-0 lg:px-0 no-scrollbar"
              >
                {MARKETPLACE_CATEGORIES.map((cat) => {
                  const count = publishedAddons.filter((a) => a.category === cat.id).length;
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`group flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-left transition-all whitespace-nowrap lg:whitespace-normal flex-shrink-0 lg:flex-shrink border ${
                        active
                          ? 'bg-navy-900 text-white border-navy-900 shadow-[0_12px_28px_-12px_rgba(7,26,56,0.45)]'
                          : 'bg-white hover:bg-primary-light/60 text-navy-900 border-slate-200/80 hover:border-primary/30'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-heading font-bold text-xs sm:text-sm leading-tight">
                          {cat.label}
                        </div>
                        <div
                          className={`hidden lg:block text-[11px] mt-0.5 ${
                            active ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {cat.short}
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                          active
                            ? 'bg-accent-yellow text-navy-950'
                            : 'bg-slate-100 text-slate-600 group-hover:bg-primary/15 group-hover:text-primary'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={openDrawer}
                className="hidden lg:inline-flex w-full items-center justify-center gap-2 py-3 px-4 rounded-full bg-primary hover:bg-primary-hover text-white font-heading font-bold text-xs shadow-sm transition-colors"
              >
                <ShoppingBag className="w-4 h-4 text-accent-yellow" />
                <span>Customize Plan ({badgeCount})</span>
              </button>
            </div>

            {/* RIGHT VISUAL 3D CARDS GRID (MAX 3 PER ROW) */}
            <div className="lg:col-span-9 space-y-5">
              <div className="flex items-end justify-between gap-4 pb-3 border-b border-slate-200/80">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                    Selected Category
                  </span>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-navy-950 mt-0.5">
                    {selectedCategory}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                  Showing {displayAddons.length} {displayAddons.length === 1 ? 'service' : 'services'}
                </span>
              </div>

              <div
                ref={gridRef}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch"
              >
                {displayAddons.map((addon, idx) => {
                  const visuals = getAddonVisuals(addon);
                  const added = isInCart(addon._id || addon.slug);
                  return (
                    <div key={addon.slug || addon._id || idx} data-mp-card className="h-full">
                      <AddonMarketplaceCard
                        addon={addon}
                        added={added}
                        onToggleAdd={toggleCartItem}
                        onViewDetails={setSelectedAddonForModal}
                        Icon={visuals.icon}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* HOME PAGE: Compact Horizontal Carousel of 6 Featured Service Cards */
          <>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-2">
                  <span className="w-2 h-2 rounded-full bg-accent-yellow" aria-hidden="true" />
                  <span>On-Demand Services</span>
                </div>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-navy-950 tracking-[-0.035em] leading-[1.08]">
                  Need Something Specific?{' '}
                  <span className="text-primary">Add Any Service</span>
                  <span className="text-accent-yellow">.</span>
                </h2>
              </div>

              {/* Desktop / Tablet Carousel Controls */}
              <div className="flex items-center gap-2 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => scrollCarouselBy(-1)}
                  aria-label="Previous service"
                  className="w-10 h-10 rounded-full bg-surface-light hover:bg-primary hover:text-white border border-slate-200 hover:border-primary text-navy-900 flex items-center justify-center transition-colors shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarouselBy(1)}
                  aria-label="Next service"
                  className="w-10 h-10 rounded-full bg-surface-light hover:bg-primary hover:text-white border border-slate-200 hover:border-primary text-navy-900 flex items-center justify-center transition-colors shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Horizontal Swipe Carousel */}
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
            >
              {displayAddons.map((addon, idx) => {
                const mediaSrc = getServiceMediaSrc(addon);
                const added = isInCart(addon._id || addon.slug);
                const visuals = getAddonVisuals(addon);
                const ItemIcon = visuals.icon;

                return (
                  <motion.article
                    key={addon.slug || addon._id || idx}
                    data-home-addon-card
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    onClick={() => setSelectedAddonForModal(addon)}
                    className={`group snap-start flex-shrink-0 w-[82vw] sm:w-[46%] lg:w-[31.8%] cursor-pointer rounded-[26px] overflow-hidden bg-white border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                      added
                        ? 'border-primary ring-2 ring-primary/20 shadow-[0_18px_36px_-18px_rgba(8,102,245,0.28)]'
                        : 'border-slate-200/85 hover:border-primary/45 shadow-[0_10px_26px_-18px_rgba(7,26,56,0.14)] hover:shadow-[0_22px_42px_-18px_rgba(7,26,56,0.22)]'
                    }`}
                  >
                    {/* Crisp 16:10 Marketplace Image Stage */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                      <img
                        src={mediaSrc}
                        alt={addon.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      {ItemIcon && (
                        <span className="absolute bottom-3 right-3 w-8 h-8 rounded-xl bg-white/95 backdrop-blur-md text-navy-950 flex items-center justify-center shadow-sm border border-slate-200/70 group-hover:bg-accent-yellow group-hover:border-accent-yellow transition-colors">
                          <ItemIcon className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                    {/* Minimal Clean Footer: Name, Starting Price & Clickable Arrow */}
                    <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-heading font-extrabold text-base text-navy-950 leading-snug truncate group-hover:text-primary transition-colors">
                          {addon.title}
                        </h3>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="font-heading font-black text-sm text-primary">
                            {addon.priceDisplay}
                          </span>
                          {added && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200">
                              <Check className="w-2.5 h-2.5" strokeWidth={3} />
                              Added
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAddonForModal(addon);
                        }}
                        aria-label={`View details for ${addon.title}`}
                        className="w-10 h-10 rounded-full bg-surface-light group-hover:bg-primary border border-slate-200 group-hover:border-primary text-navy-900 group-hover:text-white flex items-center justify-center transition-colors flex-shrink-0"
                      >
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Subtle Pagination Dots + Single Prominent Marketplace CTA */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured services carousel">
                {displayAddons.map((addon, idx) => (
                  <button
                    key={addon.slug || idx}
                    type="button"
                    role="tab"
                    aria-selected={activeSlide === idx}
                    aria-label={`Go to slide ${idx + 1}: ${addon.title}`}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === idx ? 'w-7 bg-primary' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <Link
                to="/packages#addons"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 pl-6 pr-2 py-2 rounded-full bg-navy-900 hover:bg-primary text-white font-heading font-extrabold text-xs sm:text-sm shadow-sm transition-all active:scale-95"
              >
                <span>Explore All 17 Add-ons</span>
                <span className="w-8 h-8 rounded-full bg-accent-yellow text-navy-950 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Compact Floating Cart Button (Never covers content or footer!) */}
      {onPackagesPage && (
        <button
          type="button"
          onClick={openDrawer}
          aria-label={`Open custom plan builder (${badgeCount} selected)`}
          title="Customize Your Plan"
          className="fixed bottom-5 left-5 z-40 w-13 h-13 w-[54px] h-[54px] rounded-full bg-navy-900 hover:bg-primary text-white shadow-[0_14px_30px_-8px_rgba(7,26,56,0.45)] border border-white/15 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
        >
          <ShoppingBag className="w-5 h-5" />
          {badgeCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-accent-yellow text-navy-950 text-[11px] font-black flex items-center justify-center shadow-sm">
              {badgeCount}
            </span>
          )}
        </button>
      )}

      {/* Animated Detail Popup Modal */}
      <AddonDetailModal
        addon={selectedAddonForModal}
        isOpen={Boolean(selectedAddonForModal)}
        onClose={() => setSelectedAddonForModal(null)}
        onToggleCart={toggleCartItem}
        isInCart={selectedAddonForModal ? isInCart(selectedAddonForModal._id || selectedAddonForModal.slug) : false}
        visuals={selectedAddonForModal ? getAddonVisuals(selectedAddonForModal) : null}
      />
    </section>
  );
}

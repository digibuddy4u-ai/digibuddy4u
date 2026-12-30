/**
 * Single source of truth for DigiBuddy4U's 3-division service taxonomy
 * and tailored editorial storytelling, benefits, roadmaps, FAQs,
 * real portfolio links, and approved package pairings for all 14 existing services.
 *
 * Strictly preserves every existing /services/:slug URL and never fabricates
 * client metrics, fake reviews, or unapproved pricing.
 */

export const SERVICE_DIVISIONS = [
  {
    id: 'digital-marketing',
    label: 'Digital Marketing',
    shortLabel: 'Marketing',
    accent: 'blue',
    tagline: 'Audience growth, paid acquisition & search visibility.',
    slugs: [
      'social-media-marketing',
      'performance-marketing',
      'seo-online-presence',
    ],
  },
  {
    id: 'creative-studio',
    label: 'Creative Studio',
    shortLabel: 'Creative',
    accent: 'yellow',
    tagline: 'Brand identity, reels, storytelling & product interfaces.',
    slugs: [
      'branding-creative-design',
      'video-production-content-creation',
      'content-writing-copywriting',
      'ui-ux-product-design',
    ],
  },
  {
    id: 'technology-automation',
    label: 'Technology & Automation',
    shortLabel: 'Tech & AI',
    accent: 'cyan',
    tagline: 'High-speed websites, custom apps, software & AI workflows.',
    slugs: [
      'website-development',
      'web-application-development',
      'mobile-app-development',
      'custom-software-development',
      'ecommerce-solutions',
      'ai-business-automation',
      'website-maintenance-support',
    ],
  },
];

export const NAV_SHORT_LABELS = {
  'social-media-marketing': 'Social Media Marketing',
  'performance-marketing': 'Performance Marketing',
  'seo-online-presence': 'SEO & Online Presence',
  'branding-creative-design': 'Branding & Design',
  'video-production-content-creation': 'Video & Reels Production',
  'content-writing-copywriting': 'Content & Copywriting',
  'ui-ux-product-design': 'UI/UX Product Design',
  'website-development': 'Website Development',
  'web-application-development': 'Web Applications',
  'mobile-app-development': 'Mobile App Development',
  'custom-software-development': 'Custom Software & ERP',
  'ecommerce-solutions': 'E-commerce Solutions',
  'ai-business-automation': 'AI & Automation',
  'website-maintenance-support': 'Website Maintenance',
};

export function getDivisionForSlug(slug) {
  return (
    SERVICE_DIVISIONS.find((div) => div.slugs.includes(slug)) ||
    SERVICE_DIVISIONS[0]
  );
}

/**
 * Organizes any list of live or fallback services into the 3 clean mega-menu divisions
 * without ever dropping a single existing or newly added service slug.
 */
export function groupServicesByDivision(services = []) {
  const bySlug = new Map(services.map((s) => [s.slug, s]));
  const assigned = new Set();

  const groups = SERVICE_DIVISIONS.map((div) => {
    const items = [];
    div.slugs.forEach((slug) => {
      const found = bySlug.get(slug);
      if (found) {
        items.push(found);
        assigned.add(slug);
      }
    });
    return { ...div, services: items };
  });

  // Safety net: append any unexpected backend service into its logical category
  services.forEach((svc) => {
    if (assigned.has(svc.slug)) return;
    const targetIdx = svc.categorySlug === 'it-services' ? 2 : 0;
    groups[targetIdx].services.push(svc);
  });

  return groups;
}

const DEFAULT_ROADMAP = [
  {
    step: '01',
    title: 'Discover',
    desc: 'We audit your current brand presence, audience expectations, competitors, and growth opportunities.',
  },
  {
    step: '02',
    title: 'Strategize',
    desc: 'We define clear goals, deliverables, content or engineering architecture, and realistic sprint timelines.',
  },
  {
    step: '03',
    title: 'Create & Build',
    desc: 'Our specialists design, write, shoot, or code everything with pre-approval checkpoints before launch.',
  },
  {
    step: '04',
    title: 'Launch & Optimize',
    desc: 'We ship cleanly, monitor real-world engagement and enquiries, and refine continuously each cycle.',
  },
];

export const SERVICE_ENHANCEMENTS = {
  'social-media-marketing': {
    visualType: 'social-media',
    eyebrow: 'Digital Marketing',
    headline: 'Social Media',
    headlineHighlight: 'That Builds Trust.',
    storyTitle: 'Turn passive scrollers into loyal brand followers.',
    storyBody:
      'Consistent, well-crafted social media presence is how local buyers decide whether to message your business. We plan, design, schedule, and manage your channels so your brand always looks active, credible, and worth contacting.',
    benefits: [
      {
        title: 'Consistent Monthly Presence',
        desc: 'Structured content calendars ensure your feed and stories never go quiet during busy weeks.',
      },
      {
        title: 'Stronger First Impressions',
        desc: 'Cohesive grid design, bios, and highlights instantly communicate what makes your business trustworthy.',
      },
      {
        title: 'More Direct Enquiries',
        desc: 'Every post and story guides interested viewers smoothly toward WhatsApp chats, calls, or showroom visits.',
      },
      {
        title: 'Zero Daily Stress',
        desc: 'Approve content in batches while our team handles scheduling, captions, hashtags, and inbox responsiveness.',
      },
    ],
    roadmap: [
      { step: '01', title: 'Channel Audit', desc: 'Review your profile positioning, audience tone, local competitors, and best-performing formats.' },
      { step: '02', title: 'Content Calendar', desc: 'Map out monthly post themes, festive moments, reel concepts, and conversion prompts.' },
      { step: '03', title: 'Design & Scheduling', desc: 'Produce branded posts, carousels, and stories submitted for pre-approval before publishing.' },
      { step: '04', title: 'Community & Review', desc: 'Track saves, reach, DMs, and profile actions each month to sharpen the next content cycle.' },
    ],
    relatedPortfolioIds: ['rotiwala', 'zam-zam-jewellers', 'chapa-kazi'],
    recommendedPackageSlugs: ['starter', 'growth', 'premium'],
    defaultRelatedSlugs: ['video-production-content-creation', 'performance-marketing', 'branding-creative-design'],
    faqs: [
      {
        question: 'Which platforms do you manage?',
        answer: 'We manage Instagram, Facebook, and LinkedIn, adapting post formats, captions, and posting times to each platform.',
      },
      {
        question: 'Will I approve posts before they go live?',
        answer: 'Yes. Every content batch is shared for your review and feedback before scheduling.',
      },
      {
        question: 'Do you also handle video shooting and reels?',
        answer: 'Yes. Monthly retainers include reel editing, and on-site shoots in Ahmedabad can be included in Growth or Add-on plans.',
      },
      {
        question: 'How soon do we start posting after onboarding?',
        answer: 'After brand discovery and asset collection, the initial calendar and first creative batch are prepared within the first 7–10 working days.',
      },
    ],
  },

  'performance-marketing': {
    visualType: 'performance',
    eyebrow: 'Digital Marketing',
    headline: 'Performance Ads',
    headlineHighlight: 'Built for Leads.',
    storyTitle: 'Replace guesswork ad boosts with structured acquisition funnels.',
    storyBody:
      'Pressing "Boost Post" rarely brings qualified buyers. We engineer targeted Meta and Google Ads campaigns with crisp creative hooks, landing-page alignment, and transparent spend tracking so every rupee works harder.',
    benefits: [
      {
        title: 'Reach Ready-to-Buy Audiences',
        desc: 'Hyper-local Ahmedabad, Gujarat, or pan-India targeting puts your offer in front of the right decision-makers.',
      },
      {
        title: 'Creative Testing That Learns',
        desc: 'We test multiple hooks, visuals, and headlines to identify winning ads and cut wasted budget quickly.',
      },
      {
        title: 'Clean Conversion Tracking',
        desc: 'Proper Meta Pixel, CAPI, and WhatsApp/form tracking show exactly which campaigns drive enquiries.',
      },
      {
        title: 'Clear, Honest Reporting',
        desc: 'Easy-to-read summaries covering spend, reach, clicks, and lead cost—no confusing agency jargon.',
      },
    ],
    roadmap: [
      { step: '01', title: 'Offer & Funnel Audit', desc: 'Clarify your core offer, margins, target geography, and ideal enquiry destination.' },
      { step: '02', title: 'Setup & Tracking', desc: 'Configure ad accounts, Pixel/CAPI events, conversion goals, and audience segments.' },
      { step: '03', title: 'Creative Launch', desc: 'Launch cold prospecting and retargeting ad sets with scroll-stopping static and reel creatives.' },
      { step: '04', title: 'Optimize & Scale', desc: 'Pause underperformers, refresh ad angles, and reallocate budget toward top lead sources.' },
    ],
    relatedPortfolioIds: ['rotiwala', 'zam-zam-jewellers', 'chapa-kazi'],
    recommendedPackageSlugs: ['growth', 'premium', 'starter'],
    defaultRelatedSlugs: ['social-media-marketing', 'seo-online-presence', 'website-development'],
    faqs: [
      {
        question: 'Is ad spend included in the service fee?',
        answer: 'No. Your ad budget is paid directly to Meta or Google from your own ad account for complete transparency and control.',
      },
      {
        question: 'Do you run both Meta Ads and Google Ads?',
        answer: 'Yes. We manage Instagram/Facebook lead and sales campaigns as well as Google Search and local call campaigns.',
      },
      {
        question: 'Can leads come directly to WhatsApp?',
        answer: 'Yes. Click-to-WhatsApp ads work exceptionally well for local Ahmedabad retail, jewellery, food, and service brands.',
      },
      {
        question: 'What minimum monthly budget do you suggest?',
        answer: 'Budget depends on industry and city reach. During our discovery call, we recommend a realistic test budget before scaling.',
      },
    ],
  },

  'seo-online-presence': {
    visualType: 'seo',
    eyebrow: 'Digital Marketing',
    headline: 'SEO & Local Maps',
    headlineHighlight: 'Get Found First.',
    storyTitle: 'Show up when local customers actively search for what you offer.',
    storyBody:
      'When someone searches on Google or Google Maps in Ahmedabad, the most complete and relevant businesses get the call. We strengthen your website’s technical SEO, content structure, and Google Business Profile organically.',
    benefits: [
      {
        title: 'Stronger Local Maps Visibility',
        desc: 'Complete Google Business Profile optimization helps nearby shoppers find, call, and navigate to your location.',
      },
      {
        title: 'Sustainable Organic Traffic',
        desc: 'Unlike ads that stop when spend pauses, clean SEO steadily builds long-term search discoverability.',
      },
      {
        title: 'Clean Technical Foundation',
        desc: 'Metadata, heading hierarchy, internal links, sitemaps, and Core Web Vitals tuned for search crawlers.',
      },
      {
        title: 'Trust Through Real Reviews',
        desc: 'Simple review QR codes and short links make collecting genuine 5-star customer reviews effortless.',
      },
    ],
    roadmap: [
      { step: '01', title: 'Search & GBP Audit', desc: 'Inspect indexing, keywords, local rankings, profile completeness, and technical bottlenecks.' },
      { step: '02', title: 'Keyword Mapping', desc: 'Match real buyer search queries to each core service page and local intent category.' },
      { step: '03', title: 'On-Page & Local Fixes', desc: 'Implement metadata, structured schema, clean content updates, and Google Business Profile upgrades.' },
      { step: '04', title: 'Authority & Monitoring', desc: 'Track search impressions, calls, and map clicks while steadily improving weak pages.' },
    ],
    relatedPortfolioIds: ['lutf-jewellers', 'al-hamd-jewellers', 'chapa-kazi'],
    recommendedPackageSlugs: ['startup-setup', 'growth', 'premium'],
    defaultRelatedSlugs: ['website-development', 'content-writing-copywriting', 'performance-marketing'],
    faqs: [
      {
        question: 'Do you handle Google Business Profile setup and verification?',
        answer: 'Yes. We set up, optimize categories, pin your exact address, upload showroom photos, and create your review QR/link.',
      },
      {
        question: 'How long does SEO take to show movement?',
        answer: 'Local profile improvements often appear within weeks; broader organic website rankings usually build steadily over 3–6 months.',
      },
      {
        question: 'Do you guarantee #1 Google rankings?',
        answer: 'No ethical agency can guarantee fixed rankings. We follow Google’s official guidelines to build genuine, durable visibility.',
      },
      {
        question: 'Can you optimize an existing website?',
        answer: 'Yes. We audit and optimize existing React, WordPress, Shopify, or custom websites without breaking your approved design.',
      },
    ],
  },

  'branding-creative-design': {
    visualType: 'creative',
    eyebrow: 'Creative Studio',
    headline: 'Branding & Design',
    headlineHighlight: 'Unmistakably Yours.',
    storyTitle: 'Look like the market leader before you even pitch.',
    storyBody:
      'People judge credibility in seconds. We craft memorable brand identities, color systems, typography hierarchies, and crisp social/print collateral so every touchpoint speaks with one confident voice.',
    benefits: [
      {
        title: 'Instant Brand Recognition',
        desc: 'Cohesive logos, palettes, and templates make your brand stand out effortlessly across crowded feeds.',
      },
      {
        title: 'Higher Perceived Value',
        desc: 'Thoughtful, refined design lets you position your offerings on quality rather than competing only on price.',
      },
      {
        title: 'Consistent Everywhere',
        desc: 'Clear brand guidelines keep social posts, packaging, decks, and signage visually aligned.',
      },
      {
        title: 'Print & Digital Ready',
        desc: 'Receive clean, properly formatted vector and raster exports ready for printers, developers, and social apps.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['zam-zam-jewellers', 'rotiwala', 'chapa-kazi'],
    recommendedPackageSlugs: ['startup-setup', 'starter', 'premium'],
    defaultRelatedSlugs: ['video-production-content-creation', 'ui-ux-product-design', 'social-media-marketing'],
    faqs: [
      {
        question: 'What source files will I receive for my logo and brand kit?',
        answer: 'You receive high-resolution PNG/JPG exports along with editable vector files (SVG/PDF/AI as applicable) and brand usage guidelines.',
      },
      {
        question: 'Can you refresh our existing logo without changing it completely?',
        answer: 'Yes. We can modernize typography, balance spacing, and refresh your palette while keeping your brand equity intact.',
      },
      {
        question: 'Do you design social templates and marketing decks?',
        answer: 'Yes. We create reusable carousel kits, festive creatives, brochures, menus, standees, and pitch decks.',
      },
      {
        question: 'How many design revisions are included?',
        answer: 'We align on visual direction upfront and include structured feedback rounds before finalizing your files.',
      },
    ],
  },

  'video-production-content-creation': {
    visualType: 'creative',
    eyebrow: 'Creative Studio',
    headline: 'Reels & Video',
    headlineHighlight: 'Made to Hold Attention.',
    storyTitle: 'Stop the thumb-scroll in the very first 3 seconds.',
    storyBody:
      'Short-form vertical video is the strongest organic discovery engine for businesses today. From scripting and on-site shoots in Ahmedabad to AI-enhanced reels, kinetic captions, and sound design—we craft videos viewers actually finish.',
    benefits: [
      {
        title: 'Hook-Driven Storytelling',
        desc: 'Opening frames and pacing engineered to keep Instagram Reels and YouTube Shorts engaging from second one.',
      },
      {
        title: 'Shoot + Edit + AI Flexibility',
        desc: 'Combine real showroom/product shoots with sharp AI-assisted visuals and clean voiceovers when needed.',
      },
      {
        title: 'Readable Kinetic Captions',
        desc: 'Clean animated subtitles ensure your message lands clearly even when viewers watch on mute.',
      },
      {
        title: 'Ready-to-Post Delivery',
        desc: 'Includes script outline, edited vertical 9:16 exports, cover thumbnails, caption copy, and hashtags.',
      },
    ],
    roadmap: [
      { step: '01', title: 'Concept & Hook Plan', desc: 'Research winning trends in your niche and craft crisp 3-second opening hooks.' },
      { step: '02', title: 'Script & Shot List', desc: 'Write conversational scripts in English, Hindi, or Hinglish with clear scene direction.' },
      { step: '03', title: 'Shoot or AI Production', desc: 'Capture on-site footage in Ahmedabad or transform raw/AI clips into polished reels.' },
      { step: '04', title: 'Edit, Sound & Deliver', desc: 'Add pacing, color grading, kinetic captions, and sound effects ready for pre-approval.' },
    ],
    relatedPortfolioIds: ['zam-zam-jewellers', 'rotiwala', 'chapa-kazi'],
    recommendedPackageSlugs: ['starter', 'growth', 'premium'],
    defaultRelatedSlugs: ['social-media-marketing', 'content-writing-copywriting', 'branding-creative-design'],
    faqs: [
      {
        question: 'Can you edit raw videos we record on our phone?',
        answer: 'Yes. Simply share your clips via Drive/WhatsApp and we handle cuts, color grading, captions, audio sync, and hooks.',
      },
      {
        question: 'Do you offer AI-powered reels too?',
        answer: 'Yes. Our AI & Reel Editing add-on (₹2,000/reel) includes scriptwriting, AI visuals/voiceover, editing, captions, and hashtags.',
      },
      {
        question: 'Do you come on-site for shooting in Ahmedabad?',
        answer: 'Yes. We provide on-site camera and reel shooting across Ahmedabad and surrounding areas by schedule.',
      },
      {
        question: 'What languages can scripts and captions be created in?',
        answer: 'We regularly produce scripts and captions in clean English, Hindi, and conversational Hinglish.',
      },
    ],
  },

  'content-writing-copywriting': {
    visualType: 'creative',
    eyebrow: 'Creative Studio',
    headline: 'Content & Copy',
    headlineHighlight: 'That Converts.',
    storyTitle: 'Clear words build authority faster than flashy buzzwords.',
    storyBody:
      'Whether it is a landing page, B2B explainer carousel, ad hook, or product description—great copy answers buyer questions clearly and guides them confidently toward taking action.',
    benefits: [
      {
        title: 'Clear, Natural Voice',
        desc: 'We translate complex services into crisp, easy-to-read English that Indian and global buyers immediately understand.',
      },
      {
        title: 'Built for Search & Humans',
        desc: 'Headings and copy are structured naturally for SEO without awkward keyword stuffing.',
      },
      {
        title: 'Conversion-Focused Structure',
        desc: 'Every page, caption, and email ends with a clear, natural next step instead of dead ends.',
      },
      {
        title: 'Multi-Channel Consistency',
        desc: 'One cohesive message adapted seamlessly across your website, Instagram, LinkedIn, ads, and brochures.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['chapa-kazi', 'rotiwala'],
    recommendedPackageSlugs: ['starter', 'growth', 'startup-setup'],
    defaultRelatedSlugs: ['seo-online-presence', 'social-media-marketing', 'branding-creative-design'],
    faqs: [
      {
        question: 'Do you write website copy and SEO articles?',
        answer: 'Yes. We write homepage/service page copy, product descriptions, landing pages, ad copy, and helpful SEO blog content.',
      },
      {
        question: 'Can you match a formal B2B or friendly retail tone?',
        answer: 'Absolutely—from corporate tax advisory (like Chapa Kazi) to warm everyday food brands (like RotiWala).',
      },
      {
        question: 'Is content proofread and original?',
        answer: 'Yes. Every deliverable is reviewed for clarity, accuracy, brand voice, and natural readability.',
      },
      {
        question: 'Do you provide reel scripts and social captions?',
        answer: 'Yes. Hook-focused scripts, carousel copy, captions, and hashtag sets are all part of our copywriting workflow.',
      },
    ],
  },

  'ui-ux-product-design': {
    visualType: 'creative',
    eyebrow: 'Creative Studio',
    headline: 'UI/UX Design',
    headlineHighlight: 'Effortless by Design.',
    storyTitle: 'Interfaces that feel intuitive on the very first tap.',
    storyBody:
      'Great digital products remove friction. We map clear user journeys, wireframes, design systems, and clickable Figma prototypes so developers build faster and customers enjoy using your product.',
    benefits: [
      {
        title: 'Fewer Drop-Offs',
        desc: 'Clear hierarchy and thoughtful layouts keep visitors focused on completing enquiries or purchases.',
      },
      {
        title: 'Faster Engineering Handoff',
        desc: 'Structured component libraries and responsive Figma frames eliminate guesswork during development.',
      },
      {
        title: 'Mobile-First Thinking',
        desc: 'Every screen is designed for comfortable thumb navigation across phones, tablets, and desktops.',
      },
      {
        title: 'Scalable Design Systems',
        desc: 'Consistent typography, colors, and UI states make future feature updates effortless.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['rotiwala', 'chapa-kazi'],
    recommendedPackageSlugs: ['startup-setup', 'premium'],
    defaultRelatedSlugs: ['website-development', 'web-application-development', 'mobile-app-development'],
    faqs: [
      {
        question: 'Do you deliver interactive Figma prototypes?',
        answer: 'Yes. We provide clickable prototypes so you can experience user flows before development begins.',
      },
      {
        question: 'Can you redesign an existing app or dashboard?',
        answer: 'Yes. We audit usability issues and deliver clean modern UI upgrades without losing critical workflows.',
      },
      {
        question: 'Do you work directly with our developers?',
        answer: 'Yes—either hand off cleanly to your team or build it end-to-end with DigiBuddy4U engineers.',
      },
      {
        question: 'Are mobile and desktop views both included?',
        answer: 'Yes. Responsive layouts for desktop, tablet, and mobile are standard in our UI/UX process.',
      },
    ],
  },

  'website-development': {
    visualType: 'website',
    eyebrow: 'Technology & Automation',
    headline: 'Websites Built',
    headlineHighlight: 'to Convert.',
    storyTitle: 'Fast, responsive websites engineered to turn visitors into enquiries.',
    storyBody:
      'Your website is your 24/7 digital showroom. We craft clean, custom-built business websites optimized for mobile speed, search engine indexing, crisp storytelling, and instant WhatsApp/form conversions.',
    benefits: [
      {
        title: 'Built for Speed & SEO',
        desc: 'Lightweight code, semantic HTML, clean URLs, and mobile responsiveness help pages load quickly and rank cleanly.',
      },
      {
        title: 'Tailored to Your Brand',
        desc: 'Custom layouts reflecting your real identity—never stiff cookie-cutter templates that look like everyone else.',
      },
      {
        title: 'Frictionless Lead Capture',
        desc: 'Direct WhatsApp buttons, click-to-call links, and clean contact forms turn browsing into real conversations.',
      },
      {
        title: 'Easy to Grow Later',
        desc: 'Modular architecture lets you add new services, pages, blogs, or integrations smoothly over time.',
      },
    ],
    roadmap: [
      { step: '01', title: 'Scope & Sitemap', desc: 'Map out target pages, buyer questions, calls-to-action, and reference inspiration.' },
      { step: '02', title: 'UI Design', desc: 'Craft clean desktop and mobile layouts aligned with your brand colors and typography.' },
      { step: '03', title: 'Clean Engineering', desc: 'Develop responsive frontend code, SEO metadata, schema markup, and fast asset optimization.' },
      { step: '04', title: 'QA & Launch', desc: 'Test across mobile, tablet, and desktop browsers, connect your domain, and verify live speed.' },
    ],
    relatedPortfolioIds: ['rotiwala', 'chapa-kazi', 'zam-zam-jewellers'],
    recommendedPackageSlugs: ['startup-setup', 'premium'],
    defaultRelatedSlugs: ['seo-online-presence', 'ui-ux-product-design', 'website-maintenance-support'],
    faqs: [
      {
        question: 'Will my website work smoothly on mobile phones?',
        answer: 'Yes. Every website we build is designed mobile-first and tested across phones, tablets, and large screens.',
      },
      {
        question: 'Is basic SEO setup included?',
        answer: 'Yes. Page titles, meta descriptions, sitemap, robots.txt, mobile usability, and clean heading hierarchy are built in.',
      },
      {
        question: 'Can you integrate WhatsApp chat and Google Maps?',
        answer: 'Yes. Direct WhatsApp buttons, enquiry forms, and verified Google Maps pins are standard options.',
      },
      {
        question: 'How long does a standard business website take?',
        answer: 'Depending on page count and content readiness, most business websites launch within 2–4 weeks.',
      },
    ],
  },

  'web-application-development': {
    visualType: 'software',
    eyebrow: 'Technology & Automation',
    headline: 'Web Applications',
    headlineHighlight: 'Built to Scale.',
    storyTitle: 'Custom browser-based platforms tailored to your exact operations.',
    storyBody:
      'When spreadsheets and generic tools slow your team down, we engineer secure, modern web apps—client portals, booking systems, admin dashboards, and internal tools built around how your business actually works.',
    benefits: [
      {
        title: 'Tailored Workflows',
        desc: 'Every screen, role, and permission matches your real operational steps instead of forcing workarounds.',
      },
      {
        title: 'Modern Full-Stack Architecture',
        desc: 'Built using reliable React, Node.js, REST APIs, and scalable cloud databases for smooth performance.',
      },
      {
        title: 'Role-Based Security',
        desc: 'Clean authentication, access controls, and data validation keep sensitive business data protected.',
      },
      {
        title: 'Ready for Future Features',
        desc: 'Maintainable code structure supports new modules, integrations, and reporting as your team expands.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['chapa-kazi', 'rotiwala'],
    recommendedPackageSlugs: ['premium'],
    defaultRelatedSlugs: ['custom-software-development', 'ui-ux-product-design', 'website-maintenance-support'],
    faqs: [
      {
        question: 'What kind of web applications do you build?',
        answer: 'Admin panels, CRM systems, booking platforms, order dashboards, vendor portals, and custom SaaS MVPs.',
      },
      {
        question: 'Can you integrate payment gateways and WhatsApp APIs?',
        answer: 'Yes. We regularly integrate Razorpay/payment gateways, email alerts, cloud storage, and WhatsApp notifications.',
      },
      {
        question: 'Do we get full ownership of the codebase?',
        answer: 'Yes. Upon project completion and final sign-off, you own your custom code and deployment assets.',
      },
      {
        question: 'Can you maintain and upgrade the app post-launch?',
        answer: 'Yes. We offer ongoing technical support, bug fixes, security updates, and new feature sprints.',
      },
    ],
  },

  'mobile-app-development': {
    visualType: 'software',
    eyebrow: 'Technology & Automation',
    headline: 'Mobile Apps',
    headlineHighlight: 'In Every Pocket.',
    storyTitle: 'Smooth, reliable mobile experiences for Android and iOS.',
    storyBody:
      'Put ordering, bookings, loyalty, or field operations directly into your customers’ hands with fast, clean mobile applications engineered for daily real-world use.',
    benefits: [
      {
        title: 'Cross-Platform Efficiency',
        desc: 'Build cleanly for Android and iOS from shared modern architecture to shorten time to market.',
      },
      {
        title: 'Instant Notifications',
        desc: 'Push alerts keep customers updated on orders, appointments, and festive offers automatically.',
      },
      {
        title: 'Connected Backend & Admin',
        desc: 'Manage products, orders, users, and content easily from one synced web dashboard.',
      },
      {
        title: 'Store Launch Support',
        desc: 'End-to-end help preparing screenshots, policies, and store submissions for Google Play and App Store.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['rotiwala', 'zam-zam-jewellers'],
    recommendedPackageSlugs: ['premium'],
    defaultRelatedSlugs: ['ui-ux-product-design', 'web-application-development', 'custom-software-development'],
    faqs: [
      {
        question: 'Do you build for both Android and iOS?',
        answer: 'Yes. Using Flutter and modern cross-platform stacks, we ship consistent experiences across both platforms.',
      },
      {
        question: 'Can an app connect to our existing website or database?',
        answer: 'Yes. We design clean APIs so your mobile app, website, and admin panel stay synchronized in real time.',
      },
      {
        question: 'Do you assist with Play Store publishing?',
        answer: 'Yes. We guide build signing, store listing assets, privacy policy setup, and review submission.',
      },
      {
        question: 'Can we start with an MVP first?',
        answer: 'Absolutely. Starting with core features lets you launch faster, gather real feedback, and iterate smartly.',
      },
    ],
  },

  'custom-software-development': {
    visualType: 'software',
    eyebrow: 'Technology & Automation',
    headline: 'Custom Software',
    headlineHighlight: 'Built Around You.',
    storyTitle: 'Automate repetitive operations and gain real-time visibility.',
    storyBody:
      'Generic software forces growing teams into manual spreadsheets. We architect dependable custom ERP modules, billing systems, inventory trackers, and CRM workflows that simplify daily work.',
    benefits: [
      {
        title: 'Eliminate Manual Errors',
        desc: 'Automate billing, stock updates, approvals, and status tracking in one unified source of truth.',
      },
      {
        title: 'Live Business Clarity',
        desc: 'See orders, pending payments, staff tasks, and reports cleanly without chasing Excel files.',
      },
      {
        title: 'Built for Your Team',
        desc: 'Clean, uncluttered screens designed so office and field staff adopt the tool effortlessly.',
      },
      {
        title: 'Dedicated Support',
        desc: 'Direct access to the engineers who built your system whenever your business evolves.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['chapa-kazi', 'rotiwala'],
    recommendedPackageSlugs: ['premium'],
    defaultRelatedSlugs: ['web-application-development', 'ai-business-automation', 'website-maintenance-support'],
    faqs: [
      {
        question: 'Is custom software only for large companies?',
        answer: 'Not at all. Small and mid-sized businesses often see the fastest time savings from simple tailored billing, CRM, or inventory tools.',
      },
      {
        question: 'Can you migrate our existing Excel data?',
        answer: 'Yes. We plan clean data import scripts so your historical records transition safely.',
      },
      {
        question: 'Will our team be trained on how to use it?',
        answer: 'Yes. We provide walkthrough sessions and clear documentation during handover.',
      },
      {
        question: 'How is custom software priced?',
        answer: 'After a short scoping call, we provide a clear milestone-based proposal tailored to exact modules required.',
      },
    ],
  },

  'ecommerce-solutions': {
    visualType: 'website',
    eyebrow: 'Technology & Automation',
    headline: 'E-commerce Stores',
    headlineHighlight: 'Ready to Sell.',
    storyTitle: 'Turn product browsers into confident online buyers.',
    storyBody:
      'We build fast, mobile-first online stores with intuitive product discovery, smooth cart & checkout flows, payment gateway setup, and WhatsApp order support.',
    benefits: [
      {
        title: 'Frictionless Checkout',
        desc: 'Clear pricing, minimal checkout steps, and trusted UPI/card payment gateways reduce cart abandonment.',
      },
      {
        title: 'Mobile-First Storefront',
        desc: 'Sharp product cards, quick filters, and instant search engineered for Instagram & mobile shoppers.',
      },
      {
        title: 'Simple Inventory Control',
        desc: 'Add products, adjust stock, manage coupons, and track orders effortlessly from one dashboard.',
      },
      {
        title: 'Ready for Paid Ads & SEO',
        desc: 'Structured product metadata, clean URLs, and conversion pixels ready to power Meta/Google campaigns.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['rotiwala', 'zam-zam-jewellers'],
    recommendedPackageSlugs: ['startup-setup', 'premium'],
    defaultRelatedSlugs: ['website-development', 'performance-marketing', 'seo-online-presence'],
    faqs: [
      {
        question: 'Which payment gateways do you integrate?',
        answer: 'We integrate Razorpay, UPI, cards, net banking, and Cash-on-Delivery workflows based on your preference.',
      },
      {
        question: 'Can customers order or enquire via WhatsApp too?',
        answer: 'Yes. We can add quick WhatsApp product enquiry buttons alongside standard online checkout.',
      },
      {
        question: 'Will I be able to upload new products myself?',
        answer: 'Yes. You get an intuitive admin interface and walkthrough so managing inventory is simple.',
      },
      {
        question: 'Can you help drive traffic after launch?',
        answer: 'Yes. Pair your store with our Meta Ads, SEO, and Reels services to build steady buyer traffic.',
      },
    ],
  },

  'ai-business-automation': {
    visualType: 'software',
    eyebrow: 'Technology & Automation',
    headline: 'AI & Automation',
    headlineHighlight: 'Work Smarter.',
    storyTitle: 'Save hours every week by automating repetitive lead & customer workflows.',
    storyBody:
      'From instant WhatsApp lead replies and enquiry routing to AI-assisted content workflows and automated follow-ups, we help lean teams respond faster without increasing manual workload.',
    benefits: [
      {
        title: 'Faster Lead Response',
        desc: 'Respond instantly to incoming website, ad, and WhatsApp enquiries so hot prospects never go cold.',
      },
      {
        title: 'Consistent Follow-Ups',
        desc: 'Automated reminders and lead logs ensure no potential customer slips through the cracks.',
      },
      {
        title: 'Connected Business Tools',
        desc: 'Sync forms, Google Sheets, CRMs, email, and WhatsApp cleanly without repetitive copy-pasting.',
      },
      {
        title: 'Practical, ROI-First AI',
        desc: 'We implement reliable automations that solve real day-to-day bottlenecks—not hype.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['rotiwala', 'chapa-kazi'],
    recommendedPackageSlugs: ['growth', 'premium'],
    defaultRelatedSlugs: ['custom-software-development', 'performance-marketing', 'social-media-marketing'],
    faqs: [
      {
        question: 'What can we automate with WhatsApp Business?',
        answer: 'Welcome replies, catalog menus, instant quote routing, appointment confirmations, and enquiry logging.',
      },
      {
        question: 'Do automations replace human staff?',
        answer: 'No. They handle repetitive sorting and instant replies so your team can focus on high-value customer conversations.',
      },
      {
        question: 'Can you connect Meta Lead Ads to Google Sheets or WhatsApp?',
        answer: 'Yes. Incoming leads can flow instantly into your CRM, spreadsheet, and sales team notifications.',
      },
      {
        question: 'Is technical knowledge needed to manage it?',
        answer: 'No. We set everything up cleanly and hand over simple controls with clear guidance.',
      },
    ],
  },

  'website-maintenance-support': {
    visualType: 'website',
    eyebrow: 'Technology & Automation',
    headline: 'Website Support',
    headlineHighlight: 'Always On.',
    storyTitle: 'Keep your website fast, secure, updated, and stress-free.',
    storyBody:
      'Websites need steady care after launch. We handle content edits, speed checks, security patches, backups, uptime monitoring, and bug fixes so your online storefront stays dependable year-round.',
    benefits: [
      {
        title: 'Dependable Uptime & Backups',
        desc: 'Scheduled backups and proactive monitoring catch issues before customers ever notice them.',
      },
      {
        title: 'Quick Content Updates',
        desc: 'Need new banners, pricing updates, festival offers, or new pages? Send a message and we take care of it.',
      },
      {
        title: 'Security & SSL Care',
        desc: 'Routine dependency updates, SSL checks, and malware hygiene keep visitor trust protected.',
      },
      {
        title: 'Continuous Speed Tuning',
        desc: 'Ongoing image optimization and Core Web Vitals checks ensure pages stay snappy over time.',
      },
    ],
    roadmap: DEFAULT_ROADMAP,
    relatedPortfolioIds: ['chapa-kazi', 'rotiwala'],
    recommendedPackageSlugs: ['startup-setup', 'starter'],
    defaultRelatedSlugs: ['website-development', 'seo-online-presence', 'web-application-development'],
    faqs: [
      {
        question: 'Can you maintain a website built by another developer?',
        answer: 'Yes. After a quick technical audit, we can take over updates, speed improvements, and support safely.',
      },
      {
        question: 'How do we request text or image changes?',
        answer: 'Simply message us on WhatsApp or email with the details and we update your site promptly.',
      },
      {
        question: 'Are regular backups included?',
        answer: 'Yes. Periodic backups are part of our maintenance checklist so your site stays recoverable.',
      },
      {
        question: 'Do you also fix bugs and mobile layout glitches?',
        answer: 'Yes. Responsive fixes, broken links, form errors, and browser compatibility issues are all covered.',
      },
    ],
  },
};

export function getServiceEnhancement(slug) {
  return (
    SERVICE_ENHANCEMENTS[slug] || {
      visualType: 'website',
      eyebrow: 'DigiBuddy4U Service',
      headline: 'Built for Real',
      headlineHighlight: 'Business Growth.',
      storyTitle: 'Practical strategy paired with dependable execution.',
      storyBody:
        'We combine clear planning, creative craft, and reliable engineering to help Ahmedabad, Gujarat, and pan-India brands stand out and generate consistent enquiries.',
      benefits: [
        { title: 'Tailored Execution', desc: 'Built specifically around your business model and audience.' },
        { title: 'Clear Milestones', desc: 'Transparent deliverables and pre-approval before every launch.' },
        { title: 'Direct Communication', desc: 'Fast updates via WhatsApp, calls, and scheduled check-ins.' },
        { title: 'Long-Term Focus', desc: 'Foundations designed to keep delivering value as your brand grows.' },
      ],
      roadmap: DEFAULT_ROADMAP,
      relatedPortfolioIds: ['chapa-kazi', 'rotiwala', 'zam-zam-jewellers'],
      recommendedPackageSlugs: ['starter', 'growth', 'premium'],
      defaultRelatedSlugs: ['social-media-marketing', 'website-development', 'seo-online-presence'],
      faqs: [
        {
          question: 'How do we get started?',
          answer: 'Send us a quick WhatsApp message or submit the enquiry form below to schedule a complimentary discovery call.',
        },
        {
          question: 'Do you work with businesses outside Ahmedabad?',
          answer: 'Yes. We are based in Ahmedabad, Gujarat and actively serve clients across India and the UAE.',
        },
      ],
    }
  );
}

/**
 * Verified deliverable breakdown for all 4 official DigiBuddy4U packages.
 * Strictly sourced from packagesCatalog.js — zero invented prices, ad splits,
 * timelines, or contractual commitments.
 */

export const PACKAGE_DETAIL_GROUPS = {
  'startup-setup': {
    summaryStats: [
      { label: 'Setup Scope', value: 'Website + GBP + WA' },
      { label: 'Social Profiles', value: 'IG, FB & LinkedIn' },
      { label: 'Video Production', value: '1 Model Ad Shoot' },
      { label: 'Billing', value: 'One-Time Fee' },
    ],
    feeSplitNote: {
      title: 'What Your ₹15,000 One-Time Fee Covers',
      agencyFee:
        'Covers business website setup, Google Business Profile (GBP) setup, WhatsApp Business setup, social account setup & optimization, bio/brand copy, plus planning, script writing, direction & editing for 1 model advertisement shoot.',
      separateCosts:
        'Domain registration, annual hosting renewals, and any paid advertising media spend paid directly to ad networks are NOT included.',
    },
    groups: [
      {
        id: 'content-production',
        title: 'Content Production',
        items: [
          {
            title: 'Advertisement Script & Content Messaging',
            qty: '1 Ad Script + Profile Copy',
            method: 'Agency Copywriting',
            image: '/images/addons/catalog-design.webp',
            inclusions: [
              'Advertisement script writing tailored for your launch ad',
              'Shoot concept planning and visual storyboarding',
              'Content writing, brand messaging, bio copy & SEO business descriptions',
            ],
            limitation: 'Covers launch setup copy; ongoing monthly posting calendars are not included.',
          },
        ],
      },
      {
        id: 'shooting',
        title: 'Photography & Video Shooting',
        items: [
          {
            title: '1 Model Advertisement Shoot',
            qty: '1 Ad Shoot (1 Model)',
            method: 'On-Set Directed Shoot',
            image: '/images/packages/model-reels.webp',
            inclusions: [
              '1 model arranged for your launch advertisement shoot',
              'Creative direction during shoot execution',
              'Professional guidance for confident brand presentation',
            ],
            limitation: 'Additional models, extra shoot days, or ongoing monthly shoots require add-ons or a retainer.',
          },
        ],
      },
      {
        id: 'post-production',
        title: 'Post-Production & Editing',
        items: [
          {
            title: 'Professional Video Editing',
            qty: '1 Ad Video',
            method: 'Studio Post-Production',
            image: '/images/addons/ai-reel-editing.webp',
            inclusions: [
              'Editing of the captured model advertisement shoot footage',
              'Clean cuts, pacing, and final delivery after review',
              'Full review before final handover',
            ],
            limitation: 'Ongoing reel editing batches are available as separate monthly plans or add-ons.',
          },
        ],
      },
      {
        id: 'branding-smm',
        title: 'Branding & Social Media Management',
        items: [
          {
            title: 'Business Website Setup (Mobile-Ready)',
            qty: '1 Setup',
            method: 'Responsive Web Build',
            image: '/images/addons/website-basic.webp',
            inclusions: [
              'Modern responsive landing website structure for mobile & desktop',
              'Structured business overview ready to share with customers',
              'Login credentials & handover guidance included',
            ],
            limitation: 'Domain registration & annual hosting third-party renewals are billed separately.',
          },
          {
            title: 'Google Business Profile (GBP) Setup',
            qty: '1 Profile',
            method: 'Local SEO Configuration',
            image: '/images/addons/google-profile-setup.webp',
            inclusions: [
              'Complete Google Business Profile setup & verification guidance',
              'Business categories, contact buttons & SEO keyword descriptions',
              'Platform notification setup & local discovery readiness',
            ],
            limitation: 'Verification timelines depend on Google.',
          },
          {
            title: 'WhatsApp Business Account Setup',
            qty: '1 Account',
            method: 'Channel Configuration',
            image: '/images/addons/whatsapp-business-setup.webp',
            inclusions: [
              'WhatsApp Business profile configuration & branding',
              'Automated quick replies for faster enquiry handling',
              'Click-to-WhatsApp integration setup',
            ],
            limitation: 'Third-party Meta verification/API SaaS fees are not included.',
          },
          {
            title: 'Social Media Accounts & Profile Optimization',
            qty: 'IG, FB & LinkedIn',
            method: 'Account & Profile Setup',
            image: '/images/packages/social-posts-carousels.webp',
            inclusions: [
              'Account setup across Instagram, Facebook & LinkedIn',
              'Profile branding guidance (logo formatting, banners, cohesive look)',
              'Bio, contact details & business information optimization',
            ],
            limitation: 'Does not include ongoing monthly posting or community management.',
          },
        ],
      },
      {
        id: 'paid-ads',
        title: 'Paid Advertising',
        items: [
          {
            title: 'Ad Account & Pixel Readiness',
            qty: 'Readiness Only',
            method: 'Technical Setup',
            image: '/images/addons/meta-ads.webp',
            inclusions: [
              'Ad account setup and pixel readiness so future campaigns can launch smoothly',
            ],
            limitation: 'Active campaign management and paid advertising media spend are NOT included.',
          },
        ],
      },
      {
        id: 'reporting-strategy',
        title: 'Reporting & Strategy',
        items: [
          {
            title: 'Brand Launch Roadmap & Handover',
            qty: '1 Handover Report',
            method: 'Consultation & Documentation',
            image: '/images/addons/seo-advance-on-page-and-off-page.webp',
            inclusions: [
              'Complete digital footprint & competitor profiling',
              'Brand launch roadmap and posting guidance',
              'Handover report with login credentials & operational guidance',
            ],
            limitation: 'One-time setup handover; no recurring monthly analytics reporting.',
          },
        ],
      },
    ],
    includedExpenses: [
      '1 model arranged for the launch advertisement shoot',
      'Website, GBP, WhatsApp Business & social profile setup labor',
      'Script writing, storyboard planning, shoot direction & video editing',
    ],
    durationAndDelivery: {
      billing: 'One-Time Investment (Not a Monthly Subscription)',
      commitment: 'One-Time Setup',
      note: 'Final delivery takes place after client review and sign-off on profile details, website structure, and the launch ad video.',
    },
  },

  starter: {
    summaryStats: [
      { label: 'Reels / Month', value: '6 Reels' },
      { label: 'Posts / Month', value: '9 Posts' },
      { label: 'Platforms', value: 'IG & Facebook' },
      { label: 'Commitment', value: 'Min. 3 Months' },
    ],
    feeSplitNote: {
      title: 'What Your ₹10,000 / Month Retainer Covers',
      agencyFee:
        'Covers 6 AI-generated or raw/lifestyle reels, 9 branded posts, script writing, content writing, editing, captions, hashtags, monthly calendar, scheduled publishing, audit & monthly summary.',
      separateCosts:
        'On-location shooting team, Meta Ads budget/management, website setup, and influencer collaborations are NOT included.',
    },
    groups: [
      {
        id: 'content-production',
        title: 'Content Production',
        items: [
          {
            title: 'AI-Generated or Raw / Lifestyle Reels',
            qty: '6 Reels / Month',
            method: 'AI-Generated or Client Raw Clips',
            image: '/images/addons/ugc-videos.webp',
            inclusions: [
              '6 vertical reels per month created from AI visuals or client-supplied raw/lifestyle clips',
              'Reel script writing and hook creation for retention',
              '100% pre-approval before scheduling or publishing',
            ],
            limitation: 'No on-location shooting team, model booking, or influencer collaboration included.',
          },
          {
            title: 'Social Media Posts',
            qty: '9 Posts / Month',
            method: 'Branded Design Templates',
            image: '/images/packages/social-posts-carousels.webp',
            inclusions: [
              '9 custom branded social media posts for Instagram & Facebook',
              'Professional content writing across all creatives',
              'Revisions included on draft creatives before publishing',
            ],
            limitation: 'Carousel or meme batches are specific to the Expansion plan (can be requested as add-ons).',
          },
        ],
      },
      {
        id: 'shooting',
        title: 'Photography & Video Shooting',
        items: [
          {
            title: 'On-Location Shooting Team',
            qty: 'Not Included',
            method: 'Uses Client Raw / AI / Stock Media',
            image: '/images/addons/corporate-videos-shoot-on-iphone.webp',
            inclusions: [
              'Client uploads raw photos/video clips in a shared Google Drive folder',
              'Team transforms uploaded or AI assets into polished monthly reels',
            ],
            limitation: 'Physical camera/iPhone shoot days are billed separately via Video & Production add-ons.',
          },
        ],
      },
      {
        id: 'post-production',
        title: 'Post-Production & Editing',
        items: [
          {
            title: 'Video Editing & Audio Sync',
            qty: '6 Reels / Month',
            method: 'Agency Post-Production',
            image: '/images/addons/ai-reel-editing.webp',
            inclusions: [
              'Video editing and audio sync across all 6 monthly reels',
              'Revisions included during the pre-approval review window',
            ],
            limitation: 'Extra reels beyond 6/month are billed separately as add-ons.',
          },
        ],
      },
      {
        id: 'branding-smm',
        title: 'Branding & Social Media Management',
        items: [
          {
            title: 'Instagram & Facebook Management',
            qty: '2 Platforms',
            method: 'Scheduled Publishing & Optimization',
            image: '/images/addons/logo-design.webp',
            inclusions: [
              'Monthly content calendar and structured posting schedule',
              'Peak-hour scheduled posting & publishing across IG & FB',
              'Engaging captions writing & niche-specific hashtag research',
              'Basic monitoring, profile optimization & account audit suggestions',
            ],
            limitation: 'Delegated partner access only (passwords never required). Website/GBP setup not included.',
          },
        ],
      },
      {
        id: 'paid-ads',
        title: 'Paid Advertising',
        items: [
          {
            title: 'Meta Ads Campaigns',
            qty: 'Not Included',
            method: 'Available as On-Demand Add-On',
            image: '/images/addons/meta-ads.webp',
            inclusions: [
              'Organic foundation package focused purely on consistent content & profile strength',
            ],
            limitation: 'Meta ad spend and campaign management are excluded; available as an add-on or inside Expansion.',
          },
        ],
      },
      {
        id: 'reporting-strategy',
        title: 'Reporting & Strategy',
        items: [
          {
            title: 'Account Audit & Monthly Summary',
            qty: '1 Report / Month',
            method: 'Monthly Review',
            image: '/images/addons/seo-advance-on-page-and-off-page.webp',
            inclusions: [
              'Social media account audit & baseline profile improvement suggestions',
              'Monthly reach and engagement performance summary',
            ],
            limitation: 'Does not include paid ads ROI reporting (no active ads in this plan).',
          },
        ],
      },
    ],
    includedExpenses: [
      'Monthly content writing, script writing, design templates, editing & scheduling labor',
      'Draft creative and caption revisions before publishing',
    ],
    durationAndDelivery: {
      billing: 'Billed Monthly (paid in advance each cycle)',
      commitment: 'Minimum 3 Months',
      note: 'Content calendar, edits & scheduled posting follow the monthly production cycle with 100% pre-approval before anything goes live.',
    },
  },

  growth: {
    summaryStats: [
      { label: 'Reels / Month', value: '3 Model + 2 Founder' },
      { label: 'Creatives / Month', value: '15 Total' },
      { label: 'Meta Ads', value: '2 Campaigns' },
      { label: 'Commitment', value: 'Min. 3 Months' },
    ],
    feeSplitNote: {
      title: 'Agency Fee vs. Paid Ad Budget (Important)',
      agencyFee:
        '₹20,000 / month covers agency strategy, 3 model-based reels, 2 founder-face reels, 15 posts/carousels/memes, shoot direction, editing, IG/FB management, and setup/management of 2 Meta Ads campaigns.',
      separateCosts:
        'Paid advertising media spend is NOT included in ₹20,000/month and is paid directly to Meta by the client (client choice — e.g. ₹5,000–₹15,000/mo suggested reference in catalog).',
    },
    groups: [
      {
        id: 'content-production',
        title: 'Content Production',
        items: [
          {
            title: 'Model-Based Reels',
            qty: '3 Reels / Month',
            method: 'Model-Led Video Production',
            image: '/images/packages/model-reels.webp',
            inclusions: [
              '3 model-based reels designed for high engagement and brand visibility',
              'Creative concept, shoot planning & script writing included',
              'Pre-approval before scheduling and publishing',
            ],
            limitation: 'High-tier celebrity endorsements & out-of-city travel are excluded without prior agreement.',
          },
          {
            title: 'Founder-Face Reels',
            qty: '2 Reels / Month',
            method: 'Founder-Led Speaking Reels',
            image: '/images/packages/founder-reels.webp',
            inclusions: [
              '2 founder-face advertisement reels focused on building audience trust',
              'Script writing, hook planning & story angles included',
            ],
            limitation: 'Requires founder participation during scheduled filming sessions.',
          },
          {
            title: 'Posts, Carousels & Trending Memes',
            qty: '15 Creatives / Month',
            method: 'Custom Branded Graphic Design',
            image: '/images/packages/social-posts-carousels.webp',
            inclusions: [
              '10 regular social media posts aligned with brand aesthetics',
              '3 high-value carousel posts (educational or product deep dive)',
              '2 meme / trending posts tailored to your niche',
            ],
            limitation: 'Revisions included before publishing; extra creatives billed as add-ons.',
          },
        ],
      },
      {
        id: 'shooting',
        title: 'Photography & Video Shooting',
        items: [
          {
            title: 'Professional Video Shoot & Direction',
            qty: 'All 5 Monthly Reels',
            method: 'Planned On-Set Shoot Direction',
            image: '/images/addons/corporate-videos-shoot-on-camera.webp',
            inclusions: [
              'Creative concept, shoot planning & video direction for model and founder reels',
              'Script writing for all 5 reels before shoot execution',
            ],
            limitation: 'Out-of-city travel expenses require prior agreement; celebrity endorsements excluded.',
          },
        ],
      },
      {
        id: 'post-production',
        title: 'Post-Production & Editing',
        items: [
          {
            title: 'Video Editing & Final Production',
            qty: '5 Reels / Month',
            method: 'Studio Post-Production',
            image: '/images/addons/ai-reel-editing.webp',
            inclusions: [
              'Full video editing, pacing, captions & final reel production',
              'Draft review and revisions included before scheduling',
            ],
            limitation: 'Additional reels beyond 5/month are billed separately.',
          },
        ],
      },
      {
        id: 'branding-smm',
        title: 'Branding & Social Media Management',
        items: [
          {
            title: 'Complete IG & FB Management',
            qty: '2 Platforms',
            method: 'End-to-End Social Management',
            image: '/images/addons/logo-design.webp',
            inclusions: [
              'Monthly content calendar, content writing, captions & targeted hashtag research',
              'Peak-hour post scheduling, publishing & account optimization (grid, highlights, bio)',
              'Priority lead forwarding & response guidance',
            ],
            limitation: 'Delegated Meta Business Suite partner access required (no passwords shared).',
          },
        ],
      },
      {
        id: 'paid-ads',
        title: 'Paid Advertising',
        items: [
          {
            title: 'Meta Ads Campaigns',
            qty: '2 Campaigns / Month',
            method: 'Facebook & Instagram Ads Manager',
            image: '/images/addons/meta-ads.webp',
            inclusions: [
              'Setup, configuration & management for 2 Meta Ads campaigns (lead, traffic, or message ads)',
              'Audience targeting, retargeting setup & continuous monitoring',
              'Campaign optimization & performance reporting',
            ],
            limitation: 'Ad spend is paid directly to Meta by client — NOT included in the ₹20,000 retainer.',
          },
        ],
      },
      {
        id: 'reporting-strategy',
        title: 'Reporting & Strategy',
        items: [
          {
            title: 'Account Optimization & ROI Report',
            qty: '1 Report / Month',
            method: 'Analytics & Strategy Review',
            image: '/images/addons/seo-advance-on-page-and-off-page.webp',
            inclusions: [
              'Competitor angle analysis & professional social media strategic guidance',
              'Monthly comprehensive social performance & Meta Ads ROI report',
              'Next-month growth recommendations',
            ],
            limitation: 'Covers Instagram, Facebook & Meta Ads managed inside this plan.',
          },
        ],
      },
    ],
    includedExpenses: [
      'Model shoot & founder video direction labor inside the monthly retainer',
      'Agency management fee for 2 Meta Ads campaigns',
      'Content writing, script writing, design, editing & publishing labor',
    ],
    durationAndDelivery: {
      billing: 'Billed Monthly (paid in advance each cycle)',
      commitment: 'Minimum 3 Months',
      note: 'Runs on a repeating monthly cycle: audit & assets → calendar & scripts → production → pre-approval → publishing, ads launch & monthly reporting.',
    },
  },

  premium: {
    summaryStats: [
      { label: 'Total Reels', value: '6 Model + 4 Influencer' },
      { label: 'Meta Ads', value: '6 Campaigns Run' },
      { label: 'Expenses', value: 'All-In Included*' },
      { label: 'Billing', value: 'Per Campaign' },
    ],
    feeSplitNote: {
      title: 'All-Inclusive ₹80,000 / Campaign Pricing',
      agencyFee:
        'Includes agency production, strategy, direction, editing, social media management & Meta Ads management for 10 reels and 6 Meta Ads campaigns.',
      separateCosts:
        'Listed production & ad expenses are ALL INCLUDED inside ₹80,000 (no separate invoices for Influencer fees, Model fees, Meta Ads budget, Travel, Studio rental, or Props/Costumes). Note: exact internal rupee split is defined in the campaign plan — optional ad spend top-ups beyond the campaign plan are separate.',
    },
    groups: [
      {
        id: 'content-production',
        title: 'Content Production',
        items: [
          {
            title: 'Model-Based High-Conversion Reels',
            qty: '6 Reels',
            method: 'Model-Led Studio / Location Shoot',
            image: '/images/packages/model-reels.webp',
            inclusions: [
              '6 professionally produced model-based reels',
              'Creative concepts, storyboarding & script writing with tested hook frameworks',
              'Model booking charges INCLUDED inside ₹80,000',
            ],
            limitation: 'Custom reels beyond the defined 10-reel campaign scope are billed separately.',
          },
          {
            title: 'Influencer Collaboration Reels',
            qty: '4 Reels',
            method: 'Creator Collaboration Production',
            image: '/images/addons/influencer-marketing.webp',
            inclusions: [
              '4 influencer collaboration reels aligned to your target audience',
              'Full concept, shoot planning, script & creative direction',
              'Influencer collaboration fees INCLUDED inside ₹80,000',
            ],
            limitation: 'Influencer lineup & script drafts require client approval prior to execution.',
          },
        ],
      },
      {
        id: 'shooting',
        title: 'Photography & Video Shooting',
        items: [
          {
            title: 'End-to-End Video Production',
            qty: '10 Total Reels',
            method: 'Full On-Set Direction & Setup',
            image: '/images/addons/corporate-videos-shoot-on-camera.webp',
            inclusions: [
              'Professional shoot planning, storyboarding & on-set video direction',
              'Location / studio rental charges INCLUDED',
              'Travel, transportation, props & costumes INCLUDED',
            ],
            limitation: 'Scope covers the defined 10-reel campaign production.',
          },
        ],
      },
      {
        id: 'post-production',
        title: 'Post-Production & Editing',
        items: [
          {
            title: 'Premium Editing & Sound Design',
            qty: '10 Reels',
            method: 'Advanced Post-Production',
            image: '/images/addons/ai-reel-editing.webp',
            inclusions: [
              'Premium video editing, sound design & dynamic typography',
              'Unlimited revisions during the review window before publishing',
            ],
            limitation: 'Extra deliverables outside the 10-reel scope are billed separately.',
          },
        ],
      },
      {
        id: 'branding-smm',
        title: 'Branding & Social Media Management',
        items: [
          {
            title: 'Omnichannel Social Media Management',
            qty: 'Full Suite',
            method: 'End-to-End Account Management',
            image: '/images/packages/social-posts-carousels.webp',
            inclusions: [
              'Complete social media content strategy, monthly calendar & posting schedule',
              'Professional content writing, captions & custom hashtag research',
              'Priority community management & immediate high-intent lead alerts',
              'Creative & brand communication guidance',
            ],
            limitation: 'Requires delegated Meta Business Suite ad account & page access.',
          },
        ],
      },
      {
        id: 'paid-ads',
        title: 'Paid Advertising',
        items: [
          {
            title: 'Meta Ads Campaigns Run',
            qty: '6 Campaigns',
            method: 'Full-Funnel Meta Advertising',
            image: '/images/addons/meta-ads.webp',
            inclusions: [
              'Strategy, setup, funnel architecture & management for 6 Meta Ads campaigns',
              'In-depth audience research, lookalike & geographic targeting',
              'Continuous monitoring, CPA controls & performance optimization',
              'Meta Ads budget / advertising spend INCLUDED inside ₹80,000',
            ],
            limitation: 'Optional ad spend top-ups beyond the campaign plan (if requested separately) are extra.',
          },
        ],
      },
      {
        id: 'reporting-strategy',
        title: 'Reporting & Strategy',
        items: [
          {
            title: 'Brand Positioning & Executive Reporting',
            qty: 'Campaign + Monthly',
            method: 'Senior Growth Consultation',
            image: '/images/addons/logo-design.webp',
            inclusions: [
              'Full brand positioning, competitor teardown & category strategy',
              'Creative campaign planning & digital growth recommendations',
              'Executive campaign performance reporting with ROI insights',
            ],
            limitation: 'Exact deliverable schedule is aligned during the pre-production briefing.',
          },
        ],
      },
    ],
    includedExpenses: [
      'Influencer Collaboration Fees',
      'Model Fees / Model Booking Charges',
      'Meta Ads Budget / Advertising Spend',
      'Travel & Transportation Expenses',
      'Location / Studio Rental Charges',
      'Props, Costumes & Production Setup',
    ],
    durationAndDelivery: {
      billing: 'Per Campaign (₹80,000 All-In)',
      commitment: 'Per Campaign',
      note: 'Executed end-to-end across strategy, pre-production approval, filming, editing, launch & campaign performance reporting.',
    },
  },
};

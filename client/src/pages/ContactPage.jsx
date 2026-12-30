import React from 'react';
import { Mail, Phone, MessageCircle, MapPin, ShieldCheck, CheckCircle2, Navigation, ExternalLink } from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedInIcon } from '../components/common/SocialIcons';
import SEO from '../components/common/SEO';
import SectionHeader from '../components/common/SectionHeader';
import ContactForm from '../components/ui/ContactForm';
import Badge from '../components/common/Badge';
import { BRAND } from '../utils/brandConstants';
import { useSiteSettings } from '../context/SiteSettingsContext';
import {
  getOrganizationSchema,
  getProfessionalServiceSchema,
  getBreadcrumbSchema,
} from '../utils/seoConfig';

const SERVICE_AREAS = ['Ahmedabad', 'Gandhinagar', 'Gujarat', 'Pan-India'];

export default function ContactPage() {
  const { settings } = useSiteSettings();

  const rawAddress = (settings.address || '').trim();
  const isSpecificAddress = Boolean(rawAddress && rawAddress.toLowerCase() !== 'india');
  const displayLocation = isSpecificAddress ? rawAddress : BRAND.address;
  const mapQuery =
    displayLocation === BRAND.address
      ? 'Shivalik Shilp, Sanidhya, Ahmedabad, Gujarat 380058'
      : displayLocation;
  const encodedMapQuery = encodeURIComponent(mapQuery);
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodedMapQuery}&z=16&output=embed`;
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedMapQuery}`;
  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedMapQuery}`;

  return (
    <>
      <SEO
        title="Contact DigiBuddy4U | Digital Marketing Agency Ahmedabad"
        description={`Contact DigiBuddy4U in Ahmedabad, Gujarat for social media marketing, Meta ads, SEO, and website development. Call or WhatsApp ${settings.phone} or email ${settings.email}.`}
        keywords="Contact Digital Marketing Agency Ahmedabad, Website Development Quote Ahmedabad, Meta Ads Consultation Gujarat, DigiBuddy4U Contact"
        canonical="/contact"
        schema={[
          getOrganizationSchema(),
          getProfessionalServiceSchema(),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact' },
          ]),
        ]}
      />

      {/* Header Banner */}
      <section className="bg-white text-navy-950 py-12 sm:py-16 lg:py-20 relative overflow-hidden border-b border-slate-100">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="site-container relative z-10 text-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight max-w-4xl mx-auto leading-tight text-navy-950">
            Let’s Build Something <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">Exceptional.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Have a question, need a quote, or want to discuss scaling your brand’s social footprint? Our senior marketing team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-surface-light">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
            {/* Left Column: Direct Contact Info & Guarantees (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <Badge variant="blue" className="mb-3">
                  Direct Channels
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy-900 leading-snug">
                  Fast Responses. <br />
                  <span className="text-primary">Zero Corporate Runaround.</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-content-muted leading-relaxed">
                  We value your time. Serving startups and established brands across <strong>Ahmedabad, Gandhinagar, Gujarat &amp; Pan-India</strong>—choose your preferred channel below or complete the inquiry form.
                </p>
              </div>

              {/* Contact Method Cards */}
              <div className="space-y-4">
                {/* WhatsApp */}
                <a
                  href={settings.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-[#25D366] transition-all flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#25D366]">
                      Fastest Response (Instant)
                    </span>
                    <h3 className="text-base font-bold text-navy-900">
                      WhatsApp Chat
                    </h3>
                    <p className="text-sm text-content-muted mt-0.5">
                      {settings.phone}
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${settings.email}`}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-primary transition-all flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      Official Inquiries
                    </span>
                    <h3 className="text-base font-bold text-navy-900">
                      Email Desk
                    </h3>
                    <p className="text-sm text-content-muted mt-0.5">
                      {settings.email}
                    </p>
                  </div>
                </a>

                {/* Phone Call */}
                <a
                  href={`tel:${settings.phone}`}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-accent-yellow transition-all flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent-yellow/15 text-navy-900 group-hover:bg-accent-yellow transition-colors flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
                      Direct Voice Line
                    </span>
                    <h3 className="text-base font-bold text-navy-900">
                      Direct Phone
                    </h3>
                    <p className="text-sm text-content-muted mt-0.5">
                      {settings.phone}
                    </p>
                  </div>
                </a>

                {/* Location Anchor */}
                <a
                  href="#location-map"
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-cyan-accent transition-all flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-light text-navy-900 group-hover:bg-cyan-accent group-hover:text-navy-950 transition-colors flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-hover">
                      Our Location
                    </span>
                    <h3 className="text-base font-bold text-navy-900">
                      {displayLocation}
                    </h3>
                    <p className="text-xs font-semibold text-primary mt-1 inline-flex items-center gap-1 group-hover:underline">
                      <span>View on Google Map</span>
                      <span aria-hidden="true">↓</span>
                    </p>
                  </div>
                </a>
              </div>

              {/* Social Channels Connect Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-card-soft space-y-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-primary block">
                  Follow Us Online
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Catch our latest vertical video reels, marketing breakdowns, and agency announcements:
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={settings.socials?.instagram || BRAND.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:text-pink-600 hover:border-pink-300 hover:bg-pink-50 text-xs font-semibold transition-all group"
                  >
                    <InstagramIcon className="w-4 h-4 text-pink-500 group-hover:scale-110 transition-transform" />
                    <span>Instagram</span>
                  </a>

                  <a
                    href={settings.socials?.facebook || BRAND.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:text-[#1877F2] hover:border-blue-300 hover:bg-blue-50 text-xs font-semibold transition-all group"
                  >
                    <FacebookIcon className="w-4 h-4 text-[#1877F2] group-hover:scale-110 transition-transform" />
                    <span>Facebook</span>
                  </a>

                  <a
                    href={settings.socials?.linkedin || BRAND.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:text-[#0A66C2] hover:border-sky-300 hover:bg-sky-50 text-xs font-semibold transition-all group"
                  >
                    <LinkedInIcon className="w-4 h-4 text-[#0A66C2] group-hover:scale-110 transition-transform" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="p-6 rounded-2xl bg-white text-navy-950 space-y-3.5 border border-slate-200/90 shadow-card-soft">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <ShieldCheck className="w-4 h-4" />
                  <span>The DigiBuddy Commitment</span>
                </div>
                <div className="space-y-2 text-xs text-slate-600 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>Average reply time: under 2 hours during business hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>Complimentary 20-minute brand audit call</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>Strict privacy protection for your project details</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Contact Form (7 cols) */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Location & Interactive Google Map Section */}
      <section
        id="location-map"
        aria-labelledby="location-map-heading"
        className="py-12 sm:py-16 lg:py-20 bg-white border-t border-slate-100 scroll-mt-24"
      >
        <div className="site-container">
          <SectionHeader
            title="Find Us in"
            titleHighlight="Ahmedabad"
            description="Based in Ahmedabad, Gujarat, we partner with local businesses and growing brands across Gujarat and India."
            align="center"
            className="mb-8 sm:mb-10"
          />

          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-card-soft overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Location Info Card */}
            <div className="lg:col-span-4 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-7 border-b lg:border-b-0 lg:border-r border-slate-200/90 bg-white">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-primary-light text-primary flex items-center justify-center flex-shrink-0 border border-primary/15">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary block">
                      Agency Location
                    </span>
                    <h3
                      id="location-map-heading"
                      className="text-xl font-heading font-bold text-navy-900 mt-0.5"
                    >
                      {settings.businessName || BRAND.name}
                    </h3>
                    <p className="text-sm text-content-muted mt-1 leading-relaxed">
                      {displayLocation}
                    </p>
                  </div>
                </div>

                {/* Service Areas */}
                <div className="pt-5 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy-900 block mb-3">
                    Areas We Serve
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_AREAS.map((area) => (
                      <span
                        key={area}
                        className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-surface-light border border-slate-200/90 text-navy-900"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Verified Contact Details */}
                <div className="pt-5 border-t border-slate-100 space-y-2.5 text-sm">
                  <a
                    href={`tel:${settings.phone}`}
                    className="flex items-center gap-2.5 text-slate-600 hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="font-medium">{settings.phone}</span>
                  </a>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2.5 text-slate-600 hover:text-primary transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="font-medium">{settings.email}</span>
                  </a>
                </div>
              </div>

              {/* Map Action Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </a>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-surface-light hover:bg-slate-100 border border-slate-200 text-navy-900 text-sm font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4 text-primary" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Embed */}
            <div className="lg:col-span-8 relative bg-slate-100 min-h-[340px] sm:min-h-[420px] lg:min-h-[480px]">
              <iframe
                src={mapEmbedUrl}
                title={`${settings.businessName || BRAND.name} Location Map — ${displayLocation}`}
                className="w-full h-full border-0 min-h-[340px] sm:min-h-[420px] lg:min-h-[480px]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Plus, Check, ArrowUpRight } from 'lucide-react';

/**
 * Maps every one of the 17 add-on services to its own unique, high-resolution
 * 16:10 image stored in `/images/addons/` (commercial photography for shoots/print
 * and cohesive bright-studio 3D editorial renders for digital & tech services).
 */
export const ADDON_IMAGE_MAP = {
  'google-profile-setup': '/images/addons/google-profile-setup.webp',
  'whatsapp-business-setup': '/images/addons/whatsapp-business-setup.webp',
  'website-basic': '/images/addons/website-basic.webp',
  'website-advance': '/images/addons/website-advance.webp',
  'corporate-videos-shoot-on-camera': '/images/addons/corporate-videos-shoot-on-camera.webp',
  'corporate-videos-shoot-on-iphone': '/images/addons/corporate-videos-shoot-on-iphone.webp',
  'product-photography': '/images/addons/product-photography.webp',
  'ugc-videos': '/images/addons/ugc-videos.webp',
  'ai-reel-editing': '/images/addons/ai-reel-editing.webp',
  'meta-ads': '/images/addons/meta-ads.webp',
  'google-ads': '/images/addons/google-ads.webp',
  'influencer-marketing': '/images/addons/influencer-marketing.webp',
  'seo-advance-on-page-and-off-page': '/images/addons/seo-advance-on-page-and-off-page.webp',
  'seo-basic-on-page': '/images/addons/seo-basic-on-page.webp',
  'logo-design': '/images/addons/logo-design.webp',
  'business-card-design-and-printing': '/images/addons/business-card-design-and-printing.webp',
  'catalog-design': '/images/addons/catalog-design.webp',
};

export function getServiceMediaSrc(addon) {
  const slug = addon?.slug || '';
  return ADDON_IMAGE_MAP[slug] || '/images/addons/website-basic.webp';
}

export default function AddonMarketplaceCard({
  addon,
  added,
  onToggleAdd,
  onViewDetails,
  Icon,
}) {
  const mediaSrc = getServiceMediaSrc(addon);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 220, damping: 24 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 220, damping: 24 });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], ['15%', '85%']), { stiffness: 220, damping: 24 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.article
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group h-full rounded-[28px] overflow-hidden bg-white border flex flex-col justify-between transition-shadow duration-300 ${
          added
            ? 'border-primary ring-2 ring-primary/20 shadow-[0_22px_44px_-18px_rgba(8,102,245,0.28)]'
            : 'border-slate-200/85 hover:border-primary/45 shadow-[0_12px_30px_-18px_rgba(7,26,56,0.14)] hover:shadow-[0_24px_48px_-18px_rgba(7,26,56,0.22)]'
        }`}
      >
        {/* LARGE 16:10 SERVICE VISUAL STAGE */}
        <button
          type="button"
          onClick={() => onViewDetails(addon)}
          className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 text-left focus:outline-none border-b border-slate-100"
          aria-label={`View full details for ${addon.title}`}
        >
          <img
            src={mediaSrc}
            alt={addon.title}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />

          {/* Moving specular glare sheen */}
          <motion.div
            aria-hidden="true"
            style={{ left: glareX }}
            className="pointer-events-none absolute top-0 bottom-0 w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Crisp icon badge in bottom corner */}
          {Icon && (
            <span className="absolute bottom-3 right-3 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-md text-navy-950 flex items-center justify-center shadow-sm border border-slate-200/70 group-hover:bg-accent-yellow group-hover:border-accent-yellow transition-colors">
              <Icon className="w-4 h-4" />
            </span>
          )}
        </button>

        {/* BOLD CLEAN CARD BODY */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => onViewDetails(addon)}
              className="text-left group/title focus:outline-none"
            >
              <h3 className="font-heading font-extrabold text-lg text-navy-950 leading-snug group-hover/title:text-primary transition-colors">
                {addon.title}
              </h3>
            </button>

            <div className="mt-2 font-heading font-black text-base text-primary">
              {addon.priceDisplay}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onToggleAdd(addon)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs font-extrabold transition-all active:scale-95 ${
                added
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  : 'bg-navy-900 hover:bg-primary text-white shadow-sm'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 text-accent-yellow" strokeWidth={3} />
                  <span>Add</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onViewDetails(addon)}
              aria-label={`Details for ${addon.title}`}
              className="w-10 h-10 rounded-full bg-surface-light hover:bg-primary-light border border-slate-200 hover:border-primary/40 text-navy-900 hover:text-primary flex items-center justify-center transition-colors flex-shrink-0"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

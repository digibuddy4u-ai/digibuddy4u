import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Plus, Check, ArrowUpRight } from 'lucide-react';

/**
 * Maps every one of the 17 add-on services to a distinct photorealistic 3D render
 * framing (image source + subtle object position/scale + brand accent tint)
 * so every marketplace card feels like a bespoke tactile 3D studio showcase.
 */
function getService3DMedia(addon) {
  const slug = addon?.slug || '';
  if (slug === 'google-profile-setup') {
    return { src: '/images/services/svc-seo.webp', pos: 'center 35%', tint: 'from-[#0866F5]/35 via-transparent to-[#071A38]/55', tag: 'Maps & Pin' };
  }
  if (slug === 'whatsapp-business-setup') {
    return { src: '/images/services/svc-social.webp', pos: '60% 45%', tint: 'from-[#25D366]/30 via-transparent to-[#071A38]/55', tag: 'WhatsApp API' };
  }
  if (slug === 'website-basic') {
    return { src: '/images/services/svc-website.webp', pos: 'center 40%', tint: 'from-[#0866F5]/35 via-transparent to-[#071A38]/50', tag: 'Responsive Web' };
  }
  if (slug === 'website-advance') {
    return { src: '/images/services/svc-software.webp', pos: '45% 40%', tint: 'from-[#071A38]/40 via-transparent to-[#0866F5]/55', tag: 'Custom Portal' };
  }
  if (slug === 'corporate-videos-shoot-on-camera') {
    return { src: '/images/services/svc-creative-ai.webp', pos: 'center 35%', tint: 'from-[#071A38]/30 via-transparent to-[#FFC629]/35', tag: '4K Cinema' };
  }
  if (slug === 'corporate-videos-shoot-on-iphone') {
    return { src: '/images/services/svc-social.webp', pos: '35% 30%', tint: 'from-[#0866F5]/35 via-transparent to-[#18D5E8]/35', tag: '4K Mobile' };
  }
  if (slug === 'product-photography') {
    return { src: '/images/services/svc-creative-ai.webp', pos: '75% 65%', tint: 'from-[#FFC629]/25 via-transparent to-[#071A38]/55', tag: 'Studio Shoot' };
  }
  if (slug === 'ugc-videos') {
    return { src: '/images/services/svc-social.webp', pos: 'center 65%', tint: 'from-[#18D5E8]/30 via-transparent to-[#071A38]/55', tag: 'Creator Reels' };
  }
  if (slug === 'ai-reel-editing') {
    return { src: '/images/services/svc-creative-ai.webp', pos: '25% 55%', tint: 'from-[#0866F5]/40 via-transparent to-[#071A38]/55', tag: 'AI Studio' };
  }
  if (slug === 'meta-ads') {
    return { src: '/images/services/svc-performance.webp', pos: 'center 35%', tint: 'from-[#0866F5]/38 via-transparent to-[#071A38]/55', tag: 'Meta Ads' };
  }
  if (slug === 'google-ads') {
    return { src: '/images/services/svc-performance.webp', pos: '70% 55%', tint: 'from-[#18D5E8]/30 via-transparent to-[#071A38]/55', tag: 'Google PPC' };
  }
  if (slug === 'influencer-marketing') {
    return { src: '/images/services/svc-social.webp', pos: '50% 25%', tint: 'from-[#FFC629]/28 via-transparent to-[#071A38]/55', tag: 'Influencers' };
  }
  if (slug === 'seo-advance-on-page-and-off-page') {
    return { src: '/images/services/svc-seo.webp', pos: 'center 55%', tint: 'from-[#18D5E8]/30 via-transparent to-[#071A38]/55', tag: 'Full SEO' };
  }
  if (slug === 'seo-basic-on-page') {
    return { src: '/images/services/svc-seo.webp', pos: '30% 25%', tint: 'from-[#0866F5]/32 via-transparent to-[#071A38]/50', tag: 'On-Page' };
  }
  if (slug === 'logo-design') {
    return { src: '/images/services/svc-creative-ai.webp', pos: '60% 25%', tint: 'from-[#FFC629]/30 via-transparent to-[#071A38]/50', tag: 'Identity' };
  }
  if (slug === 'business-card-design-and-printing') {
    return { src: '/images/services/svc-website.webp', pos: '65% 65%', tint: 'from-[#071A38]/35 via-transparent to-[#0866F5]/45', tag: 'Print Kit' };
  }
  if (slug === 'catalog-design') {
    return { src: '/images/services/svc-website.webp', pos: '25% 55%', tint: 'from-[#0866F5]/32 via-transparent to-[#FFC629]/30', tag: 'Editorial' };
  }
  return { src: '/images/services/svc-creative-ai.webp', pos: 'center', tint: 'from-[#0866F5]/30 via-transparent to-[#071A38]/50', tag: 'Add-On' };
}

export default function AddonMarketplaceCard({
  addon,
  added,
  onToggleAdd,
  onViewDetails,
  Icon,
}) {
  const media = getService3DMedia(addon);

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
        {/* LARGE 3D VISUAL STAGE */}
        <button
          type="button"
          onClick={() => onViewDetails(addon)}
          className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950 text-left focus:outline-none"
          aria-label={`View full details for ${addon.title}`}
        >
          <img
            src={media.src}
            alt={addon.title}
            loading="lazy"
            style={{ objectPosition: media.pos }}
            className="w-full h-full object-cover scale-[1.03] group-hover:scale-[1.1] transition-transform duration-700 ease-out"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${media.tint}`} />

          {/* Moving specular glare sheen */}
          <motion.div
            aria-hidden="true"
            style={{ left: glareX }}
            className="pointer-events-none absolute top-0 bottom-0 w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Clean top tag */}
          <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-navy-950 text-[10px] font-extrabold uppercase tracking-[0.14em] shadow-sm">
            {addon.badge || media.tag}
          </span>

          {/* Crisp icon badge in bottom corner */}
          {Icon && (
            <span className="absolute bottom-3 right-3 w-9 h-9 rounded-xl bg-white/90 backdrop-blur-md text-navy-950 flex items-center justify-center shadow-md group-hover:bg-accent-yellow transition-colors">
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

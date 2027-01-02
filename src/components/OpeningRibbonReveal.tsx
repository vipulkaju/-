import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Settings } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { LuxurySatinRibbon } from './LuxurySatinRibbon';
import { GanpatiDadaEmblem } from './GanpatiDadaEmblem';
import { CoverFullToran3D, CoverLuxuryRoyalFrame } from './RoyalPalaceDecor';

interface OpeningRibbonRevealProps {
  onOpened: () => void;
  onOpeningStart?: () => void;
  showAdminTrigger?: boolean;
  onOpenAdmin?: () => void;
  onStartMusic?: () => void;
}

const EASE_ROYAL = [0.22, 1, 0.36, 1] as const;

export function OpeningRibbonReveal({
  onOpened,
  onOpeningStart,
  showAdminTrigger = false,
  onOpenAdmin,
  onStartMusic,
}: OpeningRibbonRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);

  // Lock background scroll completely while the cover page is visible and ensure top position
  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverscroll = document.body.style.overscrollBehavior;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';

    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(15);
      } catch {
        // Ignore on devices/contexts that block vibration
      }
    }

    // Start background wedding music synchronously inside the user gesture (mobile-safe autoplay)
    onStartMusic?.();

    // Request immersive fullscreen on Android Chrome (safe silent fallback on iOS Safari/iframes)
    try {
      const rootEl = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
      };
      if (!document.fullscreenElement) {
        if (typeof rootEl.requestFullscreen === 'function') {
          const maybePromise = rootEl.requestFullscreen({ navigationUI: 'hide' });
          if (maybePromise && typeof maybePromise.catch === 'function') {
            maybePromise.catch(() => {
              // Retry without options for older Android WebViews if needed
              try {
                const retry = rootEl.requestFullscreen();
                if (retry && typeof retry.catch === 'function') retry.catch(() => {});
              } catch {
                // Silent fallback
              }
            });
          }
        } else if (typeof rootEl.webkitRequestFullscreen === 'function') {
          const maybePromise = rootEl.webkitRequestFullscreen();
          if (maybePromise && typeof maybePromise.catch === 'function') {
            maybePromise.catch(() => {});
          }
        }
      }
    } catch {
      // Silently ignore on unsupported browsers or sandboxed iframes
    }

    // Reset immediately before parting the cover doors
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    setIsOpening(true);
    onOpeningStart?.();
    const delay = prefersReducedMotion ? 260 : 1240;
    window.setTimeout(() => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.overscrollBehavior = '';
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      } catch {
        window.scrollTo(0, 0);
      }
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      onOpened();
    }, delay);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={WEDDING_CONFIG.openingPullSubHint}
      initial={{ opacity: 1 }}
      animate={prefersReducedMotion && isOpening ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.25 }}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-[100vw] flex-col items-center justify-center overflow-hidden select-none will-change-[transform,opacity] ${
        isOpening ? 'bg-transparent' : 'bg-[#7A0B14]'
      }`}
    >
      {/* Left rich royal red door panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', rotateY: 0 }}
        animate={isOpening && !prefersReducedMotion ? { x: '-102%', rotateY: 16 } : { x: '0%', rotateY: 0 }}
        transition={{ duration: 0.92, delay: 0.24, ease: EASE_ROYAL }}
        style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden', transformPerspective: 1200 }}
        className="royal-dark-cover-bg absolute inset-y-0 left-0 w-[50.5%] overflow-hidden will-change-transform"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#5E060D]/32 via-[#7A0B14]/12 to-[#9C121D]/16" />
        <div className="royal-silver-zari-overlay pointer-events-none absolute inset-0" />
        {isOpening && (
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] bg-[#E8C163]/75" />
        )}
      </motion.div>

      {/* Right rich royal red door panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', rotateY: 0 }}
        animate={isOpening && !prefersReducedMotion ? { x: '102%', rotateY: -16 } : { x: '0%', rotateY: 0 }}
        transition={{ duration: 0.92, delay: 0.24, ease: EASE_ROYAL }}
        style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden', transformPerspective: 1200 }}
        className="royal-dark-cover-bg absolute inset-y-0 right-0 w-[50.5%] overflow-hidden will-change-transform"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#5E060D]/32 via-[#7A0B14]/12 to-[#9C121D]/16" />
        <div className="royal-silver-zari-overlay pointer-events-none absolute inset-0" />
        {isOpening && (
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-[#E8C163]/75" />
        )}
      </motion.div>

      {/* Seamless full-frame rich royal red cover while closed (zero center seam, full top-to-bottom silver zari visibility) */}
      {!isOpening && (
        <div
          aria-hidden="true"
          className="royal-dark-cover-bg pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(176,18,28,0.28)_0%,rgba(139,0,0,0.12)_58%,rgba(84,6,12,0.22)_100%)]" />
          <div className="royal-silver-zari-overlay pointer-events-none absolute inset-0" />
        </div>
      )}

      {/* Main vertical royal card + interactive pull-to-open realistic satin ribbon */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center overflow-hidden bg-transparent px-0 py-0 md:h-auto md:px-4 md:py-8">
        {/* Seamless edge-to-edge on mobile (inherits continuous dark red + silver floral embroidery behind and below ribbon); framed heirloom card on md+ desktop */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={
            isOpening && !prefersReducedMotion
              ? { opacity: 0, y: -30, scale: 1.03 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: isOpening ? 0.45 : 0.8, ease: EASE_ROYAL }}
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-none border-0 bg-transparent px-11 pt-[max(4.75rem,calc(env(safe-area-inset-top)+4rem))] pb-6 text-center shadow-none md:h-auto md:w-[430px] md:justify-between md:rounded-2xl md:border md:border-[#E5BD60]/70 md:bg-[#7A0B14] md:px-10 md:py-10 md:shadow-[0_28px_72px_rgba(62,4,10,0.58)]"
        >
          {/* Delicate silver embroidered floral motif inside framed desktop card only (mobile uses continuous full-screen layer) */}
          <div
            aria-hidden="true"
            className="royal-silver-zari-overlay pointer-events-none absolute inset-0 hidden md:block"
          />
          {/* Warm rich red center glow behind Ganpati Dada on framed desktop card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_50%_45%,rgba(176,18,28,0.34)_0%,rgba(130,10,18,0.20)_56%,rgba(74,4,10,0.42)_100%)] md:block"
          />
          {/* Luxury backlit golden arched frame, laser-cut jali side borders, 3D golden floral vines & fairy lights */}
          <CoverLuxuryRoyalFrame />

          {/* 1. Top Text: "જય શ્રી ચામુંડા માં" (luminous 3D champagne-gold foil on dark royal maroon) */}
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE_ROYAL }}
            className="gold-foil-3d-cover relative z-10 font-display text-[1.28rem] font-extrabold tracking-wider sm:text-[1.45rem]"
          >
            {WEDDING_CONFIG.coverTopBlessing}
          </motion.p>

          {/* 2. Center Artwork: Seamless 3D Ganpati Dada with float, rotating gold halo & soft golden pulse */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: EASE_ROYAL }}
            className="relative z-10 my-4 flex items-center justify-center sm:my-5"
          >
            <GanpatiDadaEmblem />
          </motion.div>

          {/* 3. Just below Ganpati Dada: "॥ શ્રી ગણેશાય નમઃ ॥" (luminous 3D champagne-gold foil) */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EASE_ROYAL }}
            className="gold-foil-3d-cover-sub relative z-10 font-display text-[1.08rem] font-bold tracking-widest sm:text-[1.22rem]"
          >
            {WEDDING_CONFIG.blessing}
          </motion.p>

          {/* Subtle delicate embossed antique gold divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.54, ease: EASE_ROYAL }}
            aria-hidden="true"
            className="relative z-10 my-3 h-[1.5px] w-32 bg-gradient-to-r from-transparent via-[#F0CE74] to-transparent shadow-[0_1px_4px_rgba(240,196,90,0.45)]"
          />

          {/* 4. Bottom Text: "જય વિશ્વકર્મા દાદા" (luminous 3D champagne-gold foil) */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62, ease: EASE_ROYAL }}
            className="gold-foil-3d-cover relative z-10 font-display text-[1.68rem] font-extrabold tracking-wide sm:text-[1.92rem]"
          >
            {WEDDING_CONFIG.coverBottomBlessing}
          </motion.p>
        </motion.div>

        {/* Realistic Pull-to-Open Rose-Gold & Champagne Silk Ribbon */}
        <LuxurySatinRibbon isOpening={isOpening} onTriggerOpen={handleOpen} />
      </div>

      {/* Full edge-to-edge 3D Marigold Toran + Hanging Side Garlands & Brass Bells
          Split cleanly into left/right halves so they part smoothly with the cover doors */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', opacity: 1 }}
        animate={isOpening && !prefersReducedMotion ? { x: '-102%', opacity: 0 } : { x: '0%', opacity: 1 }}
        transition={{ duration: 0.92, delay: 0.24, ease: EASE_ROYAL }}
        className="pointer-events-none fixed inset-0 z-30 overflow-visible will-change-[transform,opacity]"
      >
        <CoverFullToran3D half="left" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', opacity: 1 }}
        animate={isOpening && !prefersReducedMotion ? { x: '102%', opacity: 0 } : { x: '0%', opacity: 1 }}
        transition={{ duration: 0.92, delay: 0.24, ease: EASE_ROYAL }}
        className="pointer-events-none fixed inset-0 z-30 overflow-visible will-change-[transform,opacity]"
      >
        <CoverFullToran3D half="right" />
      </motion.div>

      {/* Discreet settings trigger visible ONLY on default non-shared cover view */}
      {showAdminTrigger && onOpenAdmin && !isOpening && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenAdmin();
          }}
          aria-label="આમંત્રણ જનરેટર"
          title="આમંત્રણ જનરેટર"
          className="fixed right-3 bottom-3 z-[120] flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E6C36B]/55 bg-[#5E060D]/88 text-[#F5D882]/85 opacity-60 transition-[transform,opacity] duration-200 hover:border-[#F5D882] hover:bg-[#7A0B14] hover:text-[#FFF4CF] hover:opacity-100 active:scale-95"
        >
          <Settings className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </motion.div>
  );
}

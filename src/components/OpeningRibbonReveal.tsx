import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Settings } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { LuxurySatinRibbon } from './LuxurySatinRibbon';
import { GanpatiDadaEmblem } from './GanpatiDadaEmblem';

interface OpeningRibbonRevealProps {
  onOpened: () => void;
  showAdminTrigger?: boolean;
  onOpenAdmin?: () => void;
  onStartMusic?: () => void;
}

const EASE_ROYAL = [0.22, 1, 0.36, 1] as const;

export function OpeningRibbonReveal({
  onOpened,
  showAdminTrigger = false,
  onOpenAdmin,
  onStartMusic,
}: OpeningRibbonRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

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
    const delay = prefersReducedMotion ? 260 : 1280;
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
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-[100vw] flex-col items-center justify-center overflow-hidden select-none ${
        isOpening ? 'bg-transparent' : 'bg-[#FCF7F0]'
      }`}
    >
      {/* Left 100% solid opaque champagne/blush brocade panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={isOpening && !prefersReducedMotion ? { x: '-102%' } : { x: '0%' }}
        transition={{ duration: 0.94, delay: 0.28, ease: EASE_ROYAL }}
        className="absolute inset-y-0 left-0 w-[50.5%] overflow-hidden bg-[#F4E6D8]"
      >
        {!bgFailed && WEDDING_CONFIG.media.coverBrocadeBgUrl && (
          <img
            src={WEDDING_CONFIG.media.coverBrocadeBgUrl}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-[200%] max-w-none object-cover object-left"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EED6C4]/35 via-transparent to-[#F8ECE0]/25" />
        {/* Parting rose-gold/champagne seam trim visible ONLY once opening starts */}
        {isOpening && (
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] bg-[#C89B4D]/45" />
        )}
      </motion.div>

      {/* Right 100% solid opaque champagne/blush brocade panel */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={isOpening && !prefersReducedMotion ? { x: '102%' } : { x: '0%' }}
        transition={{ duration: 0.94, delay: 0.28, ease: EASE_ROYAL }}
        className="absolute inset-y-0 right-0 w-[50.5%] overflow-hidden bg-[#F4E6D8]"
      >
        {!bgFailed && WEDDING_CONFIG.media.coverBrocadeBgUrl && (
          <img
            src={WEDDING_CONFIG.media.coverBrocadeBgUrl}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="absolute top-0 right-0 h-full w-[200%] max-w-none object-cover object-right"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#EED6C4]/35 via-transparent to-[#F8ECE0]/25" />
        {isOpening && (
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-[#C89B4D]/45" />
        )}
      </motion.div>

      {/* Seamless full-frame light champagne brocade while closed (zero center seam) */}
      {!isOpening && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#F4E6D8]"
        >
          {!bgFailed && WEDDING_CONFIG.media.coverBrocadeBgUrl && (
            <img
              src={WEDDING_CONFIG.media.coverBrocadeBgUrl}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,252,247,0.32)_0%,rgba(241,218,200,0.45)_100%)]" />
        </div>
      )}

      {/* Main vertical royal card + interactive pull-to-open realistic satin ribbon */}
      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center overflow-hidden px-0 py-0 md:h-auto md:bg-transparent md:px-4 md:py-8 ${
          isOpening ? 'bg-transparent' : 'bg-[#FCF7F0]'
        }`}
      >
        {/* Full-bleed edge-to-edge solid blush-ivory cover on mobile; framed heirloom card on md+ desktop */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={
            isOpening && !prefersReducedMotion
              ? { opacity: 0, y: -30, scale: 1.03 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: isOpening ? 0.45 : 0.8, ease: EASE_ROYAL }}
          className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-none border-0 bg-[#FCF7F0] px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-6 text-center shadow-none md:w-[420px] md:justify-between md:rounded-2xl md:border md:border-[#CFA65D]/55 md:px-9 md:py-9 md:shadow-[0_24px_64px_rgba(122,74,56,0.18)]"
        >
          {/* Soft champagne-peach interior silk glow layer (100% solid opaque card underneath) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFFDFB] via-[#FCF6EE] to-[#F7EADF]"
          />
          {/* Fine inner double rose-gold frame (desktop md+ only so mobile stays pure edge-to-edge) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 hidden rounded-xl border border-[#D4AF6A]/45 md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 hidden rounded-lg border border-[#C98E88]/20 md:block"
          />

          {/* 1. Top Text: "જય શ્રી ચામુંડા માં" (animated fade-in + subtle golden shimmer) */}
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE_ROYAL }}
            className="gold-shimmer-text relative z-10 font-display text-lg font-bold tracking-wide sm:text-[1.35rem]"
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

          {/* 3. Just below Ganpati Dada: "॥ શ્રી ગણેશાય નમઃ ॥" */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EASE_ROYAL }}
            className="relative z-10 font-display text-base font-semibold tracking-wider text-[#7A2A38] sm:text-lg"
          >
            {WEDDING_CONFIG.blessing}
          </motion.p>

          {/* Subtle delicate divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.54, ease: EASE_ROYAL }}
            aria-hidden="true"
            className="relative z-10 my-3 h-px w-28 bg-gradient-to-r from-transparent via-[#CFA65D] to-transparent"
          />

          {/* 4. Bottom Text: "જય વિશ્વકર્મા દાદા" (fade-in + subtle golden shimmer) */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62, ease: EASE_ROYAL }}
            className="gold-shimmer-deep relative z-10 font-display text-2xl font-bold tracking-wide sm:text-[1.7rem]"
          >
            {WEDDING_CONFIG.coverBottomBlessing}
          </motion.p>
        </motion.div>

        {/* Realistic Pull-to-Open Rose-Gold & Champagne Silk Ribbon */}
        <LuxurySatinRibbon isOpening={isOpening} onTriggerOpen={handleOpen} />
      </div>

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
          className="fixed right-3 bottom-3 z-[120] flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C9A255]/35 bg-[#FFFDF9]/55 text-[#6B1D2B]/65 opacity-45 backdrop-blur-xs transition-all hover:border-[#B68D40] hover:bg-[#FFFDF9]/90 hover:text-[#4E121D] hover:opacity-100"
        >
          <Settings className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </motion.div>
  );
}

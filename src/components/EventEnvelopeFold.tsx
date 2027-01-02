import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface EventEnvelopeFoldProps {
  isOpen: boolean;
  /** Incremented whenever the card is silently reset after leaving the viewport */
  silentResetKey: number;
  onOpen: () => void;
  eventTitle: string;
  children: React.ReactNode;
}

/** Optimized 1280x720 envelope image with the golden lotus wax seal seamlessly rotated upright (-90deg) */
const ENVELOPE_IMAGE_URL = '/assets/envelope-floral-upright.jpg';

/**
 * Exact 4-flap diagonal partition aligned with the real embossed magnolia envelope
 * and centered golden floral wax seal at (50%, 50%).
 */
const FLAPS = [
  {
    id: 'left',
    clipPath: 'polygon(0% 0%, 12.2% 0%, 50% 50%, 10.2% 100%, 0% 100%)',
    transformOrigin: 'left center',
    openTransform: 'rotateY(-108deg)',
    closedTransform: 'rotateY(0deg)',
    delay: 0.03,
    zIndex: 14,
  },
  {
    id: 'right',
    clipPath: 'polygon(100% 7.8%, 100% 93.2%, 49.8% 50%)',
    transformOrigin: 'right center',
    openTransform: 'rotateY(108deg)',
    closedTransform: 'rotateY(0deg)',
    delay: 0.03,
    zIndex: 13,
  },
  {
    id: 'bottom',
    clipPath: 'polygon(9.8% 100%, 50% 49.8%, 100% 92.8%, 100% 100%)',
    transformOrigin: 'bottom center',
    openTransform: 'rotateX(-114deg)',
    closedTransform: 'rotateX(0deg)',
    delay: 0.06,
    zIndex: 12,
  },
  {
    id: 'top',
    clipPath: 'polygon(11.8% 0%, 100% 0%, 100% 8.2%, 50% 50.4%)',
    transformOrigin: 'top center',
    openTransform: 'rotateX(122deg)',
    closedTransform: 'rotateX(0deg)',
    delay: 0,
    zIndex: 15,
  },
] as const;

export function EventEnvelopeFold({
  isOpen,
  silentResetKey,
  onOpen,
  eventTitle,
  children,
}: EventEnvelopeFoldProps) {
  const prefersReducedMotion = useReducedMotion();
  const [overlayMounted, setOverlayMounted] = useState(!isOpen);
  const [flapsOpen, setFlapsOpen] = useState(isOpen);
  const [detailsShown, setDetailsShown] = useState(isOpen);
  const [sealBurst, setSealBurst] = useState(false);
  const [instantReset, setInstantReset] = useState(false);

  const lastResetKeyRef = useRef(silentResetKey);
  const unmountTimerRef = useRef<number | null>(null);
  const burstTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (unmountTimerRef.current !== null) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
    if (burstTimerRef.current !== null) {
      window.clearTimeout(burstTimerRef.current);
      burstTimerRef.current = null;
    }
  };

  // Instant, silent, animation-free reset when the card scrolls completely out of viewport
  useLayoutEffect(() => {
    if (silentResetKey !== lastResetKeyRef.current) {
      lastResetKeyRef.current = silentResetKey;
      clearTimers();
      setInstantReset(true);
      setSealBurst(false);
      setFlapsOpen(false);
      setDetailsShown(false);
      setOverlayMounted(true);
    }
  }, [silentResetKey]);

  useEffect(() => {
    clearTimers();

    if (isOpen) {
      setInstantReset(false);
      setOverlayMounted(true);

      if (prefersReducedMotion) {
        setFlapsOpen(true);
        setDetailsShown(true);
        setSealBurst(false);
        setOverlayMounted(false);
        return;
      }

      setSealBurst(true);
      const raf = window.requestAnimationFrame(() => {
        setFlapsOpen(true);
        setDetailsShown(true);
      });
      burstTimerRef.current = window.setTimeout(() => setSealBurst(false), 520);
      unmountTimerRef.current = window.setTimeout(() => setOverlayMounted(false), 620);
      return () => {
        window.cancelAnimationFrame(raf);
      };
    }

    // Closed state without silentResetKey change (initial mount)
    setSealBurst(false);
    setFlapsOpen(false);
    setDetailsShown(false);
    setOverlayMounted(true);

    return () => {
      clearTimers();
    };
  }, [isOpen, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const disableTransitions = prefersReducedMotion || !isOpen || instantReset;
  // Critical: keep the folded overlay synchronously present on the exact render that !isOpen commits
  // so parent useLayoutEffect measures the TRUE collapsed card height with zero 1-frame jump.
  const showOverlay = !isOpen || overlayMounted;
  const flapsAreOpen = isOpen && flapsOpen;

  return (
    <div
      className={`relative overflow-hidden rounded-b-2xl border-t border-[#C9A863]/45 [overflow-anchor:none] [contain:layout_style_paint] ${
        disableTransitions ? 'envelope-auto-close' : ''
      }`}
    >
      {/* Revealed event details — GPU transform + opacity only (zero height / max-height / box-shadow transition) */}
      <div
        aria-hidden={!isOpen}
        className={isOpen ? 'relative will-change-[transform,opacity]' : 'pointer-events-none hidden'}
        style={
          isOpen
            ? {
                opacity: detailsShown ? 1 : 0,
                transform: detailsShown
                  ? 'translate3d(0, 0, 0) scale(1)'
                  : 'translate3d(0, 12px, 0) scale(0.98)',
                transition: disableTransitions
                  ? 'none'
                  : 'transform 460ms cubic-bezier(0.25, 1, 0.5, 1) 70ms, opacity 380ms cubic-bezier(0.25, 1, 0.5, 1) 70ms',
              }
            : undefined
        }
      >
        {children}
      </div>

      {/* Closed Royal Embossed Floral Envelope + Perfectly Centered Upright Wax Seal */}
      {showOverlay ? (
        <div
          className={`${
            isOpen ? 'pointer-events-none absolute inset-x-0 top-0 z-30' : 'relative z-20'
          } aspect-[16/9] w-full overflow-hidden rounded-b-2xl bg-[#EFE8DA] will-change-[transform,opacity]`}
          style={{
            perspective: '1000px',
            opacity: flapsAreOpen ? 0 : 1,
            transition: disableTransitions
              ? 'none'
              : `opacity 360ms cubic-bezier(0.25, 1, 0.5, 1) ${isOpen ? '220ms' : '0ms'}`,
          }}
        >
          {/* Warm interior glow revealed momentarily behind parting flaps */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,246,220,0.72),rgba(130,96,42,0.18)_70%,rgba(74,48,14,0.28)_100%)]"
          />

          {/* 3D Embossed Envelope Flaps — pure GPU transform only, zero filter/box-shadow animation */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {FLAPS.map((flap) => (
              <div
                key={flap.id}
                className="absolute inset-0 will-change-transform"
                style={{
                  clipPath: flap.clipPath,
                  transformOrigin: flap.transformOrigin,
                  transform: flapsAreOpen ? flap.openTransform : flap.closedTransform,
                  zIndex: flap.zIndex,
                  backfaceVisibility: 'hidden',
                  backgroundImage: `url('${ENVELOPE_IMAGE_URL}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: disableTransitions
                    ? 'none'
                    : `transform 520ms cubic-bezier(0.25, 1, 0.5, 1) ${
                        isOpen ? flap.delay : 0
                      }s`,
                }}
              />
            ))}
          </div>

          {/* Interactive Hit Target covering the entire closed envelope & wax seal */}
          <button
            type="button"
            onClick={onOpen}
            disabled={isOpen}
            aria-expanded={isOpen}
            aria-label={`${eventTitle} ખોલવા માટે ટચ કરો`}
            className="group/env absolute inset-0 z-20 flex h-full w-full cursor-pointer flex-col items-center justify-between bg-transparent px-4 py-3 text-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#A97A22] sm:py-4"
          >
            {/* Event heading directly on the envelope in crisp 3D gold foil — ZERO white box/pill */}
            <span
              className="gold-foil-3d pointer-events-none font-display text-lg font-extrabold leading-tight tracking-wide sm:text-xl"
              style={{
                backgroundColor: 'transparent',
                opacity: flapsAreOpen ? 0 : 1,
                transition: disableTransitions ? 'none' : 'opacity 220ms ease',
              }}
            >
              {eventTitle}
            </span>

            {/* Perfectly centered upright (rotate(0deg)) golden wax seal glow halo */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[72px] w-[72px] sm:h-[86px] sm:w-[86px]"
              style={{ transform: 'translate(-50%, -50%) rotate(0deg)' }}
            >
              {/* Soft breathing golden aura (scale + opacity only, zero rotation) */}
              <span
                className="envelope-seal-halo absolute left-1/2 top-1/2 h-[120%] w-[120%] rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,222,126,0.38) 32%, rgba(212,162,54,0.18) 58%, rgba(212,162,54,0) 76%)',
                  opacity: flapsAreOpen ? 0 : undefined,
                }}
              />
              {/* Upright subtle metallic gold rim framing the centered seal */}
              <span
                className="envelope-seal-ring absolute inset-0 rounded-full border border-[#F5D67A]/70 will-change-transform"
                style={{
                  transform: flapsAreOpen ? 'rotate(0deg) scale(1.16)' : 'rotate(0deg) scale(1)',
                  opacity: flapsAreOpen ? 0 : 0.9,
                  transition: disableTransitions
                    ? 'none'
                    : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease',
                }}
              />
              {/* Unsealing golden ripple burst using pure GPU transform + opacity */}
              {sealBurst ? (
                <span
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#FCE392] will-change-[transform,opacity]"
                  style={{
                    transform: 'rotate(0deg) scale(1.9)',
                    opacity: 0,
                    transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 480ms ease',
                  }}
                />
              ) : null}
            </span>

            {/* Touch prompt directly on the envelope in crisp 3D gold foil — ZERO white box/pill */}
            <span
              className="gold-foil-3d-sub envelope-hint-float pointer-events-none text-xs font-extrabold tracking-wide sm:text-sm"
              style={{
                backgroundColor: 'transparent',
                opacity: flapsAreOpen ? 0 : 1,
                transition: disableTransitions ? 'none' : 'opacity 220ms ease',
              }}
            >
              {eventTitle} ખોલવા માટે ટચ કરો
            </span>
          </button>

          {/* Subtle golden inner framing hairline for refined folded card edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-[#C6A052]/65 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 z-20 rounded-b-xl border border-t-0 border-[#D1B06C]/35"
            style={{
              opacity: flapsAreOpen ? 0 : 1,
              transition: disableTransitions ? 'none' : 'opacity 220ms ease',
            }}
          />
        </div>
      ) : null}
    </div>
  );
}

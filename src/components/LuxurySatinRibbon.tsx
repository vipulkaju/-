import React, { useRef } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import satinBowImg from '../assets/images/satin_bow_gold_cutout.png';
import satinStrapImg from '../assets/images/satin_strap_gold_cutout.png';

interface LuxurySatinRibbonProps {
  isOpening: boolean;
  onTriggerOpen: () => void;
}

const EASE_ROYAL = [0.22, 1, 0.36, 1] as const;
const EASE_SILK_UNTIE = [0.3, 0.04, 0.22, 1] as const;
const PULL_THRESHOLD = 72;

// Precomputed deterministic radial golden sparkle burst radiating from behind the knot
const SPARKLE_BURST = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2 === 0 ? -0.09 : 0.11);
  const dist = 56 + (i % 3) * 28 + (i % 4 === 0 ? 14 : 0);
  const size = i % 3 === 0 ? 13 : i % 2 === 0 ? 10 : 7;
  return {
    id: i,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist * 0.8 - 6,
    size,
    rot: (i * 37) % 180,
    delay: 0.02 + (i % 4) * 0.032,
    duration: 0.62 + (i % 3) * 0.14,
  };
});

export function LuxurySatinRibbon({ isOpening, onTriggerOpen }: LuxurySatinRibbonProps) {
  const prefersReducedMotion = useReducedMotion();
  const dragX = useMotionValue(0);
  const wasDraggedRef = useRef(false);

  // Normalized pull progress (0 -> 1) driven directly by user dragging the ribbon rightwards
  const pull = useTransform(dragX, [0, 125], [0, 1], { clamp: true });

  // Live 3D silk response while pulling the bow
  const bowTiltY = useTransform(pull, [0, 1], [0, -14]);
  const bowTiltZ = useTransform(pull, [0, 1], [0, 4]);
  const bowStretchX = useTransform(pull, [0, 1], [1, 1.05]);
  const hintOpacity = useTransform(pull, [0, 0.55], [1, 0.12]);
  const strapLeftPull = useTransform(pull, [0, 1], [0, -22]);
  const strapRightPull = useTransform(pull, [0, 1], [0, 22]);

  const handleDragStart = () => {
    wasDraggedRef.current = true;
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    if (isOpening) return;
    if (info.offset.x >= PULL_THRESHOLD || info.velocity.x >= 420) {
      onTriggerOpen();
    } else {
      animate(dragX, 0, {
        type: 'spring',
        stiffness: 320,
        damping: 26,
      });
    }
    window.setTimeout(() => {
      wasDraggedRef.current = false;
    }, 80);
  };

  const handleTapFallback = () => {
    if (isOpening || wasDraggedRef.current) return;
    onTriggerOpen();
  };

  return (
    <div
      className="relative z-20 -mt-4 flex w-full flex-col items-center justify-center sm:-mt-3"
      style={{ perspective: '950px' }}
    >
      {/* Full-width photorealistic horizontal cream-gold silk satin ribbon straps */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[48px] right-0 left-0 h-[30px] -translate-y-1/2 sm:top-[56px] sm:h-[34px]"
        style={{ perspective: '900px', transformStyle: 'preserve-3d' }}
      >
        {/* Soft natural drop shadow resting on the royal card beneath the silk strap */}
        <motion.div
          animate={isOpening ? { opacity: 0, scaleY: 0.6 } : { opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.42, delay: 0.08 }}
          className="absolute inset-x-0 top-[76%] h-6 bg-gradient-to-b from-[#3A160B]/32 via-[#4A1C0E]/14 to-transparent blur-[5px]"
        />

        {/* Left real-fabric champagne-gold satin ribbon strap */}
        <motion.div
          style={
            isOpening
              ? { transformOrigin: '0% 50%', transformPerspective: 900 }
              : { x: strapLeftPull, transformOrigin: '0% 50%', transformPerspective: 900 }
          }
          initial={{ x: '0%', rotateY: 0, opacity: 1 }}
          animate={
            isOpening && !prefersReducedMotion
              ? { x: '-108%', rotateY: 16, opacity: 0 }
              : isOpening
                ? { opacity: 0 }
                : undefined
          }
          transition={{ duration: 0.88, delay: 0.14, ease: EASE_ROYAL }}
          className="absolute inset-y-0 left-0 w-[50.8%] overflow-hidden shadow-[0_6px_14px_rgba(68,28,12,0.28),0_2px_4px_rgba(68,28,12,0.2)] will-change-transform"
        >
          <img
            src={satinStrapImg}
            alt=""
            draggable={false}
            referrerPolicy="no-referrer"
            className="h-full w-full scale-x-[-1] object-cover object-center select-none"
          />
          {/* Subtle animated glossy light sweep along real silk fibers */}
          <div className="ribbon-silk-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFFDF2]/55 to-transparent" />
          {/* Natural cinched shadow where strap tucks underneath the center bow knot */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#543214]/48 via-[#6B421A]/18 to-transparent" />
        </motion.div>

        {/* Right real-fabric champagne-gold satin ribbon strap */}
        <motion.div
          style={
            isOpening
              ? { transformOrigin: '100% 50%', transformPerspective: 900 }
              : { x: strapRightPull, transformOrigin: '100% 50%', transformPerspective: 900 }
          }
          initial={{ x: '0%', rotateY: 0, opacity: 1 }}
          animate={
            isOpening && !prefersReducedMotion
              ? { x: '108%', rotateY: -16, opacity: 0 }
              : isOpening
                ? { opacity: 0 }
                : undefined
          }
          transition={{ duration: 0.88, delay: 0.14, ease: EASE_ROYAL }}
          className="absolute inset-y-0 right-0 w-[50.8%] overflow-hidden shadow-[0_6px_14px_rgba(68,28,12,0.28),0_2px_4px_rgba(68,28,12,0.2)] will-change-transform"
        >
          <img
            src={satinStrapImg}
            alt=""
            draggable={false}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center select-none"
          />
          <div
            className="ribbon-silk-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFFDF2]/55 to-transparent"
            style={{ animationDelay: '0.85s' }}
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#543214]/48 via-[#6B421A]/18 to-transparent" />
        </motion.div>
      </div>

      {/* Draggable / Tappable Photorealistic Cream-Gold Silk Bow */}
      <motion.div
        drag={isOpening ? false : 'x'}
        dragConstraints={{ left: 0, right: 155 }}
        dragElastic={{ left: 0.08, right: 0.2 }}
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onClick={handleTapFallback}
        role="button"
        tabIndex={0}
        aria-label={WEDDING_CONFIG.openingPullSubHint}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onTriggerOpen();
          }
        }}
        style={isOpening ? undefined : { x: dragX }}
        animate={isOpening ? { x: 0 } : undefined}
        transition={{ duration: 0.5, ease: EASE_ROYAL }}
        className="group relative z-20 flex cursor-grab touch-pan-y flex-col items-center active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
      >
        <div
          className="relative aspect-[997/629] w-[228px] overflow-visible sm:w-[264px]"
          style={{ perspective: '950px', transformStyle: 'preserve-3d' }}
        >
          {/* At rest: single seamless photorealistic silk satin bow image with gentle 3D sway */}
          {!isOpening && (
            <motion.div
              style={{
                rotateY: bowTiltY,
                rotateZ: bowTiltZ,
                scaleX: bowStretchX,
                transformOrigin: '50% 34%',
                transformPerspective: 950,
              }}
              className="pointer-events-none relative h-full w-full will-change-transform"
            >
              <div className="ribbon-photo-sway h-full w-full">
                <img
                  src={satinBowImg}
                  alt="રિબિન ખોલીને આમંત્રણ જુઓ"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain select-none drop-shadow-[0_12px_16px_rgba(68,26,14,0.34)] drop-shadow-[0_4px_6px_rgba(68,26,14,0.2)]"
                />
              </div>
            </motion.div>
          )}

          {/* Opening state: seamless 3D untie & slide-apart using GPU clip-path layers of the real bow photo */}
          {isOpening && !prefersReducedMotion && (
            <>
              {/* Left loop + left tail sliding apart in 3D */}
              <motion.img
                src={satinBowImg}
                alt=""
                draggable={false}
                referrerPolicy="no-referrer"
                initial={{ x: 0, y: 0, rotateY: 0, rotateX: 0, rotateZ: 0, opacity: 1 }}
                animate={{
                  x: -165,
                  y: 12,
                  rotateY: 46,
                  rotateX: 12,
                  rotateZ: -18,
                  opacity: 0,
                }}
                transition={{ duration: 0.82, delay: 0.04, ease: EASE_SILK_UNTIE }}
                style={{
                  clipPath: 'polygon(0% 0%, 47.6% 0%, 47.6% 100%, 0% 100%)',
                  transformOrigin: '45% 34%',
                  transformPerspective: 900,
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none drop-shadow-[0_12px_14px_rgba(68,26,14,0.32)] will-change-transform"
              />

              {/* Right loop + right tail sliding apart in 3D */}
              <motion.img
                src={satinBowImg}
                alt=""
                draggable={false}
                referrerPolicy="no-referrer"
                initial={{ x: 0, y: 0, rotateY: 0, rotateX: 0, rotateZ: 0, opacity: 1 }}
                animate={{
                  x: 165,
                  y: 12,
                  rotateY: -46,
                  rotateX: 12,
                  rotateZ: 18,
                  opacity: 0,
                }}
                transition={{ duration: 0.82, delay: 0.04, ease: EASE_SILK_UNTIE }}
                style={{
                  clipPath: 'polygon(52.4% 0%, 100% 0%, 100% 100%, 52.4% 100%)',
                  transformOrigin: '55% 34%',
                  transformPerspective: 900,
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none drop-shadow-[0_12px_14px_rgba(68,26,14,0.32)] will-change-transform"
              />

              {/* Center gathered silk knot loosening & opening gently in 3D */}
              <motion.img
                src={satinBowImg}
                alt=""
                draggable={false}
                referrerPolicy="no-referrer"
                initial={{ scaleX: 1, scaleY: 1, rotateX: 0, opacity: 1 }}
                animate={{
                  scaleX: [1, 1.24, 0.52],
                  scaleY: [1, 0.85, 0.45],
                  rotateX: [0, 14, 34],
                  opacity: [1, 0.92, 0],
                }}
                transition={{ duration: 0.46, ease: EASE_ROYAL }}
                style={{
                  clipPath: 'polygon(44.2% 20%, 55.8% 20%, 55.8% 46%, 44.2% 46%)',
                  transformOrigin: '50% 34%',
                  transformPerspective: 900,
                }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none drop-shadow-[0_8px_12px_rgba(52,18,8,0.38)] will-change-transform"
              />

              {/* Subtle warm golden sparkle burst emitted as the knot unties */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[34%] left-1/2 h-0 w-0"
              >
                <motion.span
                  initial={{ scale: 0.25, opacity: 0.88 }}
                  animate={{ scale: 2.8, opacity: 0 }}
                  transition={{ duration: 0.68, ease: EASE_ROYAL }}
                  className="absolute -top-14 -left-14 h-28 w-28 rounded-full border border-[#F5D67A]/70 bg-[radial-gradient(circle,rgba(255,244,196,0.6)_0%,rgba(230,180,72,0.22)_46%,transparent_72%)] will-change-transform"
                />
                {SPARKLE_BURST.map((p) => (
                  <motion.svg
                    key={p.id}
                    viewBox="0 0 24 24"
                    width={p.size}
                    height={p.size}
                    initial={{ x: 0, y: 0, scale: 0.2, rotate: p.rot, opacity: 0 }}
                    animate={{
                      x: p.tx,
                      y: p.ty,
                      scale: [0.2, 1.18, 0.35],
                      rotate: p.rot + 72,
                      opacity: [0, 1, 0],
                    }}
                    transition={{ duration: p.duration, delay: p.delay, ease: EASE_ROYAL }}
                    style={{
                      marginLeft: -p.size / 2,
                      marginTop: -p.size / 2,
                    }}
                    className="absolute top-0 left-0 will-change-transform"
                  >
                    <path
                      d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
                      fill="#FFF4C2"
                    />
                    <circle cx="12" cy="12" r="2.2" fill="#E8B84B" />
                  </motion.svg>
                ))}
              </div>
            </>
          )}

          {/* Reduced motion simple fade */}
          {isOpening && prefersReducedMotion && (
            <motion.img
              src={satinBowImg}
              alt=""
              draggable={false}
              referrerPolicy="no-referrer"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none h-full w-full object-contain select-none"
            />
          )}
        </div>

        {/* Subtle pulsing pull-to-open Gujarati cue */}
        <motion.div
          style={isOpening ? undefined : { opacity: hintOpacity }}
          animate={
            isOpening
              ? { opacity: 0, y: 10 }
              : prefersReducedMotion
                ? { opacity: 1 }
                : { x: [0, 8, 0] }
          }
          transition={
            isOpening
              ? { duration: 0.22 }
              : { duration: 1.9, repeat: Infinity, ease: 'easeInOut' }
          }
          className="-mt-1 flex flex-col items-center text-center"
        >
          <span className="font-display text-sm font-extrabold tracking-wide text-[#FFD700] [text-shadow:0_1px_2px_rgba(38,2,6,0.92),0_0_12px_rgba(255,215,0,0.62)] sm:text-base">
            {WEDDING_CONFIG.openingPullHint}
          </span>
          <span className="text-[11px] font-bold text-[#FDE68A] [text-shadow:0_1px_2px_rgba(38,2,6,0.9),0_0_8px_rgba(253,230,138,0.45)] sm:text-xs">
            {WEDDING_CONFIG.openingPullSubHint}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

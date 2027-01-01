import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { FallbackHandSvg, GoldDivider } from './WeddingMotifs';
import { GoldenHeadingAura } from './RoyalPalaceDecor';

const EASE_ROYAL = [0.16, 1, 0.3, 1] as const;

// Deterministic floating golden petals & light dust motes (zero randomness on re-render)
const GOLDEN_DUST = [
  { id: 'd1', left: '6%', top: '18%', size: 8, kind: 'petal', dur: 11, delay: 0, driftX: 28, driftY: -46, rot: 45 },
  { id: 'd2', left: '16%', top: '72%', size: 5, kind: 'mote', dur: 9, delay: 1.2, driftX: 22, driftY: -54, rot: 0 },
  { id: 'd3', left: '26%', top: '32%', size: 6, kind: 'mote', dur: 12.5, delay: 2.1, driftX: -18, driftY: -42, rot: 0 },
  { id: 'd4', left: '42%', top: '14%', size: 7, kind: 'petal', dur: 13, delay: 0.6, driftX: 24, driftY: -36, rot: -60 },
  { id: 'd5', left: '58%', top: '82%', size: 9, kind: 'petal', dur: 10.5, delay: 1.8, driftX: -26, driftY: -52, rot: 35 },
  { id: 'd6', left: '72%', top: '24%', size: 5, kind: 'mote', dur: 8.5, delay: 0.4, driftX: -20, driftY: -44, rot: 0 },
  { id: 'd7', left: '84%', top: '64%', size: 8, kind: 'petal', dur: 11.8, delay: 2.5, driftX: -24, driftY: -48, rot: -40 },
  { id: 'd8', left: '92%', top: '20%', size: 6, kind: 'mote', dur: 10, delay: 1.5, driftX: -16, driftY: -38, rot: 0 },
  { id: 'd9', left: '12%', top: '48%', size: 4, kind: 'mote', dur: 9.5, delay: 3.1, driftX: 18, driftY: -40, rot: 0 },
  { id: 'd10', left: '88%', top: '44%', size: 4.5, kind: 'mote', dur: 10.8, delay: 0.9, driftX: -22, driftY: -46, rot: 0 },
] as const;

// Tiny radiating sparkles where the groom's and bride's hands meet in the center
const JOIN_SPARKLES = [
  { id: 's1', x: -24, y: -22, size: 5, delay: 0 },
  { id: 's2', x: 26, y: -26, size: 6, delay: 0.5 },
  { id: 's3', x: -42, y: 8, size: 4, delay: 1.1 },
  { id: 's4', x: 40, y: 12, size: 4.5, delay: 1.6 },
  { id: 's5', x: -6, y: -34, size: 4, delay: 0.8 },
  { id: 's6', x: 10, y: 28, size: 5, delay: 1.3 },
] as const;

/**
 * Translucent floating golden petals and soft light dust drifting slowly in 3D space behind the section.
 */
function AmbientGoldenParticles() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {GOLDEN_DUST.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.left, top: p.top }}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.85, rotate: p.rot }}
          animate={{
            opacity: [0.12, p.kind === 'petal' ? 0.52 : 0.62, 0.14],
            x: [0, p.driftX, 0],
            y: [0, p.driftY, 0],
            scale: [0.85, 1.15, 0.9],
            rotate: p.kind === 'petal' ? [p.rot, p.rot + 75, p.rot] : 0,
            rotateY: p.kind === 'petal' ? [0, 55, 0] : 0,
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={
            p.kind === 'petal'
              ? 'absolute rounded-[60%_40%_65%_35%/45%_60%_40%_55%] bg-gradient-to-br from-[#F2D99B]/85 via-[#D5B56E]/65 to-[#C49642]/45 shadow-[0_2px_10px_rgba(213,181,110,0.28)] will-change-transform'
              : 'absolute rounded-full bg-[radial-gradient(circle,#FFF6DC_0%,#E0BC70_55%,transparent_100%)] shadow-[0_0_10px_rgba(220,180,96,0.55)] will-change-transform'
          }
        >
          <span
            style={{
              display: 'block',
              width: p.size,
              height: p.kind === 'petal' ? p.size * 1.45 : p.size,
            }}
          />
        </motion.span>
      ))}
    </div>
  );
}

/**
 * Scroll-linked single word reveal (preserves all Gujarati ligatures & matras cleanly).
 */
function ScrollWord({
  word,
  index,
  total,
  progress,
  start,
  end,
  isLast,
  wordClassName = '',
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  start: number;
  end: number;
  isLast: boolean;
  wordClassName?: string;
}) {
  const step = (end - start) / Math.max(1, total);
  const wStart = start + index * step * 0.85;
  const wEnd = Math.min(1, wStart + Math.max(0.032, step * 1.4));

  const opacity = useTransform(progress, [wStart, wEnd], [0, 1]);
  const y = useTransform(progress, [wStart, wEnd], [12, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block will-change-transform ${wordClassName}`.trim()}
    >
      {word}
      {!isLast ? '\u00A0' : ''}
    </motion.span>
  );
}

/**
 * Reveals Gujarati text word-by-word synced smoothly to scroll progress in reading order.
 */
function ScrollRevealWords({
  text,
  progress,
  start,
  end,
  className = '',
  wordClassName = '',
  as = 'p',
}: {
  text: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  className?: string;
  wordClassName?: string;
  as?: 'p' | 'span' | 'h2';
}) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={`${className} ${wordClassName}`.trim()}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <ScrollWord
          key={`${word}-${i}`}
          word={word}
          index={i}
          total={words.length}
          progress={progress}
          start={start}
          end={end}
          isLast={i === words.length - 1}
          wordClassName={wordClassName}
        />
      ))}
    </Tag>
  );
}

/**
 * Circular antique-gold 3D portrait frame floating slightly forward (translateZ)
 * with a soft pulsing gold rim light and continuous gentle breathing motion.
 */
function CouplePortrait({
  src,
  alt,
  fallbackInitial,
  delay = 0,
}: {
  src?: string;
  alt: string;
  fallbackInitial: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="relative shrink-0"
      style={{ transform: 'translateZ(26px)', transformStyle: 'preserve-3d' }}
    >
      {/* Soft pulsing golden rim light & breathing aura */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [0.95, 1.12, 0.95],
            opacity: [0.38, 0.82, 0.38],
          }}
          transition={{
            duration: 3.8,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(226,192,114,0.58)_0%,rgba(213,181,110,0.28)_50%,rgba(107,29,43,0.08)_68%,transparent_80%)]"
        />
      )}

      {/* Subtle orbiting gold rim accent */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute -inset-1 rounded-full border border-dashed border-[#D5B56E]/60"
        />
      )}

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -4, 0], scale: [1, 1.025, 1] }
        }
        transition={{
          duration: 4.4,
          delay: delay * 1.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex h-20 w-20 items-end justify-center overflow-hidden rounded-full border-2 border-[#F0CA6C] bg-gradient-to-b from-[#8A0E18]/75 to-[#4A040A]/85 shadow-[0_14px_28px_rgba(20,2,4,0.58),0_0_20px_rgba(240,198,94,0.48),inset_0_0_14px_rgba(255,224,132,0.28)] sm:h-24 sm:w-24 lg:h-[104px] lg:w-[104px]"
      >
        {!failed && src ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-[106%] w-[106%] max-w-none select-none object-contain object-bottom drop-shadow-[0_6px_12px_rgba(20,2,4,0.45)]"
          />
        ) : (
          <span className="font-display text-2xl font-bold text-[#FCE6A2]">
            {fallbackInitial}
          </span>
        )}
      </motion.div>
    </div>
  );
}

/**
 * Interactive 3D royal card with scroll-linked flip-in entrance, layered depth shadows,
 * metallic gold shimmer sweep, and cursor/tap 3D tilt physics.
 */
function RoyalCoupleCard3D({
  side,
  progress,
  start,
  end,
  children,
}: {
  side: 'left' | 'right';
  progress: MotionValue<number>;
  start: number;
  end: number;
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Scroll-linked 3D entrance flip-in
  const entryOpacity = useTransform(progress, [start, end - 0.02], [0, 1]);
  const entryX = useTransform(progress, [start, end], [side === 'left' ? -28 : 28, 0]);
  const entryRotateY = useTransform(progress, [start, end], [side === 'left' ? 24 : -24, 0]);
  const entryRotateX = useTransform(progress, [start, end], [16, 0]);
  const entryScale = useTransform(progress, [start, end], [0.92, 1]);

  // Interactive hover / tap tilt physics
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 220, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 220, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(px * 12);
    rawTiltX.set(-py * 10);
  };

  const handlePointerReset = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                opacity: entryOpacity,
                x: entryX,
                rotateY: entryRotateY,
                rotateX: entryRotateX,
                scale: entryScale,
                transformStyle: 'preserve-3d',
              }
        }
        className="h-full will-change-transform"
      >
        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerReset}
          onPointerUp={handlePointerReset}
          onPointerCancel={handlePointerReset}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="group relative flex h-full flex-col items-center justify-start gap-2.5 overflow-hidden rounded-2xl border-2 border-[#E6BF62]/90 bg-gradient-to-b from-[#7A0B14] via-[#62070F] to-[#4A040A] px-3 py-4 text-center shadow-[0_26px_52px_-8px_rgba(38,4,8,0.58),0_12px_24px_-6px_rgba(98,8,16,0.42),inset_0_0_26px_rgba(240,196,92,0.18),inset_0_1px_0_rgba(255,244,202,0.55)] transition-shadow duration-300 hover:shadow-[0_32px_64px_-10px_rgba(32,2,6,0.68),0_14px_30px_-6px_rgba(182,134,38,0.38),inset_0_0_32px_rgba(245,204,104,0.26),inset_0_1px_0_rgba(255,248,218,0.72)] will-change-transform sm:gap-3 sm:px-6 sm:py-5"
        >
          {/* Delicate silver embroidered floral motif blended over rich dark royal red */}
          <div
            aria-hidden="true"
            className="royal-silver-zari-overlay pointer-events-none absolute inset-0"
            style={{ opacity: 0.2 }}
          />
          {/* Deep ruby-gold radial glow behind portrait and embossed gold typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(176,24,36,0.34)_0%,rgba(94,8,16,0.14)_56%,rgba(36,2,6,0.46)_100%)]"
          />
          {/* Periodic soft metallic champagne-gold shimmer sweep across dark 3D card surface */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-140%' }}
              animate={{ x: ['-140%', '220%'] }}
              transition={{
                duration: 3.6,
                delay: side === 'left' ? 0.6 : 1.9,
                repeat: Infinity,
                repeatDelay: 4.2,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FBE293]/18 to-transparent"
            />
          )}

          {/* Crisp double inner antique gold rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[4px] rounded-[12px] border border-[#F0CE74]/42 shadow-[inset_0_1px_0_rgba(255,244,202,0.22)]"
          />

          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function CoupleRevealSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [leftFailed, setLeftFailed] = useState(false);
  const [rightFailed, setRightFailed] = useState(false);

  // Tracks scroll progression through the pinned stage
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Both 3D hands slide smoothly all the way inward from opposite edges until their fingertips meet and join
  const leftHandX = useTransform(smooth, [0.08, 0.36, 0.56, 1], ['-88%', '-12%', '10%', '10%']);
  const rightHandX = useTransform(smooth, [0.08, 0.36, 0.56, 1], ['88%', '12%', '-10%', '-10%']);
  const leftHandY = useTransform(smooth, [0.08, 0.56], [8, 0]);
  const rightHandY = useTransform(smooth, [0.08, 0.56], [8, 4]);
  const leftHandRotate = useTransform(smooth, [0.08, 0.56], [-4, 0]);
  const rightHandRotate = useTransform(smooth, [0.08, 0.56], [4, 0]);
  const handsOpacity = useTransform(smooth, [0.08, 0.22, 1], [0, 1, 1]);

  // 3D depth forward zoom/lift & subtle tilt on the joined hands stage as the user scrolls
  const handsStageScale = useTransform(smooth, [0.08, 0.42, 0.62, 1], [0.92, 0.99, 1.07, 1.03]);
  const handsStageRotateX = useTransform(smooth, [0.08, 0.42, 0.62, 1], [12, 4, 0, -2]);
  const handsStageY = useTransform(smooth, [0.08, 0.56, 1], [16, -4, 0]);

  // Sculpted 3D typography depth motion (parallax lift + gentle tilt) for "ગૌરાંગ સંગ પ્રિયા"
  const namesY = useTransform(smooth, [0.16, 0.4, 0.85], [30, 0, -8]);
  const namesScale = useTransform(smooth, [0.16, 0.42, 0.85], [0.94, 1.02, 1]);
  const namesRotateX = useTransform(smooth, [0.16, 0.4], [14, 0]);
  const groomWordOpacity = useTransform(smooth, [0.18, 0.28], [0, 1]);
  const groomWordX = useTransform(smooth, [0.18, 0.28], [-18, 0]);
  const connWordOpacity = useTransform(smooth, [0.24, 0.33], [0, 1]);
  const connWordScale = useTransform(smooth, [0.24, 0.33], [0.65, 1]);
  const brideWordOpacity = useTransform(smooth, [0.29, 0.38], [0, 1]);
  const brideWordX = useTransform(smooth, [0.29, 0.38], [18, 0]);

  // Subtle decorative divider draw synced as hands join together
  const dividerOpacity = useTransform(smooth, [0.58, 0.68], [0, 1]);
  const dividerScaleX = useTransform(smooth, [0.58, 0.7], [0.3, 1]);

  // Golden divine glow halo & radiating sparkles bloom right where the two hands meet
  const centerGlowOpacity = useTransform(smooth, [0.46, 0.62, 1], [0, 1, 0.82]);
  const centerGlowScale = useTransform(smooth, [0.46, 0.64], [0.55, 1.15]);

  return (
    <section
      ref={sectionRef}
      id="couple-reveal"
      className="relative h-[260vh] w-full bg-transparent"
      aria-label={WEDDING_CONFIG.sectionTitles.revealEyebrow}
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-8 sm:py-8">
        {/* Exact cover-page soft blush-crimson & golden radial warmth */}
        <div
          aria-hidden="true"
          className="royal-cover-glow pointer-events-none absolute inset-0"
        />

        {/* Soft translucent floating golden petals & light dust drifting in 3D space */}
        <AmbientGoldenParticles />

        <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          {/* Eyebrow word-by-word scroll reveal */}
          <ScrollRevealWords
            as="p"
            text={WEDDING_CONFIG.sectionTitles.revealEyebrow}
            progress={smooth}
            start={0.08}
            end={0.22}
            className="gold-foil-3d-body text-xs font-bold tracking-widest sm:text-sm"
          />

          {/* Sculpted 3D metallic antique gold foil typography with scroll-linked depth parallax lift */}
          <div style={{ perspective: '900px' }} className="relative isolate mt-2 w-full sm:mt-3">
            <GoldenHeadingAura compact />
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: namesY,
                      scale: namesScale,
                      rotateX: namesRotateX,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="will-change-transform"
            >
              <h2 className="font-display text-[clamp(2rem,6.6vw,4.35rem)] font-extrabold leading-[1.18]">
                <motion.span
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: groomWordOpacity, x: groomWordX }
                  }
                  className="gold-foil-3d inline-block will-change-transform"
                >
                  {WEDDING_CONFIG.couple.groomFirstName}
                </motion.span>
                <motion.span
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: connWordOpacity, scale: connWordScale }
                  }
                  className="gold-foil-3d-sub mx-2.5 inline-block font-semibold will-change-transform sm:mx-4"
                >
                  {WEDDING_CONFIG.couple.connector}
                </motion.span>
                <motion.span
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: brideWordOpacity, x: brideWordX }
                  }
                  className="gold-foil-3d inline-block will-change-transform"
                >
                  {WEDDING_CONFIG.couple.brideFirstName}
                </motion.span>
              </h2>
            </motion.div>
          </div>

          {/* Center interactive 3D stage: perspective container + forward zoom/lift + glowing halo & sparkles */}
          <div
            style={{ perspective: '1000px' }}
            className="relative my-3 flex h-[116px] w-full max-w-4xl items-center justify-center sm:my-5 sm:h-[168px] lg:h-[196px]"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: handsStageScale,
                      rotateX: handsStageRotateX,
                      y: handsStageY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative flex h-full w-full items-center justify-center will-change-transform"
            >
              {/* Soft warm golden divine glow halo & radiating sparkles where hands meet */}
              <motion.div
                aria-hidden="true"
                style={{
                  opacity: prefersReducedMotion ? 0.8 : centerGlowOpacity,
                  scale: prefersReducedMotion ? 1 : centerGlowScale,
                }}
                className="pointer-events-none absolute flex items-center justify-center"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [0.94, 1.12, 0.94], opacity: [0.55, 0.9, 0.55] }
                  }
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(232,196,112,0.48)_0%,rgba(213,181,110,0.22)_42%,rgba(107,29,43,0.06)_62%,transparent_76%)] sm:h-52 sm:w-52"
                />
                {!prefersReducedMotion &&
                  JOIN_SPARKLES.map((sp) => (
                    <motion.span
                      key={sp.id}
                      style={{ width: sp.size, height: sp.size }}
                      animate={{
                        x: [0, sp.x * 1.15, sp.x * 0.7],
                        y: [0, sp.y * 1.15, sp.y * 0.65],
                        opacity: [0, 0.92, 0],
                        scale: [0.4, 1.25, 0.4],
                      }}
                      transition={{
                        duration: 2.8,
                        delay: sp.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="absolute rounded-full bg-[radial-gradient(circle,#FFF9E6_0%,#E2BC68_60%,transparent_100%)] shadow-[0_0_8px_rgba(226,188,104,0.85)]"
                    />
                  ))}
              </motion.div>

              {/* Soft continuous floating wrapper for joined hands */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex w-full items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Left 3D Groom Hand (transparent PNG cutout) */}
                <motion.div
                  style={
                    prefersReducedMotion
                      ? { x: '10%', opacity: 1 }
                      : { x: leftHandX, y: leftHandY, rotate: leftHandRotate, opacity: handsOpacity }
                  }
                  className="relative z-10 flex w-[54%] max-w-[390px] items-center justify-end pr-0 will-change-transform sm:w-[50%]"
                >
                  {!leftFailed && WEDDING_CONFIG.media.groomHandImageUrl ? (
                    <img
                      src={WEDDING_CONFIG.media.groomHandImageUrl}
                      alt={WEDDING_CONFIG.media.groomHandImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setLeftFailed(true)}
                      className="h-auto w-full select-none object-contain"
                    />
                  ) : (
                    <FallbackHandSvg side="left" className="h-auto w-full max-w-[280px]" />
                  )}
                </motion.div>

                {/* Right 3D Bride Hand (Mehendi + Gold/Maroon Bangles, transparent PNG cutout) */}
                <motion.div
                  style={
                    prefersReducedMotion
                      ? { x: '-10%', opacity: 1 }
                      : { x: rightHandX, y: rightHandY, rotate: rightHandRotate, opacity: handsOpacity }
                  }
                  className="relative z-20 flex w-[54%] max-w-[390px] items-center justify-start pl-0 will-change-transform sm:w-[50%]"
                >
                  {!rightFailed && WEDDING_CONFIG.media.brideHandImageUrl ? (
                    <img
                      src={WEDDING_CONFIG.media.brideHandImageUrl}
                      alt={WEDDING_CONFIG.media.brideHandImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setRightFailed(true)}
                      className="h-auto w-full select-none object-contain"
                    />
                  ) : (
                    <FallbackHandSvg side="right" className="h-auto w-full max-w-[280px]" />
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Smooth transition into heartfelt Gujarati invitation message + word-by-word scroll reveal */}
          <div className="relative flex w-full max-w-3xl flex-col items-center justify-start">
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: dividerOpacity, scaleX: dividerScaleX }
              }
              transition={{ ease: EASE_ROYAL }}
              className="mb-3 will-change-transform"
            >
              <GoldDivider className="w-36 sm:w-52" />
            </motion.div>

            <ScrollRevealWords
              as="p"
              text={`“${WEDDING_CONFIG.couple.invitationMessage}”`}
              progress={smooth}
              start={0.65}
              end={0.79}
              className="gold-foil-3d-body font-display text-lg font-bold leading-snug sm:text-2xl lg:text-[1.65rem]"
            />

            <ScrollRevealWords
              as="p"
              text={WEDDING_CONFIG.couple.invitationSubMessage}
              progress={smooth}
              start={0.73}
              end={0.86}
              className="gold-foil-3d-body mt-2 max-w-xl text-xs font-medium leading-relaxed sm:text-sm lg:text-[15px]"
            />

            {/* Interactive 3D Groom & Bride cards: centered vertical stack (photo top, highlighted name middle, bold dark parents bottom) */}
            <div className="mt-4 grid w-full max-w-3xl grid-cols-2 items-stretch gap-3 border-t border-[#C99D44]/55 pt-4 sm:mt-5 sm:gap-5 sm:pt-5">
              {/* Groom 3D interactive card */}
              <RoyalCoupleCard3D side="left" progress={smooth} start={0.76} end={0.89}>
                <CouplePortrait
                  src={WEDDING_CONFIG.media.groomPortraitUrl}
                  alt={WEDDING_CONFIG.media.groomPortraitAlt}
                  fallbackInitial={WEDDING_CONFIG.couple.groomFirstName.charAt(0)}
                  delay={0}
                />
                <div
                  className="relative z-10 flex w-full flex-col items-center text-center"
                  style={{ transform: 'translateZ(14px)' }}
                >
                  <div className="inline-flex items-center justify-center rounded-full border border-[#F0CA6C]/80 bg-gradient-to-r from-[#52050B] via-[#7A0B14] to-[#52050B] px-3.5 py-1 shadow-[0_6px_16px_rgba(22,2,4,0.48),inset_0_1px_0_rgba(255,244,202,0.36)] sm:px-5 sm:py-1.5">
                    <ScrollRevealWords
                      as="p"
                      text={WEDDING_CONFIG.couple.groomFullName}
                      progress={smooth}
                      start={0.82}
                      end={0.89}
                      className="font-display text-base font-extrabold tracking-wide sm:text-xl lg:text-[1.45rem]"
                      wordClassName="gold-foil-3d-cover"
                    />
                  </div>
                  <ScrollRevealWords
                    as="p"
                    text={WEDDING_CONFIG.couple.groomParents}
                    progress={smooth}
                    start={0.85}
                    end={0.95}
                    className="mt-2 text-[12px] font-semibold leading-snug sm:mt-2.5 sm:text-[14px] sm:font-bold sm:leading-relaxed lg:text-[14.5px]"
                    wordClassName="gold-foil-3d-cover-body"
                  />
                </div>
              </RoyalCoupleCard3D>

              {/* Bride 3D interactive card */}
              <RoyalCoupleCard3D side="right" progress={smooth} start={0.8} end={0.93}>
                <CouplePortrait
                  src={WEDDING_CONFIG.media.bridePortraitUrl}
                  alt={WEDDING_CONFIG.media.bridePortraitAlt}
                  fallbackInitial={WEDDING_CONFIG.couple.brideFirstName.charAt(0)}
                  delay={0.6}
                />
                <div
                  className="relative z-10 flex w-full flex-col items-center text-center"
                  style={{ transform: 'translateZ(14px)' }}
                >
                  <div className="inline-flex items-center justify-center rounded-full border border-[#F0CA6C]/80 bg-gradient-to-r from-[#52050B] via-[#7A0B14] to-[#52050B] px-3.5 py-1 shadow-[0_6px_16px_rgba(22,2,4,0.48),inset_0_1px_0_rgba(255,244,202,0.36)] sm:px-5 sm:py-1.5">
                    <ScrollRevealWords
                      as="p"
                      text={WEDDING_CONFIG.couple.brideFullName}
                      progress={smooth}
                      start={0.85}
                      end={0.92}
                      className="font-display text-base font-extrabold tracking-wide sm:text-xl lg:text-[1.45rem]"
                      wordClassName="gold-foil-3d-cover"
                    />
                  </div>
                  <ScrollRevealWords
                    as="p"
                    text={WEDDING_CONFIG.couple.brideParents}
                    progress={smooth}
                    start={0.88}
                    end={0.98}
                    className="mt-2 text-[12px] font-semibold leading-snug sm:mt-2.5 sm:text-[14px] sm:font-bold sm:leading-relaxed lg:text-[14.5px]"
                    wordClassName="gold-foil-3d-cover-body"
                  />
                </div>
              </RoyalCoupleCard3D>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

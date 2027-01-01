import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { GoldDivider } from './WeddingMotifs';
import { ChamundaMaaEmblem } from './ChamundaMaaEmblem';
import { AnimatedWords } from './AnimatedText';
import { GoldenHeadingAura, MarigoldToranGarlands } from './RoyalPalaceDecor';

interface HeroSectionProps {
  /** Plays staggered entrance animations smoothly right when the opening ribbon reveals the hero */
  isRevealed?: boolean;
  /** Optional personalized guest name from ?to= query parameter */
  guestName?: string;
}

export function HeroSection({ isRevealed = true, guestName }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const trimmedGuest = guestName?.trim() ?? '';
  const salutationText = trimmedGuest
    ? `સ્નેહી શ્રી, ${trimmedGuest}`
    : WEDDING_CONFIG.guestSalutation;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Gentle scrubbed parallax depth on hero image and text
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  const handleScrollDown = () => {
    const nextSection = document.getElementById('couple-reveal');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="royal-mandala-bg relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[#DDE0E4]"
    >
      {/* Subtle heritage palace texture softly blended over the seamless cream floral embroidery */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        {!imgFailed && WEDDING_CONFIG.media.heroBannerUrl ? (
          <img
            src={WEDDING_CONFIG.media.heroBannerUrl}
            alt={WEDDING_CONFIG.media.heroBannerAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center opacity-10 mix-blend-multiply"
          />
        ) : (
          <div className="royal-mandala-bg h-full w-full" />
        )}

        {/* Soft cool metallic silver translucent radial readability glow */}
        <div className="royal-cover-glow pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#DDE0E4]/30 via-[#E2E5EA]/18 to-[#D8DCE2]/44" />
      </motion.div>

      {/* Delicate swaying marigold torans & brass bells from both top sides */}
      <MarigoldToranGarlands variant="hero" />

      {/* Top delicate hairline arch corner accents (md+ desktop only for edge-to-edge mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 z-10 hidden rounded-[2rem] border border-[#B68D40]/28 md:block lg:inset-8"
      />

      {/* Main Centered Welcome Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-7 pt-[max(5.75rem,calc(env(safe-area-inset-top)+4.25rem))] pb-16 text-center will-change-transform sm:px-14 sm:pt-[max(5.5rem,env(safe-area-inset-top))] sm:pb-18"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 14 }}
          animate={
            isRevealed
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.9, y: 14 }
          }
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 sm:mb-4"
        >
          <ChamundaMaaEmblem size="hero" />
        </motion.div>

        <AnimatedWords
          as="p"
          text={WEDDING_CONFIG.heroBlessing}
          immediate
          active={isRevealed}
          shimmer="foil"
          delay={0.14}
          stagger={0.075}
          className="font-display text-lg font-extrabold tracking-wide sm:text-xl"
        />

        <motion.div
          initial={{ opacity: 0, scaleX: 0.35 }}
          animate={isRevealed ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.35 }}
          transition={{ duration: 0.72, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="my-4 sm:my-5"
        >
          <GoldDivider className="w-44 sm:w-64" />
        </motion.div>

        <AnimatedWords
          as="p"
          text={WEDDING_CONFIG.weddingHeaderLabel}
          immediate
          active={isRevealed}
          shimmer="foil-sub"
          delay={0.34}
          stagger={0.07}
          className="text-sm font-bold tracking-wide sm:text-base"
        />

        <div className="relative isolate mt-3 w-full sm:mt-4">
          <GoldenHeadingAura />
          <h1 className="font-display text-[clamp(2.65rem,8.8vw,5.25rem)] font-bold leading-[1.18] tracking-tight">
            <motion.span
              initial={{ opacity: 0, x: -16, y: 12 }}
              animate={
                isRevealed ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -16, y: 12 }
              }
              transition={{ duration: 0.75, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="gold-foil-3d inline-block will-change-transform"
            >
              {WEDDING_CONFIG.couple.groomFirstName}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.65, y: 10 }}
              animate={
                isRevealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.65, y: 10 }
              }
              transition={{ duration: 0.65, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
              className="gold-foil-3d-sub mx-3 inline-block font-semibold will-change-transform sm:mx-5"
            >
              {WEDDING_CONFIG.couple.connector}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 16, y: 12 }}
              animate={
                isRevealed ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 16, y: 12 }
              }
              transition={{ duration: 0.75, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
              className="gold-foil-3d inline-block will-change-transform"
            >
              {WEDDING_CONFIG.couple.brideFirstName}
            </motion.span>
          </h1>
        </div>

        {/* Clean unboxed metadata separated by typographic dot with staggered shimmer reveal */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-base font-bold sm:mt-6 sm:text-lg">
          <AnimatedWords
            as="span"
            text={WEDDING_CONFIG.weddingDateSummary}
            immediate
            active={isRevealed}
            shimmer="foil-sub"
            delay={0.78}
            stagger={0.08}
            className="inline-block tabular-nums"
          />
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.45, delay: 0.96, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block text-[#A97A22]"
          >
            ·
          </motion.span>
          <AnimatedWords
            as="span"
            text={WEDDING_CONFIG.weddingCitySummary}
            immediate
            active={isRevealed}
            shimmer="foil-sub"
            delay={1.0}
            stagger={0.08}
            className="inline-block"
          />
        </div>

        <AnimatedWords
          as="p"
          text={WEDDING_CONFIG.couple.invitationMessage}
          immediate
          active={isRevealed}
          shimmer="foil-body"
          delay={1.12}
          stagger={0.052}
          className="mt-4 max-w-md text-sm font-medium leading-relaxed sm:text-base"
        />

        <AnimatedWords
          as="p"
          text={salutationText}
          immediate
          active={isRevealed}
          shimmer="foil-sub"
          delay={1.32}
          stagger={0.07}
          className="mt-5 font-display text-base font-bold tracking-wide sm:text-lg"
        />
      </motion.div>

      {/* Scroll cue at bottom with word-by-word shimmer entrance */}
      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="relative z-20 flex flex-col items-center pb-7 sm:pb-9"
      >
        <button
          type="button"
          onClick={handleScrollDown}
          className="group flex min-h-[44px] flex-col items-center justify-center gap-1.5 px-5 py-2 text-[#5A3B0A] transition-colors hover:text-[#4D3106] focus-visible:rounded-xl cursor-pointer"
          aria-label={WEDDING_CONFIG.scrollHint}
        >
          <AnimatedWords
            as="span"
            text={WEDDING_CONFIG.scrollHint}
            immediate
            active={isRevealed}
            shimmer="foil-sub"
            delay={1.54}
            stagger={0.06}
            className="text-xs font-bold tracking-wide sm:text-sm"
          />
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={
              isRevealed ? { opacity: 1, y: [0, 6, 0] } : { opacity: 0, y: 6 }
            }
            transition={{
              opacity: { duration: 0.5, delay: 1.66 },
              y: { duration: 1.8, delay: 1.76, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#B0B7C2]/90 bg-[#E8EBEE]/90 text-[#471419] shadow-[0_2px_8px_rgba(40,46,56,0.14)] transition-colors group-hover:border-[#8A5E18]"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}

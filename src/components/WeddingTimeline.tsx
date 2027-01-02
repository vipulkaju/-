import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, ExternalLink, MapPin, Sparkles, Utensils } from 'lucide-react';
import { WEDDING_CONFIG, type WeddingEvent } from '../config/weddingConfig';
import { GoldDivider } from './WeddingMotifs';
import { AnimatedWords } from './AnimatedText';
import { GoldenHeadingAura, MarigoldToranGarlands } from './RoyalPalaceDecor';
import { EventCardLiveBackdrop } from './EventCardLiveBackdrop';
import { EventEnvelopeFold } from './EventEnvelopeFold';

interface WeddingTimelineProps {
  onSelectEventForCalendar: (event: WeddingEvent) => void;
  /** Optional personalized meal invitation note from ?bhojan= query parameter */
  bhojanNote?: string;
}

const GARBA_SPARKLES = [
  { top: '20%', left: '16%', size: 5, delay: 0, duration: 2.8 },
  { top: '16%', left: '34%', size: 4, delay: 0.7, duration: 3.1 },
  { top: '14%', left: '50%', size: 6, delay: 0.3, duration: 2.5 },
  { top: '18%', left: '68%', size: 4, delay: 1.1, duration: 3.2 },
  { top: '22%', left: '84%', size: 5, delay: 0.5, duration: 2.7 },
  { top: '34%', left: '26%', size: 4, delay: 1.4, duration: 3.4 },
  { top: '30%', left: '74%', size: 5, delay: 0.9, duration: 2.9 },
  { top: '48%', left: '50%', size: 7, delay: 0.2, duration: 3.0 },
] as const;

const MANDAP_PETALS = [
  { left: '14%', size: 7, color: '#F59E0B', delay: 0, duration: 8.5, drift: 18 },
  { left: '28%', size: 6, color: '#BE123C', delay: 2.1, duration: 9.2, drift: -14 },
  { left: '44%', size: 7, color: '#FBBF24', delay: 4.0, duration: 8.8, drift: 16 },
  { left: '62%', size: 6, color: '#FB923C', delay: 1.4, duration: 9.6, drift: -18 },
  { left: '78%', size: 7, color: '#E11D48', delay: 3.2, duration: 8.4, drift: -12 },
  { left: '88%', size: 6, color: '#F59E0B', delay: 5.0, duration: 9.0, drift: -16 },
] as const;

const MANDAP_SPARKLES = [
  { top: '34%', left: '48%', size: 5, delay: 0.1, duration: 3.2 },
  { top: '44%', left: '56%', size: 4, delay: 1.1, duration: 2.8 },
  { top: '26%', left: '39%', size: 4, delay: 0.6, duration: 3.5 },
  { top: '28%', left: '63%', size: 4, delay: 1.5, duration: 3.1 },
  { top: '76%', left: '52%', size: 6, delay: 0.3, duration: 2.1 },
] as const;

const BHOJAN_SPARKLES = [
  { top: '26%', left: '49%', size: 5, delay: 0.1, duration: 3.1 },
  { top: '34%', left: '30%', size: 4, delay: 0.9, duration: 3.4 },
  { top: '32%', left: '68%', size: 4, delay: 0.5, duration: 2.9 },
  { top: '62%', left: '56%', size: 5, delay: 1.2, duration: 3.2 },
  { top: '68%', left: '38%', size: 4, delay: 0.4, duration: 3.0 },
  { top: '58%', left: '72%', size: 4, delay: 1.5, duration: 3.3 },
] as const;

const JAAN_PETALS = [
  { left: '18%', size: 6, color: '#F59E0B', delay: 0.2, duration: 7.8, drift: 16 },
  { left: '36%', size: 6, color: '#FBBF24', delay: 2.0, duration: 8.6, drift: -14 },
  { left: '54%', size: 7, color: '#FB923C', delay: 3.6, duration: 8.0, drift: 18 },
  { left: '70%', size: 6, color: '#F59E0B', delay: 1.1, duration: 8.9, drift: -16 },
  { left: '84%', size: 5, color: '#E11D48', delay: 4.4, duration: 8.2, drift: -12 },
] as const;

const JAAN_SPARKLES = [
  { top: '24%', left: '52%', size: 5, delay: 0.2, duration: 3.0 },
  { top: '34%', left: '34%', size: 4, delay: 0.8, duration: 3.2 },
  { top: '30%', left: '66%', size: 4, delay: 1.3, duration: 2.9 },
  { top: '48%', left: '46%', size: 5, delay: 0.5, duration: 3.4 },
  { top: '42%', left: '60%', size: 4, delay: 1.6, duration: 3.1 },
] as const;

function EventMedia({ event }: { event: WeddingEvent }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  if (event.videoUrl && !videoFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-[#2B1E1A]">
        <video
          src={event.videoUrl}
          poster={event.imageUrl}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onError={() => setVideoFailed(true)}
          aria-label={event.imageAlt ?? event.title}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {/* Subtle festive golden fairy-light shimmer overlay */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.14, 0.34, 0.14] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,214,122,0.42),transparent_62%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {GARBA_SPARKLES.map((dot, idx) => (
            <motion.span
              key={idx}
              style={{
                top: dot.top,
                left: dot.left,
                width: dot.size,
                height: dot.size,
              }}
              animate={{
                opacity: [0.2, 0.95, 0.2],
                scale: [0.75, 1.35, 0.75],
              }}
              transition={{
                duration: dot.duration,
                delay: dot.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#FFE9A8] shadow-[0_0_10px_2px_rgba(255,204,102,0.85)]"
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2B1E1A]/28 to-transparent"
        />
      </div>
    );
  }

  if (event.accentStyle === 'mandap' && event.imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-[#F2E9DE]">
        <motion.img
          src={event.imageUrl}
          alt={event.imageAlt ?? event.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          animate={{
            scale: [1.02, 1.1, 1.02],
            x: ['-0.8%', '0.8%', '-0.8%'],
            y: ['0.4%', '-0.9%', '0.4%'],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-full w-full object-cover object-center will-change-transform"
        />
        {/* Warm early-morning golden sunlight glow streaming from the mandap arch */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.22, 0.44, 0.22] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,222,148,0.48),transparent_60%)]"
        />
        {/* Gentle drifting marigold and rose petals */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {MANDAP_PETALS.map((petal, idx) => (
            <motion.span
              key={idx}
              style={{
                left: petal.left,
                top: '-6%',
                width: petal.size,
                height: petal.size * 0.68,
                backgroundColor: petal.color,
              }}
              animate={{
                y: ['0%', '1180%'],
                x: [0, petal.drift, petal.drift * 0.35],
                rotate: [0, 140, 290],
                opacity: [0, 0.78, 0.72, 0],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute rounded-full shadow-[0_1px_4px_rgba(78,18,29,0.2)]"
            />
          ))}
        </div>
        {/* Soft golden morning dust & diya sparkles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {MANDAP_SPARKLES.map((dot, idx) => (
            <motion.span
              key={idx}
              style={{
                top: dot.top,
                left: dot.left,
                width: dot.size,
                height: dot.size,
              }}
              animate={{
                opacity: [0.18, 0.9, 0.18],
                scale: [0.8, 1.35, 0.8],
              }}
              transition={{
                duration: dot.duration,
                delay: dot.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#FFF0B8] shadow-[0_0_10px_2px_rgba(255,208,108,0.8)]"
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2B1E1A]/28 to-transparent"
        />
      </div>
    );
  }

  if (event.accentStyle === 'bhojan' && event.imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-[#F2E9DE]">
        <motion.img
          src={event.imageUrl}
          alt={event.imageAlt ?? event.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          animate={{
            scale: [1.02, 1.09, 1.02],
            x: ['0.7%', '-0.7%', '0.7%'],
            y: ['0.3%', '-0.7%', '0.3%'],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-full w-full object-cover object-center will-change-transform"
        />
        {/* Warm sunlit daytime golden glow across the festive dining hall */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.16, 0.36, 0.16] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(255,220,140,0.44),transparent_62%)]"
        />
        {/* Soft golden sparkles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {BHOJAN_SPARKLES.map((dot, idx) => (
            <motion.span
              key={idx}
              style={{
                top: dot.top,
                left: dot.left,
                width: dot.size,
                height: dot.size,
              }}
              animate={{
                opacity: [0.16, 0.9, 0.16],
                scale: [0.75, 1.35, 0.75],
              }}
              transition={{
                duration: dot.duration,
                delay: dot.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#FFF0B8] shadow-[0_0_10px_2px_rgba(255,208,108,0.82)]"
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2B1E1A]/28 to-transparent"
        />
      </div>
    );
  }

  if (event.accentStyle === 'jaan' && event.imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-[#F2E9DE]">
        <motion.img
          src={event.imageUrl}
          alt={event.imageAlt ?? event.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          animate={{
            scale: [1.02, 1.1, 1.02],
            x: ['-0.8%', '0.8%', '-0.8%'],
            y: ['0.3%', '-0.8%', '0.3%'],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-full w-full object-cover object-center will-change-transform"
        />
        {/* Warm afternoon golden glow across the joyful Baraat archway */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.18, 0.38, 0.18] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,218,132,0.45),transparent_62%)]"
        />
        {/* Gentle drifting marigold & rose petals */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {JAAN_PETALS.map((petal, idx) => (
            <motion.span
              key={idx}
              style={{
                left: petal.left,
                top: '-6%',
                width: petal.size,
                height: petal.size * 0.68,
                backgroundColor: petal.color,
              }}
              animate={{
                y: ['0%', '1180%'],
                x: [0, petal.drift, petal.drift * 0.3],
                rotate: [0, 150, 300],
                opacity: [0, 0.8, 0.72, 0],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute rounded-full shadow-[0_1px_4px_rgba(78,18,29,0.2)]"
            />
          ))}
        </div>
        {/* Soft golden sparkles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {JAAN_SPARKLES.map((dot, idx) => (
            <motion.span
              key={idx}
              style={{
                top: dot.top,
                left: dot.left,
                width: dot.size,
                height: dot.size,
              }}
              animate={{
                opacity: [0.18, 0.92, 0.18],
                scale: [0.75, 1.35, 0.75],
              }}
              transition={{
                duration: dot.duration,
                delay: dot.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#FFF0B8] shadow-[0_0_10px_2px_rgba(255,208,108,0.82)]"
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2B1E1A]/28 to-transparent"
        />
      </div>
    );
  }

  if (event.imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-[#F2E9DE]">
        <img
          src={event.imageUrl}
          alt={event.imageAlt ?? event.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="royal-ken-burns h-full w-full object-cover object-center"
        />
        {/* Warm golden palace sunlight glow */}
        <div
          aria-hidden="true"
          className="royal-glow-pulse pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,222,148,0.38),transparent_62%)]"
        />
        {/* Subtle festive sparkles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {MANDAP_SPARKLES.map((dot, idx) => (
            <span
              key={idx}
              style={{
                top: dot.top,
                left: dot.left,
                width: dot.size,
                height: dot.size,
                animationDuration: `${dot.duration + 1.4}s`,
                animationDelay: `${dot.delay}s`,
              }}
              className="royal-sparkle-rise absolute rounded-full bg-[#FFF0B8] shadow-[0_0_8px_2px_rgba(255,208,108,0.78)] will-change-transform"
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2B1E1A]/28 to-transparent"
        />
      </div>
    );
  }

  // Intentional royal maroon typographic panel for the Reception card (no repeated stock photos)
  if (event.accentStyle === 'reception') {
    return (
      <div className="relative flex aspect-[16/8] w-full flex-col items-center justify-center overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#6B1D2B] via-[#591622] to-[#3E0F18] px-6 py-8 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#D5B56E]/35"
        />
        <AnimatedWords
          as="p"
          text={WEDDING_CONFIG.blessing}
          delay={0.08}
          stagger={0.05}
          className="relative font-display text-xs font-medium tracking-widest text-[#E6CB88]"
        />
        <AnimatedWords
          as="p"
          text={`${WEDDING_CONFIG.couple.groomFirstName} ${WEDDING_CONFIG.couple.connector} ${WEDDING_CONFIG.couple.brideFirstName}`}
          delay={0.18}
          stagger={0.07}
          className="relative mt-2 font-display text-2xl font-bold text-[#FFFDF9] sm:text-3xl"
        />
        <AnimatedWords
          as="p"
          text="સ્નેહભોજન અને શુભેચ્છા મિલન"
          delay={0.28}
          stagger={0.05}
          className="relative mt-1 text-xs text-[#F2DFB4]/90 sm:text-sm"
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/9] w-full items-center justify-center rounded-t-2xl bg-gradient-to-br from-[#F3E9DB] to-[#E9DAC5]">
      <Sparkles className="h-8 w-8 text-[#B68D40]" aria-hidden="true" />
    </div>
  );
}

export function WeddingTimeline({ onSelectEventForCalendar, bhojanNote }: WeddingTimelineProps) {
  const trimmedBhojanNote = bhojanNote?.trim() ?? '';
  const [openEventIds, setOpenEventIds] = useState<Record<string, boolean>>({});
  const [silentResetKeys, setSilentResetKeys] = useState<Record<string, number>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const seenOpenRef = useRef<Record<string, boolean>>({});
  const pendingScrollAdjustRef = useRef<Array<{ eventId: string; previousHeight: number }>>([]);

  const openEventCard = (eventId: string) => {
    seenOpenRef.current[eventId] = false;
    setOpenEventIds((prev) => ({ ...prev, [eventId]: true }));
  };

  // Compensate exact height delta synchronously BEFORE paint so visible cards never shift even 1px
  useLayoutEffect(() => {
    const pending = pendingScrollAdjustRef.current;
    if (pending.length === 0) return;
    pendingScrollAdjustRef.current = [];

    let totalHeightDiff = 0;
    for (const item of pending) {
      const node = cardRefs.current[item.eventId];
      if (!node) continue;
      const newHeight = node.getBoundingClientRect().height;
      const diff = item.previousHeight - newHeight;
      if (diff > 0) {
        totalHeightDiff += diff;
      }
    }

    if (totalHeightDiff > 0) {
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollBy({
        top: -totalHeightDiff,
        behavior: 'instant' as ScrollBehavior,
      });
      html.style.scrollBehavior = prevBehavior;
    }
  }, [openEventIds]);

  // Silently reset any opened card back to its folded state once it moves 250px past the viewport edge
  useEffect(() => {
    const activeOpenIds = Object.keys(openEventIds).filter((id) => openEventIds[id]);
    if (activeOpenIds.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const toClose: string[] = [];
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const eventId = el.dataset.eventId;
          if (!eventId) continue;
          if (entry.isIntersecting) {
            seenOpenRef.current[eventId] = true;
          } else if (seenOpenRef.current[eventId]) {
            seenOpenRef.current[eventId] = false;
            const liveRect = el.getBoundingClientRect();
            // Only compensate scroll position when the card exited from ABOVE the viewport
            if (liveRect.bottom <= 0) {
              pendingScrollAdjustRef.current.push({
                eventId,
                previousHeight: liveRect.height,
              });
            }
            toClose.push(eventId);
          }
        }
        if (toClose.length > 0) {
          setSilentResetKeys((prev) => {
            const next = { ...prev };
            for (const id of toClose) {
              next[id] = (next[id] ?? 0) + 1;
            }
            return next;
          });
          setOpenEventIds((prev) => {
            const next = { ...prev };
            for (const id of toClose) {
              next[id] = false;
            }
            return next;
          });
        }
      },
      { threshold: 0, rootMargin: '250px 0px 250px 0px' },
    );

    for (const id of activeOpenIds) {
      const node = cardRefs.current[id];
      if (node) {
        observer.observe(node);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, [openEventIds]);

  return (
    <section
      id="timeline"
      className="relative w-full px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
      aria-labelledby="timeline-heading"
    >
      {/* Exact cover-page soft blush-golden warmth across the entire timeline */}
      <div aria-hidden="true" className="royal-cover-glow pointer-events-none absolute inset-0" />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 mx-auto mb-14 max-w-2xl text-center sm:mb-20"
        >
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.sectionTitles.timelineEyebrow}
            shimmer="foil-sub"
            delay={0.05}
            stagger={0.05}
            className="text-xs font-bold tracking-widest sm:text-sm"
          />
          <div className="relative isolate">
            <GoldenHeadingAura compact />
            <AnimatedWords
              as="h2"
              id="timeline-heading"
              text={WEDDING_CONFIG.sectionTitles.timelineHeading}
              shimmer="foil"
              delay={0.14}
              stagger={0.06}
              className="mt-2.5 font-display text-[clamp(2rem,5vw,3.1rem)] font-extrabold leading-tight"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto my-5"
          >
            <GoldDivider className="mx-auto w-44 sm:w-56" />
          </motion.div>
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.sectionTitles.timelineSubheading}
            shimmer="foil-body"
            delay={0.28}
            stagger={0.032}
            className="text-sm font-medium leading-relaxed sm:text-base"
          />
        </motion.div>

        {/* Vertical Timeline Grid */}
        <div className="relative">
          {/* Center hairline axis on desktop, left hairline axis on mobile */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-transparent via-[#A97A22]/70 to-transparent lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="flex flex-col gap-10 [overflow-anchor:none] sm:gap-14 lg:gap-16">
            {WEDDING_CONFIG.events.map((event, index) => {
              const isEven = index % 2 === 0;
              const isEventOpen = Boolean(openEventIds[event.id]);
              return (
                <div
                  key={event.id}
                  className="relative grid grid-cols-1 [overflow-anchor:none] lg:grid-cols-2 lg:items-center lg:gap-14"
                >
                  {/* Gold diamond timeline marker */}
                  <div
                    aria-hidden="true"
                    className="absolute top-7 left-4 z-20 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#A8B0BC] bg-[#DDE0E4] shadow-[0_2px_6px_rgba(40,46,56,0.18)] lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2"
                  >
                    <span className="h-2 w-2 rotate-45 bg-[#7A0B14]" />
                  </div>

                  {/* Card slot (alternating left/right on lg) */}
                  <motion.article
                    ref={(el) => {
                      cardRefs.current[event.id] = el;
                    }}
                    data-event-id={event.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`group relative z-20 ml-10 [overflow-anchor:none] lg:ml-0 ${
                      isEven ? 'lg:col-start-1' : 'lg:col-start-2'
                    }`}
                  >
                    <div className="royal-card-3d royal-mandala-bg relative rounded-2xl border border-[#B2B9C4]/90 bg-[#DDE0E4]">
                      <div className="relative">
                        <div className="relative overflow-hidden rounded-t-2xl">
                          <EventMedia event={event} />
                          {/* Subtle sweeping golden shimmer across photo edge */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 overflow-hidden"
                          >
                            <div
                              className="royal-rim-shimmer absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-[#FBE6A2]/28 to-transparent"
                              style={{ animationDelay: `${index * 1.4}s` }}
                            />
                          </div>
                          {/* Delicate royal double gold hairline inner frame */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-2 z-10 rounded-xl border border-[#E6CB88]/55 shadow-[inset_0_0_10px_rgba(230,203,136,0.22)]"
                          />
                        </div>
                        {/* Unclipped 3D swaying marigold torans & brass bells */}
                        <MarigoldToranGarlands variant="card" />
                      </div>

                      <EventEnvelopeFold
                        isOpen={isEventOpen}
                        silentResetKey={silentResetKeys[event.id] ?? 0}
                        onOpen={() => openEventCard(event.id)}
                        eventTitle={event.title}
                      >
                        <div className="relative overflow-hidden rounded-b-2xl p-5 [contain:layout_style_paint] sm:p-7">
                          {/* Soft cool silver translucent layer so event text, date, time & location stay crystal clear */}
                          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-b-2xl bg-[#E8EBEE]/72" />
                          <div aria-hidden="true" className="royal-cover-glow pointer-events-none absolute inset-0 rounded-b-2xl" />
                          {/* Tailored lightweight live ambient effect matching each wedding event */}
                          <EventCardLiveBackdrop accentStyle={event.accentStyle} />
                          <div className="relative z-10">
                          {/* Quiet unboxed kicker + day/date metadata with word-by-word reveal */}
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold sm:text-[13px]">
                            <AnimatedWords
                              as="span"
                              text={event.orderLabel}
                              shimmer="foil-body"
                              immediate
                              active={isEventOpen}
                              delay={0.14}
                              stagger={0.04}
                              className="inline-block"
                            />
                            <span aria-hidden="true" className="text-[#A97A22]">
                              ·
                            </span>
                            <AnimatedWords
                              as="span"
                              text={event.day}
                              shimmer="foil-body"
                              immediate
                              active={isEventOpen}
                              delay={0.2}
                              stagger={0.04}
                              className="inline-block"
                            />
                            <span aria-hidden="true" className="text-[#A97A22]">
                              ·
                            </span>
                            <AnimatedWords
                              as="span"
                              text={event.date}
                              shimmer="foil-body"
                              immediate
                              active={isEventOpen}
                              delay={0.24}
                              stagger={0.045}
                              className="inline-block tabular-nums"
                            />
                          </div>

                          <AnimatedWords
                            as="h3"
                            text={event.title}
                            shimmer="foil"
                            immediate
                            active={isEventOpen}
                            delay={0.22}
                            stagger={0.05}
                            className="mt-2 font-display text-2xl font-extrabold leading-snug sm:text-[1.75rem]"
                          />
                          <AnimatedWords
                            as="p"
                            text={event.subtitle}
                            shimmer="foil-body"
                            immediate
                            active={isEventOpen}
                            delay={0.3}
                            stagger={0.036}
                            className="mt-1 text-sm font-medium sm:text-[15px]"
                          />

                          {event.id === 'bhojan-samarambh' && trimmedBhojanNote ? (
                            <motion.div
                              initial={false}
                              animate={isEventOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                              transition={{ duration: 0.5, delay: isEventOpen ? 0.32 : 0, ease: [0.16, 1, 0.3, 1] }}
                              className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-[#B0B7C2]/90 bg-[#E2E6EB]/92 px-3.5 py-2 text-xs font-bold shadow-[0_2px_10px_rgba(40,46,56,0.12)] sm:text-sm"
                            >
                              <Utensils
                                className="h-3.5 w-3.5 shrink-0 text-[#6B470B]"
                                aria-hidden="true"
                              />
                              <span className="gold-foil-3d-body">ભોજન સમારંભ માટે આમંત્રણ: {trimmedBhojanNote}</span>
                            </motion.div>
                          ) : null}

                          {/* Structured details separated by clean hairline */}
                          <motion.div
                            initial={false}
                            animate={isEventOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                            transition={{ duration: 0.55, delay: isEventOpen ? 0.3 : 0, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-5 space-y-2.5 border-t border-[#C99D44]/45 pt-4 text-sm sm:text-[15px]"
                          >
                            <div className="flex items-start gap-2.5">
                              <Clock
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6214]"
                                aria-hidden="true"
                              />
                              <AnimatedWords
                                as="span"
                                text={event.time}
                                shimmer="foil-body"
                                immediate
                                active={isEventOpen}
                                delay={0.34}
                                stagger={0.032}
                                className="tabular-nums font-semibold"
                              />
                            </div>
                            {event.mapsUrl ? (
                              <a
                                href={event.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/loc -mx-2 flex items-start gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-[#A97A22]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A97A22]"
                              >
                                <MapPin
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#5A3B0A] transition-transform duration-200 group-hover/loc:scale-110"
                                  aria-hidden="true"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="inline-flex items-center gap-1.5 font-bold underline decoration-[#A97A22]/70 underline-offset-4 transition-colors group-hover/loc:decoration-[#4D3106]">
                                    <AnimatedWords
                                      as="span"
                                      text={event.venue}
                                      shimmer="foil-body"
                                      immediate
                                      active={isEventOpen}
                                      delay={0.38}
                                      stagger={0.034}
                                    />
                                    <ExternalLink
                                      className="h-3.5 w-3.5 shrink-0 text-[#7C5512]"
                                      aria-hidden="true"
                                    />
                                  </p>
                                  <AnimatedWords
                                    as="p"
                                    text={event.address}
                                    shimmer="foil-body"
                                    immediate
                                    active={isEventOpen}
                                    delay={0.42}
                                    stagger={0.034}
                                    className="mt-0.5 text-xs font-medium sm:text-sm"
                                  />
                                  <span className="gold-foil-3d-body mt-1 inline-block text-[11px] font-bold sm:text-xs">
                                    Google Maps પર લોકેશન જુઓ
                                  </span>
                                </div>
                              </a>
                            ) : (
                              <div className="flex items-start gap-2.5">
                                <MapPin
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6214]"
                                  aria-hidden="true"
                                />
                                <div>
                                  <AnimatedWords
                                    as="p"
                                    text={event.venue}
                                    shimmer="foil-body"
                                    immediate
                                    active={isEventOpen}
                                    delay={0.38}
                                    stagger={0.034}
                                    className="font-bold"
                                  />
                                  <AnimatedWords
                                    as="p"
                                    text={event.address}
                                    shimmer="foil-body"
                                    immediate
                                    active={isEventOpen}
                                    delay={0.42}
                                    stagger={0.034}
                                    className="text-xs font-medium sm:text-sm"
                                  />
                                </div>
                              </div>
                            )}
                          </motion.div>

                          <motion.div
                            initial={false}
                            animate={isEventOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                            transition={{ duration: 0.5, delay: isEventOpen ? 0.38 : 0, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-5 flex items-center justify-end border-t border-[#C99D44]/45 pt-4"
                          >
                            <button
                              type="button"
                              onClick={() => onSelectEventForCalendar(event)}
                              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#ACB4BF]/90 bg-[#E4E7EC]/86 px-4 py-2 text-xs font-bold transition-colors hover:bg-[#D4D9E0] sm:text-sm"
                            >
                              <CalendarPlus className="h-4 w-4 shrink-0 text-[#6B470B]" aria-hidden="true" />
                              <span className="gold-foil-3d-body whitespace-nowrap">
                                {WEDDING_CONFIG.actions.saveSingleEvent}
                              </span>
                            </button>
                          </motion.div>
                          </div>
                        </div>
                      </EventEnvelopeFold>
                    </div>
                  </motion.article>

                  {/* Opposite date anchor label on large desktop for graceful balance */}
                  <div
                    className={`hidden lg:flex lg:flex-col ${
                      isEven
                        ? 'lg:col-start-2 lg:row-start-1 lg:items-start lg:text-left'
                        : 'lg:col-start-1 lg:row-start-1 lg:items-end lg:text-right'
                    }`}
                    aria-hidden="true"
                  >
                    <AnimatedWords
                      as="p"
                      text={event.day}
                      shimmer="foil-sub"
                      delay={0.14}
                      stagger={0.05}
                      className="font-display text-sm font-bold"
                    />
                    <AnimatedWords
                      as="p"
                      text={event.date}
                      shimmer="foil"
                      delay={0.22}
                      stagger={0.055}
                      className="mt-1 font-display text-2xl font-extrabold tabular-nums"
                    />
                    <AnimatedWords
                      as="p"
                      text={event.time}
                      shimmer="foil-body"
                      delay={0.32}
                      stagger={0.035}
                      className="mt-1 text-sm font-semibold tabular-nums"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

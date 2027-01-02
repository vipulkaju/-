import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { WeddingRingMark } from './WeddingMotifs';

const WAVES = 3.25;

/**
 * Soft vertical sway along the right margin so the floating wedding ring stays clear
 * of centered Gujarati headings, couple names, hands, and event cards.
 */
function sampleRingX(t: number, width: number, isDesktop: boolean): number {
  const clamped = Math.max(0, Math.min(1, t));
  const sway = Math.sin(clamped * Math.PI * 2 * WAVES);
  if (isDesktop) {
    const rightMargin = Math.max(44, Math.min(72, width * 0.048));
    return width - rightMargin + sway * 10;
  }
  return width - 26 + sway * 4;
}

export function ScrollRibbonAndRing() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.0005,
  });

  const [dims, setDims] = useState({
    width: 390,
    height: 844,
    docHeight: 4200,
  });

  useEffect(() => {
    const update = () => {
      setDims({
        width: window.innerWidth,
        height: window.innerHeight,
        docHeight: Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight,
          window.innerHeight * 2
        ),
      });
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('resize', update, { passive: true });
    const timer = window.setTimeout(update, 600);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      window.clearTimeout(timer);
    };
  }, []);

  const isDesktop = dims.width >= 1024;

  // Ultra-slim top scroll hairline progress
  const topBarScale = useTransform(smoothProgress, [0, 1], [0, 1]);

  // Normalized scroll progress for the floating ring trajectory
  const ringT = useTransform(smoothProgress, (p) => {
    const { height, docHeight } = dims;
    const maxScroll = Math.max(1, docHeight - height);
    const scrollTop = p * maxScroll;
    const viewportY = height * (0.24 + p * 0.48);
    const docY = scrollTop + viewportY;
    return Math.max(0.02, Math.min(0.96, docY / docHeight));
  });

  const ringViewportX = useTransform(ringT, (t) => {
    return sampleRingX(t, dims.width, isDesktop);
  });

  const ringViewportY = useTransform(smoothProgress, (p) => {
    return dims.height * (0.24 + p * 0.48);
  });

  // Gentle jewel rotation, scale, and soft fade near the footer
  const ringRotate = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [-12, 16, -8, 12, 0]);
  const ringScale = useTransform(
    smoothProgress,
    [0, 0.08, 0.45, 0.82, 0.94],
    [0.92, 1.04, 1.0, 1.04, 0.85]
  );
  const ringOpacity = useTransform(smoothProgress, [0, 0.02, 0.78, 0.9], [0.92, 1, 1, 0]);

  return (
    <>
      {/* Ultra-slim top hairline reading progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-[#E4D7C5]/40"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#B68D40] via-[#6B1D2B] to-[#D5B56E] will-change-transform"
          style={{ scaleX: topBarScale }}
        />
      </div>

      {/* Clean floating wedding ring tucked along the right edge so Gujarati text stays clear */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[25] overflow-hidden"
          style={{ transform: 'translateZ(0)' }}
        >
          <motion.div
            style={{
              x: ringViewportX,
              y: ringViewportY,
              rotate: ringRotate,
              scale: ringScale,
              opacity: ringOpacity,
            }}
            className="absolute top-0 left-0 -mt-5 -ml-5 flex h-10 w-10 items-center justify-center will-change-[transform,opacity] sm:-mt-6 sm:-ml-6 sm:h-12 sm:w-12 lg:-mt-7 lg:-ml-7 lg:h-14 lg:w-14"
          >
            <WeddingRingMark
              customImageUrl={WEDDING_CONFIG.media.customRingPngUrl}
              className="h-full w-full"
            />
          </motion.div>
        </div>
      )}
    </>
  );
}

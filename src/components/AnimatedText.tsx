import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_ROYAL = [0.16, 1, 0.3, 1] as const;

interface AnimatedWordsProps {
  text: string;
  className?: string;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
  id?: string;
  /** Initial delay before the first word starts revealing (seconds) */
  delay?: number;
  /** Delay between consecutive words (seconds) */
  stagger?: number;
  /** Duration of each word fade+slide (seconds) */
  duration?: number;
  /** Vertical slide-up offset (px) */
  yOffset?: number;
  /** Use immediate mount animation instead of whileInView */
  immediate?: boolean;
  /** Gate immediate animation until true (e.g. once opening cover parts) */
  active?: boolean;
  /** Subtle royal golden shimmer applied per word while keeping ligatures intact */
  shimmer?: 'none' | 'gold' | 'deep' | 'foil' | 'foil-sub' | 'foil-body' | 'foil-cover' | 'foil-cover-sub' | 'foil-cover-body';
}

/**
 * Smooth Gujarati-safe word-by-word Framer Motion reveal.
 * Splits strictly on whitespace so conjuncts and vowel signs (matras) remain intact.
 */
export function AnimatedWords({
  text,
  className = '',
  as = 'p',
  id,
  delay = 0,
  stagger = 0.045,
  duration = 0.56,
  yOffset = 12,
  immediate = false,
  active = true,
  shimmer = 'none',
}: AnimatedWordsProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;
  const shimmerClass =
    shimmer === 'gold'
      ? 'gold-shimmer-text'
      : shimmer === 'deep'
        ? 'gold-shimmer-deep'
        : shimmer === 'foil'
          ? 'gold-foil-3d'
          : shimmer === 'foil-sub'
            ? 'gold-foil-3d-sub'
            : shimmer === 'foil-body'
              ? 'gold-foil-3d-body'
              : shimmer === 'foil-cover'
                ? 'gold-foil-3d-cover'
                : shimmer === 'foil-cover-sub'
                  ? 'gold-foil-3d-cover-sub'
                  : shimmer === 'foil-cover-body'
                    ? 'gold-foil-3d-cover-body'
                    : '';

  if (prefersReducedMotion) {
    return (
      <Tag id={id} className={`${className} ${shimmerClass}`.trim()}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={className}>
      {words.map((word, index) => {
        const isLast = index === words.length - 1;
        const motionProps = immediate
          ? {
              initial: { opacity: 0, y: yOffset },
              animate: active ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset },
            }
          : {
              initial: { opacity: 0, y: yOffset },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, amount: 'some' as const },
            };

        return (
          <motion.span
            key={`${word}-${index}`}
            {...motionProps}
            transition={{
              duration,
              delay: delay + index * stagger,
              ease: EASE_ROYAL,
            }}
            className={`inline-block will-change-transform ${shimmerClass}`.trim()}
          >
            {word}
            {!isLast ? '\u00A0' : ''}
          </motion.span>
        );
      })}
    </Tag>
  );
}

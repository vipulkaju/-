import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface ChamundaMaaEmblemProps {
  /** Visual size preset matching cover centerpiece, hero crest, or footer medallion */
  size?: 'cover' | 'hero' | 'footer';
  className?: string;
}

const SIZE_CLASSES: Record<
  NonNullable<ChamundaMaaEmblemProps['size']>,
  { wrapper: string; image: string; glow: string }
> = {
  cover: {
    wrapper: 'h-[224px] w-[224px] sm:h-[260px] sm:w-[260px]',
    image: 'h-[192px] w-[192px] sm:h-[224px] sm:w-[224px]',
    glow: 'inset-1',
  },
  hero: {
    wrapper: 'h-[192px] w-[192px] sm:h-[236px] sm:w-[236px] lg:h-[256px] lg:w-[256px]',
    image: 'h-[164px] w-[164px] sm:h-[204px] sm:w-[204px] lg:h-[222px] lg:w-[222px]',
    glow: 'inset-0',
  },
  footer: {
    wrapper: 'h-24 w-24 sm:h-28 sm:w-28',
    image: 'h-20 w-20 sm:h-24 sm:w-24',
    glow: 'inset-0',
  },
};

/**
 * Seamless 3D royal Shree Chamunda Maa artwork with continuous floating motion,
 * soft golden divine glow/pulse, and slowly rotating delicate gold mandala filigree halo.
 */
export function ChamundaMaaEmblem({ size = 'hero', className = '' }: ChamundaMaaEmblemProps) {
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const preset = SIZE_CLASSES[size];

  return (
    <div
      className={`relative mx-auto flex items-center justify-center ${preset.wrapper} ${className}`}
    >
      {/* Soft breathing golden divine glow/pulse */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [0.92, 1.1, 0.92],
                opacity: [0.38, 0.72, 0.38],
              }
        }
        transition={{
          duration: 4.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`pointer-events-none absolute ${preset.glow} rounded-full bg-[radial-gradient(circle,rgba(220,178,94,0.44)_0%,rgba(196,136,88,0.18)_46%,transparent_72%)]`}
      />

      {/* Slowly rotating delicate gold mandala/aura filigree halo */}
      <motion.svg
        viewBox="0 0 260 260"
        fill="none"
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      >
        <circle
          cx="130"
          cy="130"
          r="124"
          stroke="#C89B49"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx="130"
          cy="130"
          r="116"
          stroke="#D4AF6A"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
        <circle
          cx="130"
          cy="130"
          r="102"
          stroke="#C89B49"
          strokeWidth="0.6"
          strokeOpacity="0.35"
          strokeDasharray="2 6"
        />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          return (
            <g key={i} transform={`rotate(${angle} 130 130)`}>
              <path
                d="M130 3 C134 9, 134 14, 130 17 C126 14, 126 9, 130 3 Z"
                fill="#D4AF6A"
                fillOpacity="0.58"
              />
              <circle cx="130" cy="24" r="1.4" fill="#B68D40" fillOpacity="0.5" />
            </g>
          );
        })}
      </motion.svg>

      {/* Transparent 3D Chamunda Maa artwork gently floating */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className={`relative z-10 flex items-center justify-center ${preset.image}`}
      >
        {!failed && WEDDING_CONFIG.media.chamundaMaaImageUrl ? (
          <img
            src={WEDDING_CONFIG.media.chamundaMaaImageUrl}
            alt={WEDDING_CONFIG.media.chamundaMaaImageAlt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full select-none object-contain"
          />
        ) : (
          <span className="font-display text-lg font-bold text-[#6B1D2B]">
            જય શ્રી ચામુંડા માં
          </span>
        )}
      </motion.div>
    </div>
  );
}

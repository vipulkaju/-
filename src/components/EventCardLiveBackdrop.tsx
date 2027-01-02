import React from 'react';
import { type WeddingEvent } from '../config/weddingConfig';

interface EventCardLiveBackdropProps {
  accentStyle: WeddingEvent['accentStyle'];
}

const SANGEET_LIGHTS = [
  { left: '10%', top: '12%', size: 6, delay: '0s', dur: '2.5s' },
  { left: '28%', top: '7%', size: 5, delay: '0.5s', dur: '2.9s' },
  { left: '52%', top: '10%', size: 6, delay: '1.0s', dur: '2.4s' },
  { left: '76%', top: '9%', size: 5, delay: '0.3s', dur: '3.1s' },
  { left: '90%', top: '26%', size: 6, delay: '1.2s', dur: '2.7s' },
  { left: '78%', top: '74%', size: 5, delay: '0.8s', dur: '2.8s' },
  { left: '14%', top: '70%', size: 5, delay: '1.5s', dur: '2.6s' },
  { left: '42%', top: '86%', size: 4, delay: '0.7s', dur: '3.0s' },
] as const;

const BHOJAN_AROMA = [
  { left: '18%', size: 26, drift: '14px', delay: '0s', dur: '5.8s' },
  { left: '38%', size: 30, drift: '-16px', delay: '1.5s', dur: '6.4s' },
  { left: '62%', size: 24, drift: '12px', delay: '0.8s', dur: '5.4s' },
  { left: '82%', size: 28, drift: '-12px', delay: '2.6s', dur: '6.2s' },
  { left: '28%', size: 11, drift: '10px', delay: '3.2s', dur: '5.0s' },
  { left: '52%', size: 13, drift: '-10px', delay: '1.9s', dur: '5.3s' },
  { left: '72%', size: 10, drift: '8px', delay: '2.4s', dur: '4.9s' },
] as const;

const JAAN_PETALS = [
  { left: '14%', size: 10, drift: '24px', delay: '0s', dur: '8.4s', color: '#B8143A' },
  { left: '34%', size: 9, drift: '-20px', delay: '1.8s', dur: '9.2s', color: '#D92E55' },
  { left: '58%', size: 11, drift: '22px', delay: '3.6s', dur: '8.1s', color: '#9E0B2E' },
  { left: '78%', size: 9, drift: '-24px', delay: '1.1s', dur: '8.8s', color: '#E04B6B' },
  { left: '90%', size: 10, drift: '-20px', delay: '4.8s', dur: '8.6s', color: '#C81E45' },
] as const;

const VIVAH_PETALS = [
  { left: '12%', size: 10, drift: '24px', delay: '0.2s', dur: '9.2s', color: '#B8143A' },
  { left: '30%', size: 9, drift: '-20px', delay: '2.4s', dur: '9.8s', color: '#D93B62' },
  { left: '52%', size: 10, drift: '18px', delay: '4.2s', dur: '8.9s', color: '#9E0B2E' },
  { left: '72%', size: 9, drift: '-22px', delay: '1.4s', dur: '9.5s', color: '#E55A7D' },
  { left: '88%', size: 11, drift: '-16px', delay: '3.4s', dur: '8.6s', color: '#C81E45' },
] as const;

const VIVAH_SPARKLES = [
  { left: '16%', top: '22%', size: 6, delay: '0.2s', dur: '3.0s' },
  { left: '46%', top: '14%', size: 5, delay: '0.8s', dur: '2.8s' },
  { left: '74%', top: '24%', size: 6, delay: '0.5s', dur: '3.2s' },
  { left: '86%', top: '60%', size: 5, delay: '1.2s', dur: '2.9s' },
  { left: '24%', top: '76%', size: 5, delay: '1.7s', dur: '3.1s' },
  { left: '60%', top: '82%', size: 4, delay: '1.0s', dur: '2.7s' },
] as const;

/**
 * Tailored, crisp, lightweight (pure GPU transform + opacity, pointer-events: none)
 * live ambient backdrop for each of the 5 wedding event cards — tuned for strong contrast
 * against the light metallic silver card background while keeping text 100% readable.
 */
export function EventCardLiveBackdrop({ accentStyle }: EventCardLiveBackdropProps) {
  if (accentStyle === 'sangeet') {
    return (
      <div aria-hidden="true" style={{ transform: 'translateZ(0)' }} className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-2xl [contain:layout_style_paint]">
        {/* Visible expanding musical rhythm wave rings */}
        <span className="ev-rhythm-wave absolute right-6 bottom-5 h-28 w-28 rounded-full border-2 border-[#C87D10]/55" />
        <span
          className="ev-rhythm-wave absolute right-6 bottom-5 h-28 w-28 rounded-full border-2 border-[#A81234]/40"
          style={{ animationDelay: '1.9s' }}
        />

        {/* Crisp swaying golden-crimson dandiya sticks in lower right */}
        <svg
          viewBox="0 0 80 80"
          fill="none"
          className="absolute right-3 bottom-2 h-24 w-24 opacity-46"
        >
          <g className="ev-dandiya-left">
            <rect x="25" y="10" width="7" height="58" rx="3.5" fill="#B56E0C" />
            <rect x="25" y="21" width="7" height="5" fill="#FFE07D" />
            <rect x="25" y="36" width="7" height="5" fill="#A81234" />
            <rect x="25" y="51" width="7" height="4" fill="#FFE07D" />
          </g>
          <g className="ev-dandiya-right">
            <rect x="48" y="10" width="7" height="58" rx="3.5" fill="#8E4E08" />
            <rect x="48" y="21" width="7" height="5" fill="#FFE07D" />
            <rect x="48" y="36" width="7" height="5" fill="#A81234" />
            <rect x="48" y="51" width="7" height="4" fill="#FFE07D" />
          </g>
        </svg>

        {/* Warm high-contrast twinkling fairy lights */}
        {SANGEET_LIGHTS.map((dot, idx) => (
          <span
            key={idx}
            className="royal-fairy-twinkle absolute rounded-full bg-[#F59E0B] shadow-[0_0_10px_2px_rgba(217,119,6,0.72)]"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              animationDelay: dot.delay,
              animationDuration: dot.dur,
            }}
          />
        ))}
      </div>
    );
  }

  if (accentStyle === 'mandap') {
    return (
      <div aria-hidden="true" style={{ transform: 'translateZ(0)' }} className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-2xl [contain:layout_style_paint]">
        {/* Visible rotating morning sun rays aura */}
        <div
          className="ev-sunrays-spin absolute -top-20 -right-20 h-56 w-56 opacity-40"
          style={{
            background:
              'repeating-conic-gradient(from 0deg, rgba(217,119,6,0.48) 0deg 11deg, transparent 11deg 28deg)',
            borderRadius: '9999px',
          }}
        />
        {/* Warm glowing flickering diya aura */}
        <span className="ev-diya-flicker absolute right-3 bottom-3 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.52)_0%,rgba(217,119,6,0.24)_46%,transparent_72%)]" />
        {/* Crisp sacred diya & kalash flame silhouette */}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="absolute right-4 bottom-3 h-20 w-20 opacity-44"
        >
          <path d="M16 45 Q32 56 48 45 Q46 38 32 38 Q18 38 16 45 Z" fill="#9A530B" />
          <ellipse cx="32" cy="41.5" rx="12.5" ry="2.6" fill="#F59E0B" />
          <path d="M32 14 C37.5 23, 38.5 30, 32 35 C25.5 30, 26.5 23, 32 14 Z" fill="#EA580C" />
          <path d="M32 20 C34.8 25, 35.2 29, 32 32.5 C28.8 29, 29.2 25, 32 20 Z" fill="#FDE047" />
        </svg>
      </div>
    );
  }

  if (accentStyle === 'bhojan') {
    return (
      <div aria-hidden="true" style={{ transform: 'translateZ(0)' }} className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-2xl [contain:layout_style_paint]">
        {/* Warm inviting golden dining sheen along bottom */}
        <span className="ev-diya-flicker absolute inset-x-0 bottom-0 h-32 bg-[radial-gradient(ellipse_at_50%_100%,rgba(217,119,6,0.34)_0%,rgba(245,158,11,0.12)_52%,transparent_78%)]" />
        {/* Crisp upward-floating aroma wisps & sparkling golden particles */}
        {BHOJAN_AROMA.map((p, idx) => (
          <span
            key={idx}
            className="ev-aroma-rise absolute bottom-3 rounded-full"
            style={
              {
                left: p.left,
                width: p.size,
                height: p.size,
                background:
                  idx < 4
                    ? 'radial-gradient(circle, rgba(217,119,6,0.36) 0%, rgba(245,158,11,0.16) 52%, transparent 78%)'
                    : 'radial-gradient(circle, #F59E0B 0%, #B45309 68%, transparent 100%)',
                boxShadow: idx >= 4 ? '0 0 8px rgba(217,119,6,0.55)' : undefined,
                '--ev-drift': p.drift,
                animationDelay: p.delay,
                animationDuration: p.dur,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  if (accentStyle === 'jaan') {
    return (
      <div aria-hidden="true" style={{ transform: 'translateZ(0)' }} className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-2xl [contain:layout_style_paint]">
        {/* Rhythmic dhol-nagara golden & crimson pulse rings */}
        <span className="ev-dhol-pulse absolute right-6 bottom-6 h-28 w-28 rounded-full border-2 border-[#C87D10]/65" />
        <span
          className="ev-dhol-pulse absolute right-4 bottom-4 h-36 w-36 rounded-full border-2 border-[#A81234]/45"
          style={{ animationDelay: '0.45s' }}
        />
        {/* Crisp drifting crimson rose petals */}
        {JAAN_PETALS.map((petal, idx) => (
          <span
            key={idx}
            className="ev-card-petal absolute -top-4 rounded-[60%_40%_65%_35%/45%_60%_40%_55%] shadow-[0_2px_4px_rgba(98,8,28,0.22)]"
            style={
              {
                left: petal.left,
                width: petal.size,
                height: petal.size * 1.28,
                backgroundColor: petal.color,
                '--ev-drift': petal.drift,
                animationDelay: petal.delay,
                animationDuration: petal.dur,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  // Default / 'vivah': warm romantic golden radiance, falling crimson-pink petals & twinkling stardust
  return (
    <div aria-hidden="true" style={{ transform: 'translateZ(0)' }} className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-2xl [contain:layout_style_paint]">
      {/* Warm romantic golden center aura */}
      <span className="ev-diya-flicker absolute top-1/2 left-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.34)_0%,rgba(217,119,6,0.14)_52%,transparent_76%)]" />
      {/* Drifting crimson-rose petals */}
      {VIVAH_PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="ev-card-petal absolute -top-4 rounded-[60%_40%_65%_35%/45%_60%_40%_55%] shadow-[0_2px_4px_rgba(98,8,28,0.22)]"
          style={
            {
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.28,
              backgroundColor: petal.color,
              '--ev-drift': petal.drift,
              animationDelay: petal.delay,
              animationDuration: petal.dur,
            } as React.CSSProperties
          }
        />
      ))}
      {/* Twinkling high-contrast golden stardust motes */}
      {VIVAH_SPARKLES.map((dot, idx) => (
        <span
          key={idx}
          className="royal-fairy-twinkle absolute rounded-full bg-[#F59E0B] shadow-[0_0_9px_2px_rgba(217,119,6,0.72)]"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            animationDelay: dot.delay,
            animationDuration: dot.dur,
          }}
        />
      ))}
    </div>
  );
}

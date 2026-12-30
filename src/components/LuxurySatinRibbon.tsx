import React, { useRef } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface LuxurySatinRibbonProps {
  isOpening: boolean;
  onTriggerOpen: () => void;
}

const EASE_ROYAL = [0.22, 1, 0.36, 1] as const;
const PULL_THRESHOLD = 72;

export function LuxurySatinRibbon({ isOpening, onTriggerOpen }: LuxurySatinRibbonProps) {
  const prefersReducedMotion = useReducedMotion();
  const dragX = useMotionValue(0);
  const wasDraggedRef = useRef(false);

  // Normalized pull progress (0 -> 1) driven directly by user dragging the ribbon rightwards
  const pull = useTransform(dragX, [0, 125], [0, 1], { clamp: true });

  // Live physics response as the user pulls the silk ribbon
  const leftLoopX = useTransform(pull, [0, 1], [0, -22]);
  const leftLoopScaleX = useTransform(pull, [0, 1], [1, 0.86]);
  const leftLoopRotate = useTransform(pull, [0, 1], [0, -14]);

  const rightLoopX = useTransform(pull, [0, 1], [0, 26]);
  const rightLoopScaleX = useTransform(pull, [0, 1], [1, 0.72]);
  const rightLoopRotate = useTransform(pull, [0, 1], [0, 18]);

  const knotScaleX = useTransform(pull, [0, 1], [1, 0.88]);
  const knotRotate = useTransform(pull, [0, 1], [0, 9]);
  const knotX = useTransform(pull, [0, 1], [0, 6]);

  const leftTailX = useTransform(pull, [0, 1], [0, -14]);
  const leftTailRotate = useTransform(pull, [0, 1], [0, 8]);

  const rightTailX = useTransform(pull, [0, 1], [0, 56]);
  const rightTailY = useTransform(pull, [0, 1], [0, -4]);
  const rightTailRotate = useTransform(pull, [0, 1], [0, -18]);

  const hintOpacity = useTransform(pull, [0, 0.55], [1, 0.15]);
  const strapLeftPull = useTransform(pull, [0, 1], [0, -18]);
  const strapRightPull = useTransform(pull, [0, 1], [0, 18]);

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
    <div className="relative z-20 -mt-3 flex w-full flex-col items-center justify-center sm:-mt-2">
      {/* Full-width realistic woven rose-gold & champagne satin ribbon straps */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[44%] right-0 left-0 h-9 -translate-y-1/2 sm:h-11"
      >
        {/* Soft cast contact shadow resting on the cream card & brocade below */}
        <motion.div
          animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-x-0 top-[72%] h-5 bg-gradient-to-b from-[#6B4036]/24 via-[#6B4036]/10 to-transparent blur-[4px]"
        />

        {/* Left rose-gold / champagne silk strap */}
        <motion.div
          style={isOpening ? undefined : { x: strapLeftPull }}
          initial={{ x: '0%', opacity: 1 }}
          animate={
            isOpening && !prefersReducedMotion
              ? { x: '-106%', opacity: 0 }
              : isOpening
                ? { opacity: 0 }
                : undefined
          }
          transition={{ duration: 0.82, delay: 0.16, ease: EASE_ROYAL }}
          className="absolute inset-y-0 left-0 w-[50.6%] overflow-hidden border-y border-[#E9CF8E] bg-[#C08976] shadow-[0_6px_14px_rgba(92,50,40,0.2)]"
        >
          {/* Rich satin directional sheen */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#DFB6A5] via-[#B87B69] to-[#8B5346]" />
          {/* Woven twill silk micro-texture */}
          <div
            className="absolute inset-0 opacity-22"
            style={{
              backgroundImage:
                'repeating-linear-gradient(128deg, rgba(255,244,220,0.45) 0px, rgba(255,244,220,0.45) 1px, transparent 1px, transparent 4px)',
            }}
          />
          {/* Specular satin ribbon crest highlight */}
          <div className="absolute inset-x-0 top-[18%] h-[28%] bg-gradient-to-b from-[#FFF3D8]/58 via-[#FFF3D8]/22 to-transparent" />
          {/* Champagne metallic stitched selvedge edges */}
          <div className="absolute inset-x-0 top-[3.5px] border-t border-dashed border-[#F7E3B1]/70" />
          <div className="absolute inset-x-0 bottom-[3.5px] border-b border-dashed border-[#F7E3B1]/70" />
          {/* Gentle fold shading approaching the center knot */}
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#6B3B31]/42 to-transparent" />
        </motion.div>

        {/* Right rose-gold / champagne silk strap */}
        <motion.div
          style={isOpening ? undefined : { x: strapRightPull }}
          initial={{ x: '0%', opacity: 1 }}
          animate={
            isOpening && !prefersReducedMotion
              ? { x: '106%', opacity: 0 }
              : isOpening
                ? { opacity: 0 }
                : undefined
          }
          transition={{ duration: 0.82, delay: 0.16, ease: EASE_ROYAL }}
          className="absolute inset-y-0 right-0 w-[50.6%] overflow-hidden border-y border-[#E9CF8E] bg-[#C08976] shadow-[0_6px_14px_rgba(92,50,40,0.2)]"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#DFB6A5] via-[#B87B69] to-[#8B5346]" />
          <div
            className="absolute inset-0 opacity-22"
            style={{
              backgroundImage:
                'repeating-linear-gradient(52deg, rgba(255,244,220,0.45) 0px, rgba(255,244,220,0.45) 1px, transparent 1px, transparent 4px)',
            }}
          />
          <div className="absolute inset-x-0 top-[18%] h-[28%] bg-gradient-to-b from-[#FFF3D8]/58 via-[#FFF3D8]/22 to-transparent" />
          <div className="absolute inset-x-0 top-[3.5px] border-t border-dashed border-[#F7E3B1]/70" />
          <div className="absolute inset-x-0 bottom-[3.5px] border-b border-dashed border-[#F7E3B1]/70" />
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#6B3B31]/42 to-transparent" />
        </motion.div>
      </div>

      {/* Draggable / Tappable Realistic Luxury Bow & Curled Tails */}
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
        className="group relative z-20 flex cursor-grab touch-pan-y flex-col items-center active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
      >
        <motion.svg
          viewBox="0 0 380 186"
          fill="none"
          className="h-[118px] w-[240px] overflow-visible sm:h-[136px] sm:w-[278px]"
        >
          <defs>
            {/* Subtle woven satin twill pattern */}
            <pattern
              id="silkWeavePattern"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(32)"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="#FFF4DC" strokeWidth="1" strokeOpacity="0.16" />
              <line x1="3" y1="0" x2="3" y2="6" stroke="#6E3D33" strokeWidth="0.6" strokeOpacity="0.08" />
            </pattern>

            {/* Soft realistic contact shadow filter */}
            <filter id="ribbonSoftShadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#5C3228" floodOpacity="0.26" />
            </filter>

            {/* Rose-gold & champagne silk gradients */}
            <linearGradient id="silkLoopLeft" x1="34" y1="22" x2="180" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2D7C4" />
              <stop offset="22%" stopColor="#D7A492" />
              <stop offset="52%" stopColor="#B87A68" />
              <stop offset="82%" stopColor="#8F5548" />
              <stop offset="100%" stopColor="#6E3C32" />
            </linearGradient>

            <linearGradient id="silkLoopRight" x1="346" y1="22" x2="200" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F2D7C4" />
              <stop offset="22%" stopColor="#D7A492" />
              <stop offset="52%" stopColor="#B87A68" />
              <stop offset="82%" stopColor="#8F5548" />
              <stop offset="100%" stopColor="#6E3C32" />
            </linearGradient>

            <linearGradient id="silkRecessedFold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64362D" />
              <stop offset="55%" stopColor="#4A241D" />
              <stop offset="100%" stopColor="#7C473B" />
            </linearGradient>

            <linearGradient id="silkTailFrontL" x1="176" y1="90" x2="88" y2="174" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7D483C" />
              <stop offset="30%" stopColor="#C48977" />
              <stop offset="58%" stopColor="#E6C2AF" />
              <stop offset="85%" stopColor="#B27463" />
              <stop offset="100%" stopColor="#7E483C" />
            </linearGradient>

            <linearGradient id="silkTailFrontR" x1="204" y1="90" x2="294" y2="174" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7D483C" />
              <stop offset="30%" stopColor="#C48977" />
              <stop offset="58%" stopColor="#E6C2AF" />
              <stop offset="85%" stopColor="#B27463" />
              <stop offset="100%" stopColor="#7E483C" />
            </linearGradient>

            <linearGradient id="champagneEdge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF5D9" />
              <stop offset="34%" stopColor="#DFBC70" />
              <stop offset="68%" stopColor="#B68736" />
              <stop offset="100%" stopColor="#F5E2B3" />
            </linearGradient>

            <linearGradient id="pleatedKnotGrad" x1="162" y1="54" x2="218" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3D8C5" />
              <stop offset="28%" stopColor="#CE9683" />
              <stop offset="62%" stopColor="#A66959" />
              <stop offset="100%" stopColor="#6D3B31" />
            </linearGradient>

            <radialGradient id="knotContactShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#5C3128" stopOpacity="0.34" />
              <stop offset="65%" stopColor="#5C3128" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#5C3128" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft diffused contact shadows resting on the cream card below */}
          <motion.g
            animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.35 }}
            aria-hidden="true"
          >
            <ellipse cx="112" cy="108" rx="68" ry="13" fill="url(#knotContactShadow)" />
            <ellipse cx="268" cy="108" rx="68" ry="13" fill="url(#knotContactShadow)" />
            <ellipse cx="190" cy="112" rx="34" ry="11" fill="url(#knotContactShadow)" />
          </motion.g>

          <g filter="url(#ribbonSoftShadow)">
            {/* Left curled swallow-tail ribbon end */}
            <motion.g
              style={isOpening ? { transformOrigin: '182px 86px' } : { x: leftTailX, rotate: leftTailRotate, transformOrigin: '182px 86px' }}
              animate={
                isOpening && !prefersReducedMotion
                  ? { x: -72, y: 34, rotate: 20, opacity: 0 }
                  : isOpening
                    ? { opacity: 0 }
                    : undefined
              }
              transition={{ duration: 0.72, ease: EASE_ROYAL }}
            >
              {/* Subtle underside curl shadow */}
              <path
                d="M178 90 C150 118, 122 140, 88 156 L108 166 C132 148, 160 124, 186 96 Z"
                fill="#5E332B"
                opacity="0.65"
              />
              {/* Main flowing curled tail */}
              <path
                d="M178 86 C158 112, 132 132, 96 146 L112 152 L106 172 C142 152, 168 128, 188 94 Z"
                fill="url(#silkTailFrontL)"
                stroke="url(#champagneEdge)"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path
                d="M178 86 C158 112, 132 132, 96 146 L112 152 L106 172 C142 152, 168 128, 188 94 Z"
                fill="url(#silkWeavePattern)"
              />
              {/* Silk highlight crease along curl */}
              <path
                d="M176 94 C156 118, 136 134, 112 148"
                stroke="#FFF3DE"
                strokeOpacity="0.52"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Right curled swallow-tail ribbon end (acts as the tactile pull tab!) */}
            <motion.g
              style={isOpening ? { transformOrigin: '198px 86px' } : { x: rightTailX, y: rightTailY, rotate: rightTailRotate, transformOrigin: '198px 86px' }}
              animate={
                isOpening && !prefersReducedMotion
                  ? { x: 112, y: 20, rotate: -22, opacity: 0 }
                  : isOpening
                    ? { opacity: 0 }
                    : undefined
              }
              transition={{ duration: 0.7, ease: EASE_ROYAL }}
            >
              <path
                d="M202 90 C230 118, 258 140, 292 156 L272 166 C248 148, 220 124, 194 96 Z"
                fill="#5E332B"
                opacity="0.65"
              />
              <path
                d="M202 86 C222 112, 248 132, 286 146 L270 152 L276 172 C240 152, 212 128, 192 94 Z"
                fill="url(#silkTailFrontR)"
                stroke="url(#champagneEdge)"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path
                d="M202 86 C222 112, 248 132, 286 146 L270 152 L276 172 C240 152, 212 128, 192 94 Z"
                fill="url(#silkWeavePattern)"
              />
              <path
                d="M204 94 C224 118, 244 134, 268 148"
                stroke="#FFF3DE"
                strokeOpacity="0.52"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Subtle brass tassel charm bead near the pull edge */}
              <circle
                cx="280"
                cy="148"
                r="4"
                fill="url(#champagneEdge)"
                stroke="#8A5E26"
                strokeWidth="0.9"
              />
            </motion.g>

            {/* Left layered 3D satin bow loop */}
            <motion.g
              style={isOpening ? { transformOrigin: '176px 80px' } : { x: leftLoopX, scaleX: leftLoopScaleX, rotate: leftLoopRotate, transformOrigin: '176px 80px' }}
              animate={
                isOpening && !prefersReducedMotion
                  ? { x: -92, rotate: -18, scaleX: 1.12, opacity: 0 }
                  : isOpening
                    ? { opacity: 0 }
                    : undefined
              }
              transition={{ duration: 0.68, ease: EASE_ROYAL }}
            >
              {/* Back inner layered loop */}
              <path
                d="M174 74 C128 16, 48 18, 42 56 C46 84, 118 86, 174 82 Z"
                fill="#8E5447"
                stroke="url(#champagneEdge)"
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />
              {/* Recessed interior hollow shadow */}
              <path
                d="M174 76 C122 44, 52 50, 44 82 C60 110, 128 106, 176 86 Z"
                fill="url(#silkRecessedFold)"
              />
              {/* Outer plump curved front satin loop */}
              <path
                d="M178 72 C126 12, 32 22, 30 70 C28 112, 116 112, 178 86 Z"
                fill="url(#silkLoopLeft)"
                stroke="url(#champagneEdge)"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M178 72 C126 12, 32 22, 30 70 C28 112, 116 112, 178 86 Z"
                fill="url(#silkWeavePattern)"
              />
              {/* Specular curved silk sheen highlight */}
              <path
                d="M164 62 C122 26, 60 30, 48 58"
                stroke="#FFF7E5"
                strokeOpacity="0.62"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              {/* Secondary soft sheen */}
              <path
                d="M160 88 C122 100, 74 98, 52 84"
                stroke="#FFEAD1"
                strokeOpacity="0.28"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Tension pinch creases radiating from knot */}
              <path
                d="M172 75 C144 65, 114 66, 86 76"
                stroke="#582D25"
                strokeOpacity="0.38"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M172 80 C142 78, 116 82, 94 92"
                stroke="#582D25"
                strokeOpacity="0.28"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Right layered 3D satin bow loop */}
            <motion.g
              style={isOpening ? { transformOrigin: '204px 80px' } : { x: rightLoopX, scaleX: rightLoopScaleX, rotate: rightLoopRotate, transformOrigin: '204px 80px' }}
              animate={
                isOpening && !prefersReducedMotion
                  ? { x: 96, rotate: 18, scaleX: 1.05, opacity: 0 }
                  : isOpening
                    ? { opacity: 0 }
                    : undefined
              }
              transition={{ duration: 0.68, ease: EASE_ROYAL }}
            >
              {/* Back inner layered loop */}
              <path
                d="M206 74 C252 16, 332 18, 338 56 C334 84, 262 86, 206 82 Z"
                fill="#8E5447"
                stroke="url(#champagneEdge)"
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />
              {/* Recessed interior hollow shadow */}
              <path
                d="M206 76 C258 44, 328 50, 336 82 C320 110, 252 106, 204 86 Z"
                fill="url(#silkRecessedFold)"
              />
              {/* Outer plump curved front satin loop */}
              <path
                d="M202 72 C254 12, 348 22, 350 70 C352 112, 264 112, 202 86 Z"
                fill="url(#silkLoopRight)"
                stroke="url(#champagneEdge)"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M202 72 C254 12, 348 22, 350 70 C352 112, 264 112, 202 86 Z"
                fill="url(#silkWeavePattern)"
              />
              {/* Specular curved silk sheen highlight */}
              <path
                d="M216 62 C258 26, 320 30, 332 58"
                stroke="#FFF7E5"
                strokeOpacity="0.62"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              <path
                d="M220 88 C258 100, 306 98, 328 84"
                stroke="#FFEAD1"
                strokeOpacity="0.28"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Tension pinch creases */}
              <path
                d="M208 75 C236 65, 266 66, 294 76"
                stroke="#582D25"
                strokeOpacity="0.38"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M208 80 C238 78, 264 82, 286 92"
                stroke="#582D25"
                strokeOpacity="0.28"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Pleated physical satin center knot */}
            <motion.g
              style={isOpening ? { transformOrigin: '190px 80px' } : { x: knotX, scaleX: knotScaleX, rotate: knotRotate, transformOrigin: '190px 80px' }}
              animate={
                isOpening && !prefersReducedMotion
                  ? { scale: 0.45, opacity: 0 }
                  : isOpening
                    ? { opacity: 0 }
                    : undefined
              }
              transition={{ duration: 0.38, ease: EASE_ROYAL }}
            >
              {/* Soft wrap base */}
              <path
                d="M171 58 C179 52, 201 52, 209 58 C215 70, 215 92, 209 102 C201 107, 179 107, 171 102 C165 92, 165 70, 171 58 Z"
                fill="url(#pleatedKnotGrad)"
                stroke="url(#champagneEdge)"
                strokeWidth="2"
              />
              <path
                d="M171 58 C179 52, 201 52, 209 58 C215 70, 215 92, 209 102 C201 107, 179 107, 171 102 C165 92, 165 70, 171 58 Z"
                fill="url(#silkWeavePattern)"
              />
              {/* Soft specular top sheen */}
              <ellipse cx="190" cy="64" rx="14" ry="5" fill="#FFF4DE" fillOpacity="0.46" />
              {/* Three authentic silk tension pleats */}
              <path d="M180 57 C182 74, 182 88, 179 103" stroke="#5A2D25" strokeOpacity="0.32" strokeWidth="1.4" />
              <path d="M190 55 C191 74, 191 88, 190 105" stroke="#5A2D25" strokeOpacity="0.26" strokeWidth="1.2" />
              <path d="M200 57 C198 74, 198 88, 201 103" stroke="#5A2D25" strokeOpacity="0.32" strokeWidth="1.4" />
              {/* Delicate highlight crests between pleats */}
              <path d="M185 59 C186 73, 186 85, 185 99" stroke="#FFF4DE" strokeOpacity="0.32" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M195 59 C194 73, 194 85, 195 99" stroke="#FFF4DE" strokeOpacity="0.32" strokeWidth="1.5" strokeLinecap="round" />
            </motion.g>
          </g>
        </motion.svg>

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
              ? { duration: 0.2 }
              : { duration: 1.9, repeat: Infinity, ease: 'easeInOut' }
          }
          className="mt-1 flex flex-col items-center text-center"
        >
          <span className="font-display text-sm font-bold tracking-wide text-[#6B1D2B] sm:text-base">
            {WEDDING_CONFIG.openingPullHint}
          </span>
          <span className="text-[11px] font-medium text-[#8C5B4D] sm:text-xs">
            {WEDDING_CONFIG.openingPullSubHint}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

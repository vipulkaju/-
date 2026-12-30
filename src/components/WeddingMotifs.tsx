import React from 'react';

/**
 * Clean minimal gold line-art Ganesha / Mangalik crest
 */
export function GaneshaCrest({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle outer halo arch */}
      <path
        d="M40 8C24 8 12 21 12 37C12 52 24 66 40 72C56 66 68 52 68 37C68 21 56 8 40 8Z"
        stroke="#B68D40"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      {/* Top lotus crown */}
      <path
        d="M40 16C43 21 43 26 40 28C37 26 37 21 40 16Z"
        fill="#6B1D2B"
        fillOpacity="0.88"
      />
      <path
        d="M32 21C35 23 36.5 26 36 28.5C33.5 27.5 31.5 24.5 32 21Z"
        stroke="#B68D40"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 21C45 23 43.5 26 44 28.5C46.5 27.5 48.5 24.5 48 21Z"
        stroke="#B68D40"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Graceful stylized Ganesha forehead & trunk */}
      <path
        d="M28 33C22 33 19 38 21 44C22.5 48 26.5 49 29.5 46"
        stroke="#6B1D2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M52 33C58 33 61 38 59 44C57.5 48 53.5 49 50.5 46"
        stroke="#6B1D2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Curved trunk & head contour */}
      <path
        d="M30 34C32.5 31 36 29.5 40 29.5C44 29.5 47.5 31 50 34C48 39.5 45 43.5 43 49.5C41.5 54 44.5 57.5 48.5 56C51 55 51.5 52.5 50 51"
        stroke="#6B1D2B"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tilak */}
      <path
        d="M40 34V39"
        stroke="#B68D40"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="40" cy="41.2" r="1.4" fill="#6B1D2B" />
      {/* Gentle bottom lotus petals */}
      <path
        d="M28 60C33 64 47 64 52 60"
        stroke="#B68D40"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Symmetrical antique gold hairline divider with lotus diamond center
 */
export function GoldDivider({ className = 'w-48' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B68D40]/60 to-[#B68D40]" />
      <svg viewBox="0 0 24 14" fill="none" className="h-3.5 w-6 shrink-0">
        <path
          d="M12 1L16 7L12 13L8 7L12 1Z"
          fill="#FAF6F0"
          stroke="#B68D40"
          strokeWidth="1.3"
        />
        <circle cx="12" cy="7" r="1.8" fill="#6B1D2B" />
        <path d="M2 7H6M18 7H22" stroke="#B68D40" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B68D40]/60 to-[#B68D40]" />
    </div>
  );
}

/**
 * Clean decorative gold & solitaire diamond wedding ring placeholder.
 * Swap with a custom PNG by setting `WEDDING_CONFIG.media.customRingPngUrl`.
 */
export function WeddingRingMark({
  customImageUrl,
  className = 'w-11 h-11',
}: {
  customImageUrl?: string;
  className?: string;
}) {
  if (customImageUrl) {
    return (
      <img
        src={customImageUrl}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className={`${className} object-contain drop-shadow-[0_6px_12px_rgba(78,18,29,0.22)]`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} drop-shadow-[0_6px_14px_rgba(107,29,43,0.24)]`}
    >
      <defs>
        <linearGradient id="ringGoldBand" x1="12" y1="20" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EBD28F" />
          <stop offset="45%" stopColor="#C19442" />
          <stop offset="80%" stopColor="#9D7228" />
          <stop offset="100%" stopColor="#E0C070" />
        </linearGradient>
        <linearGradient id="diamondFacet" x1="22" y1="8" x2="42" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F4EFE6" />
          <stop offset="100%" stopColor="#D6E2EC" />
        </linearGradient>
      </defs>

      {/* Soft halo glow */}
      <circle cx="32" cy="36" r="24" fill="#FAF6F0" fillOpacity="0.88" />
      <circle cx="32" cy="36" r="24" stroke="#B68D40" strokeOpacity="0.35" strokeWidth="1" />

      {/* Outer gold ring band */}
      <circle
        cx="32"
        cy="39"
        r="14.5"
        stroke="url(#ringGoldBand)"
        strokeWidth="5.2"
      />
      <circle
        cx="32"
        cy="39"
        r="17"
        stroke="#7D581B"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      <circle
        cx="32"
        cy="39"
        r="12"
        stroke="#FFF8E7"
        strokeOpacity="0.7"
        strokeWidth="0.9"
      />

      {/* Crown prongs */}
      <path
        d="M25 22L28 27H36L39 22"
        stroke="#B68D40"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Solitaire diamond */}
      <path
        d="M25.5 14H38.5L42.5 19.5L32 27.5L21.5 19.5L25.5 14Z"
        fill="url(#diamondFacet)"
        stroke="#7A6542"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Internal diamond facets */}
      <path
        d="M21.5 19.5H42.5M28.5 14L26.5 19.5L32 27.5L37.5 19.5L35.5 14"
        stroke="#9DB0BF"
        strokeWidth="0.9"
        strokeOpacity="0.75"
        strokeLinejoin="round"
      />
      {/* Subtle maroon highlight gem reflection */}
      <circle cx="32" cy="18.2" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Fallback stylized SVG hand placeholder (left = groom reaching right, right = bride reaching left)
 * Automatically rendered if an image URL fails to load or is left empty in weddingConfig.ts.
 */
export function FallbackHandSvg({
  side,
  className = 'w-full max-w-[260px] h-auto',
}: {
  side: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
      className={`${className} ${side === 'right' ? 'scale-x-[-1]' : ''}`}
    >
      {/* Sleeve / cuff */}
      <path
        d="M0 32H74C78 32 82 36 82 40V84C82 88 78 92 74 92H0V32Z"
        fill={side === 'left' ? '#EFE6D8' : '#F4E1E4'}
        stroke="#B68D40"
        strokeWidth="1.8"
      />
      <path d="M64 32V92" stroke="#B68D40" strokeWidth="2.5" strokeDasharray="3 3" />
      {/* Wrist & Bangles / Watch */}
      <rect
        x="82"
        y="40"
        width="26"
        height="44"
        rx="4"
        fill="#E9C7B0"
      />
      {side === 'left' ? (
        <rect x="91" y="39" width="10" height="46" rx="2" fill="#B68D40" stroke="#7A5B20" strokeWidth="1" />
      ) : (
        <>
          <line x1="88" y1="40" x2="88" y2="84" stroke="#6B1D2B" strokeWidth="4" />
          <line x1="95" y1="40" x2="95" y2="84" stroke="#B68D40" strokeWidth="2.5" />
          <line x1="101" y1="40" x2="101" y2="84" stroke="#6B1D2B" strokeWidth="4" />
        </>
      )}
      {/* Graceful hand & reaching fingers */}
      <path
        d="M108 42C126 39 148 39 168 41L234 48C243 49 245 58 236 60L188 57L224 68C231 70 229 79 220 77L176 68L202 80C208 83 204 90 196 87L158 76C140 82 122 85 108 84V42Z"
        fill="#E9C7B0"
        stroke="#9A725A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {side === 'right' && (
        <g fill="#6B1D2B" opacity="0.75">
          <circle cx="144" cy="58" r="6" />
          <circle cx="144" cy="58" r="2.5" fill="#E9C7B0" />
          <circle cx="164" cy="55" r="2.4" />
          <circle cx="182" cy="53" r="2" />
          <circle cx="128" cy="61" r="2.2" />
        </g>
      )}
    </svg>
  );
}

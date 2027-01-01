import React, { useId } from 'react';

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  rx: string;
  ry: string;
  rz: string;
  color: string;
  midColor: string;
  highlight: string;
  baseColor: string;
  kind: 'rose' | 'marigold';
  opacity: number;
  blur: string;
  depth: 'far' | 'mid' | 'near';
}

// Balanced, realistic 3D depth-of-field falling petals (pointer-events: none, gentle count for crisp readability)
const FALLING_PETALS: readonly PetalSpec[] = [
  // Far background layer (subtle soft blur, slower drift)
  { id: 1, left: '8%', size: 10, duration: '21s', delay: '-4s', driftX: '18px', rx: '125deg', ry: '95deg', rz: '190deg', color: '#D64566', midColor: '#E57A93', highlight: '#F8C6D2', baseColor: '#8B1D3B', kind: 'rose', opacity: 0.44, blur: 'blur-[1.2px]', depth: 'far' },
  { id: 2, left: '34%', size: 9, duration: '23s', delay: '-14s', driftX: '-16px', rx: '110deg', ry: '120deg', rz: '-175deg', color: '#F59E0B', midColor: '#FBBF24', highlight: '#FEF3C7', baseColor: '#B45309', kind: 'marigold', opacity: 0.46, blur: 'blur-[1.2px]', depth: 'far' },
  { id: 3, left: '66%', size: 10, duration: '22s', delay: '-9s', driftX: '20px', rx: '140deg', ry: '85deg', rz: '210deg', color: '#EA580C', midColor: '#FB923C', highlight: '#FFEDD5', baseColor: '#9A3412', kind: 'marigold', opacity: 0.42, blur: 'blur-[1.3px]', depth: 'far' },
  { id: 4, left: '89%', size: 10, duration: '20.5s', delay: '-17s', driftX: '-18px', rx: '130deg', ry: '115deg', rz: '-205deg', color: '#C82D4F', midColor: '#EC7A95', highlight: '#FCE4EC', baseColor: '#7F1D3A', kind: 'rose', opacity: 0.45, blur: 'blur-[1.1px]', depth: 'far' },

  // Crisp mid-ground layer
  { id: 5, left: '4%', size: 14, duration: '15.5s', delay: '-2s', driftX: '26px', rx: '165deg', ry: '130deg', rz: '240deg', color: '#C22548', midColor: '#E55A7A', highlight: '#FAD1DC', baseColor: '#6D1128', kind: 'rose', opacity: 0.68, blur: '', depth: 'mid' },
  { id: 6, left: '19%', size: 13, duration: '17s', delay: '-8.5s', driftX: '-22px', rx: '145deg', ry: '110deg', rz: '-215deg', color: '#F59E0B', midColor: '#FCD34D', highlight: '#FFFBEB', baseColor: '#A14707', kind: 'marigold', opacity: 0.72, blur: '', depth: 'mid' },
  { id: 7, left: '48%', size: 13, duration: '16.2s', delay: '-12.5s', driftX: '24px', rx: '155deg', ry: '125deg', rz: '220deg', color: '#DE4C70', midColor: '#F39CB2', highlight: '#FFE4EB', baseColor: '#881337', kind: 'rose', opacity: 0.62, blur: '', depth: 'mid' },
  { id: 8, left: '74%', size: 14, duration: '16.8s', delay: '-5.2s', driftX: '-25px', rx: '170deg', ry: '140deg', rz: '-245deg', color: '#EA580C', midColor: '#FDBA74', highlight: '#FFF7ED', baseColor: '#9A3412', kind: 'marigold', opacity: 0.68, blur: '', depth: 'mid' },
  { id: 9, left: '94%', size: 13, duration: '15s', delay: '-11s', driftX: '-20px', rx: '150deg', ry: '118deg', rz: '-225deg', color: '#BE123C', midColor: '#FB7185', highlight: '#FFE4E6', baseColor: '#6F122A', kind: 'rose', opacity: 0.66, blur: '', depth: 'mid' },
  { id: 10, left: '57%', size: 12, duration: '17.8s', delay: '-1.2s', driftX: '-20px', rx: '138deg', ry: '108deg', rz: '200deg', color: '#FBBF24', midColor: '#FDE68A', highlight: '#FFFBEB', baseColor: '#B45309', kind: 'marigold', opacity: 0.64, blur: '', depth: 'mid' },

  // Gentle foreground bokeh layer (only 3 along outer margins so text stays 100% clear)
  { id: 11, left: '12%', size: 17, duration: '13.5s', delay: '-6.4s', driftX: '32px', rx: '180deg', ry: '150deg', rz: '260deg', color: '#B91C47', midColor: '#E86384', highlight: '#FCD5DE', baseColor: '#640E26', kind: 'rose', opacity: 0.56, blur: 'blur-[0.6px]', depth: 'near' },
  { id: 12, left: '84%', size: 18, duration: '14.2s', delay: '-10.2s', driftX: '-30px', rx: '175deg', ry: '135deg', rz: '-255deg', color: '#F59E0B', midColor: '#FBBF24', highlight: '#FEF9C3', baseColor: '#9A3412', kind: 'marigold', opacity: 0.58, blur: 'blur-[0.6px]', depth: 'near' },
  { id: 13, left: '2%', size: 16, duration: '14.8s', delay: '-15.5s', driftX: '24px', rx: '160deg', ry: '120deg', rz: '230deg', color: '#E11D48', midColor: '#F472B6', highlight: '#FCE7F3', baseColor: '#7F1D3A', kind: 'rose', opacity: 0.5, blur: 'blur-[0.7px]', depth: 'near' },
];

/**
 * 1. Realistic 3D depth-of-field rose & marigold petals drifting in perspective space.
 * Pure GPU-composited transforms & opacity with pointer-events: none for silky 60fps.
 */
export function FallingWeddingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      style={{ perspective: '920px' }}
    >
      {FALLING_PETALS.map((petal) => (
        <span
          key={petal.id}
          className={`royal-falling-petal-3d absolute -top-10 will-change-transform ${petal.blur}`}
          style={
            {
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.24,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
              '--petal-drift-x': petal.driftX,
              '--petal-rx': petal.rx,
              '--petal-ry': petal.ry,
              '--petal-rz': petal.rz,
              '--petal-opacity': String(petal.opacity),
              filter:
                petal.depth === 'near'
                  ? 'drop-shadow(0 6px 8px rgba(78, 18, 29, 0.22))'
                  : petal.depth === 'mid'
                    ? 'drop-shadow(0 3px 5px rgba(78, 18, 29, 0.16))'
                    : undefined,
            } as React.CSSProperties
          }
        >
          {petal.kind === 'rose' ? (
            <svg viewBox="0 0 28 34" className="h-full w-full overflow-visible">
              <defs>
                <radialGradient id={`rp3d-${petal.id}`} cx="34%" cy="26%" r="78%">
                  <stop offset="0%" stopColor={petal.highlight} stopOpacity="0.98" />
                  <stop offset="32%" stopColor={petal.midColor} stopOpacity="0.95" />
                  <stop offset="72%" stopColor={petal.color} stopOpacity="0.94" />
                  <stop offset="100%" stopColor={petal.baseColor} stopOpacity="0.88" />
                </radialGradient>
              </defs>
              {/* Organic velvety curved rose petal */}
              <path
                d="M14 2 C22 4, 27 12, 24 22 C22 28, 17 32, 13.5 31.5 C6 30, 1.5 21, 4.5 11.5 C6.5 5.5, 9.5 2.5, 14 2 Z"
                fill={`url(#rp3d-${petal.id})`}
              />
              {/* Soft curved rim highlight */}
              <path
                d="M9 7 C12 4.5, 17.5 4.8, 20.5 8.5"
                stroke={petal.highlight}
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.6"
                fill="none"
              />
              {/* Subtle inner petal fold vein */}
              <path
                d="M13.5 30 C13 22, 13.8 14, 15 6"
                stroke={petal.baseColor}
                strokeWidth="0.55"
                strokeLinecap="round"
                opacity="0.32"
                fill="none"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 30" className="h-full w-full overflow-visible">
              <defs>
                <radialGradient id={`mp3d-${petal.id}`} cx="38%" cy="24%" r="76%">
                  <stop offset="0%" stopColor={petal.highlight} stopOpacity="0.98" />
                  <stop offset="36%" stopColor={petal.midColor} stopOpacity="0.96" />
                  <stop offset="76%" stopColor={petal.color} stopOpacity="0.95" />
                  <stop offset="100%" stopColor={petal.baseColor} stopOpacity="0.88" />
                </radialGradient>
              </defs>
              {/* Ruffled cupped marigold petal */}
              <path
                d="M12 1.5 C16.5 2.2, 20.5 6.8, 19.5 13 C21 17.5, 18.5 24, 13 28.2 C10.8 29.2, 8.2 28.2, 6.2 24.8 C2.2 19, 2 11.2, 5.2 6 C7.2 2.8, 9.5 1.5, 12 1.5 Z"
                fill={`url(#mp3d-${petal.id})`}
              />
              <path
                d="M8.5 6.5 C11 4.2, 15 4.5, 17 7.5"
                stroke={petal.highlight}
                strokeWidth="0.85"
                strokeLinecap="round"
                opacity="0.65"
                fill="none"
              />
              <path
                d="M11.5 27 C11.2 19.5, 11.5 12, 12 4.8"
                stroke={petal.baseColor}
                strokeWidth="0.5"
                opacity="0.35"
                fill="none"
              />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}

/**
 * Volumetric 3D brass temple/wedding bell with metallic cylindrical shading,
 * inner shadow cavity, rim bevel, and glossy specular highlight streak.
 */
function BrassBell3D({ idPrefix, scale = 1 }: { idPrefix: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-brass`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6D4A10" />
          <stop offset="18%" stopColor="#B88628" />
          <stop offset="34%" stopColor="#FBE69E" />
          <stop offset="46%" stopColor="#FFF5D1" />
          <stop offset="58%" stopColor="#D8A642" />
          <stop offset="82%" stopColor="#8F6116" />
          <stop offset="100%" stopColor="#5C3B0B" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-bead`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF6D6" />
          <stop offset="45%" stopColor="#E4B44C" />
          <stop offset="100%" stopColor="#6D4A10" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-rim`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#593A0A" />
          <stop offset="38%" stopColor="#F5D780" />
          <stop offset="70%" stopColor="#B88528" />
          <stop offset="100%" stopColor="#4A2F07" />
        </linearGradient>
      </defs>

      {/* Twisted golden silk hanging cord */}
      <line x1="0" y1="0" x2="0" y2="10" stroke="#A67824" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="-0.3" y1="0" x2="0.4" y2="10" stroke="#F4D37C" strokeWidth="0.6" strokeDasharray="2 2" />

      {/* Top crown loop & turned brass cap */}
      <circle cx="0" cy="11.5" r="2.7" fill={`url(#${idPrefix}-bead)`} stroke="#6A450E" strokeWidth="0.55" />
      <ellipse cx="0" cy="14.5" rx="4.2" ry="1.35" fill={`url(#${idPrefix}-rim)`} />

      {/* Sculpted volumetric bell dome */}
      <path
        d="M-3.5 14.5 C-7.2 15.5, -8.8 20.5, -9.4 26.8 C-9.8 30.2, -11.8 32, -13.2 33.4 L13.2 33.4 C11.8 32, 9.8 30.2, 9.4 26.8 C8.8 20.5, 7.2 15.5, 3.5 14.5 Z"
        fill={`url(#${idPrefix}-brass)`}
        stroke="#623F0C"
        strokeWidth="0.5"
      />

      {/* Embossed decorative collar bands */}
      <path
        d="M-8.8 26.8 Q0 29 8.8 26.8"
        stroke="#6E4A10"
        strokeWidth="0.7"
        opacity="0.5"
        fill="none"
      />
      <path
        d="M-8.6 25.8 Q0 27.9 8.6 25.8"
        stroke="#FFF4CC"
        strokeWidth="0.65"
        opacity="0.65"
        fill="none"
      />

      {/* Crisp vertical specular reflection streak */}
      <path
        d="M-3.2 16.5 C-4.8 20.5, -5.2 25.5, -5.8 31.2"
        stroke="#FFFBE6"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.72"
        fill="none"
      />
      <path
        d="M-0.8 17 C-1.4 21, -1.6 26, -1.8 31.5"
        stroke="#FFF6D1"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.45"
        fill="none"
      />

      {/* Thick beveled bottom rim + deep dark interior cavity */}
      <ellipse cx="0" cy="33.4" rx="13.2" ry="2.6" fill={`url(#${idPrefix}-rim)`} stroke="#523408" strokeWidth="0.45" />
      <ellipse cx="0" cy="33.8" rx="10.8" ry="1.8" fill="#3B2305" opacity="0.92" />

      {/* Hanging rounded brass clapper */}
      <line x1="0" y1="33.2" x2="0" y2="35.6" stroke="#7A5212" strokeWidth="1.2" />
      <circle cx="0" cy="37.2" r="2.9" fill={`url(#${idPrefix}-bead)`} stroke="#5E3C0B" strokeWidth="0.5" />
    </g>
  );
}

/**
 * Multi-layered ruffled 3D marigold rosette with deep cup shadow & warm sunlit petals.
 */
function MarigoldFlower3D({
  x,
  y,
  r = 10,
  tone = 'orange',
}: {
  x: number;
  y: number;
  r?: number;
  tone?: 'orange' | 'yellow' | 'deep';
}) {
  const dark = tone === 'yellow' ? '#B45309' : tone === 'deep' ? '#7C2D12' : '#9A3412';
  const outer = tone === 'yellow' ? '#F59E0B' : tone === 'deep' ? '#EA580C' : '#F97316';
  const mid = tone === 'yellow' ? '#FCD34D' : tone === 'deep' ? '#FB923C' : '#FBBF24';
  const inner = tone === 'yellow' ? '#FEF9C3' : tone === 'deep' ? '#FED7AA' : '#FEF08A';

  const outerAngles = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];
  const innerAngles = [18, 63, 108, 153, 198, 243, 288, 333];

  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Soft bottom ambient depth shadow */}
      <circle cy={r * 0.14} r={r * 0.98} fill="#4E1A08" opacity="0.28" />
      {/* Base deep cup */}
      <circle r={r * 0.9} fill={dark} />
      {/* Outer ruffled petal ring */}
      {outerAngles.map((deg) => (
        <ellipse
          key={`o-${deg}`}
          cx={0}
          cy={-r * 0.56}
          rx={r * 0.34}
          ry={r * 0.48}
          transform={`rotate(${deg})`}
          fill={outer}
          stroke={dark}
          strokeWidth="0.35"
        />
      ))}
      {/* Middle sunlit petal ring */}
      {innerAngles.map((deg) => (
        <ellipse
          key={`m-${deg}`}
          cx={0}
          cy={-r * 0.38}
          rx={r * 0.28}
          ry={r * 0.38}
          transform={`rotate(${deg})`}
          fill={mid}
          opacity="0.96"
        />
      ))}
      {/* Inner crown highlight */}
      <circle cx={-r * 0.08} cy={-r * 0.08} r={r * 0.38} fill={inner} opacity="0.88" />
      <circle r={r * 0.2} fill={dark} opacity="0.72" />
      <circle cx={-r * 0.06} cy={-r * 0.06} r={r * 0.07} fill="#FFFBEB" opacity="0.9" />
    </g>
  );
}

/**
 * Realistic glossy 3D mango leaf with sunlit side, shaded side, and center midrib vein.
 */
function MangoLeaf3D({
  x,
  y,
  angle = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  angle?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d="M0 0 C5.5 5.5, 6.2 14.5, 0 24 C-6.2 14.5, -5.5 5.5, 0 0 Z" fill="#233F1D" />
      {/* Sunlit left half */}
      <path d="M0 0 C-5.5 5.5, -6.2 14.5, 0 24 Z" fill="#4C7F3F" />
      {/* Shaded right half */}
      <path d="M0 0 C5.5 5.5, 6.2 14.5, 0 24 Z" fill="#2F5926" />
      {/* Glossy midrib vein */}
      <path d="M0 1 L0 22.5" stroke="#85B870" strokeWidth="0.7" opacity="0.75" />
      <path d="M0 7 L-2.8 9.5 M0 11.5 L-3.4 14 M0 16 L-2.2 18" stroke="#9AC986" strokeWidth="0.4" opacity="0.55" />
      <path d="M0 7 L2.8 9.5 M0 11.5 L3.4 14 M0 16 L2.2 18" stroke="#1E3A17" strokeWidth="0.4" opacity="0.55" />
    </g>
  );
}

function SlenderMarigoldStrand({
  idPrefix,
  compact = false,
}: {
  idPrefix: string;
  compact?: boolean;
}) {
  if (compact) {
    // Delicate slender 3D corner garland + brass bell for event cards (zero clipping, zero text overlap)
    return (
      <svg
        viewBox="-26 -4 52 72"
        className="h-[58px] w-[44px] overflow-visible sm:h-[66px] sm:w-[50px]"
        style={{ filter: 'drop-shadow(0 5px 8px rgba(62, 22, 10, 0.34))' }}
      >
        {/* Top brass eyelet pin */}
        <circle cx="0" cy="0" r="2.2" fill="#E6C36B" stroke="#704B12" strokeWidth="0.6" />
        <line x1="0" y1="2" x2="0" y2="30" stroke="#9C7125" strokeWidth="1.2" />
        {/* Pair of glossy mango leaves framing top */}
        <MangoLeaf3D x={-2} y={4} angle={54} scale={0.62} />
        <MangoLeaf3D x={2} y={4} angle={-54} scale={0.62} />
        {/* Stacked 3D marigold blooms */}
        <MarigoldFlower3D x={0} y={7} r={7.2} tone="deep" />
        <MarigoldFlower3D x={0} y={18} r={6.4} tone="yellow" />
        <MarigoldFlower3D x={0} y={28} r={5.6} tone="orange" />
        {/* Small gold separator bead */}
        <circle cx="0" cy="34.5" r="2" fill="#F2CE72" stroke="#7A5212" strokeWidth="0.5" />
        {/* Independently swinging 3D brass bell */}
        <g className="royal-bell-swing" style={{ transformOrigin: '0px 35px' }}>
          <g transform="translate(0 33)">
            <BrassBell3D idPrefix={`${idPrefix}-cb`} scale={0.68} />
          </g>
        </g>
      </svg>
    );
  }

  // Slender, refined royal palace hanging garland & volumetric brass bell for Hero margins
  return (
    <svg
      viewBox="-36 -6 72 132"
      className="h-[104px] w-[54px] overflow-visible sm:h-[132px] sm:w-[70px] lg:h-[150px] lg:w-[80px]"
      style={{ filter: 'drop-shadow(0 8px 12px rgba(68, 22, 12, 0.28))' }}
    >
      {/* Braided golden silk cord */}
      <circle cx="0" cy="0" r="3" fill="#F2CE72" stroke="#6F4B12" strokeWidth="0.7" />
      <line x1="0" y1="2" x2="0" y2="68" stroke="#A17224" strokeWidth="1.6" />
      <line x1="-0.3" y1="2" x2="0.4" y2="68" stroke="#F8DF95" strokeWidth="0.65" strokeDasharray="3 3" />

      {/* Sculpted glossy mango leaf wings */}
      <MangoLeaf3D x={-4} y={6} angle={48} scale={0.92} />
      <MangoLeaf3D x={4} y={6} angle={-48} scale={0.92} />
      <MangoLeaf3D x={-3} y={28} angle={38} scale={0.76} />
      <MangoLeaf3D x={3} y={28} angle={-38} scale={0.76} />

      {/* Vertical garland of realistic 3D marigold rosettes */}
      <MarigoldFlower3D x={0} y={10} r={10.5} tone="deep" />
      <MarigoldFlower3D x={0} y={25} r={9.8} tone="yellow" />
      <MarigoldFlower3D x={0} y={39} r={9.2} tone="orange" />
      <MarigoldFlower3D x={0} y={52} r={8.6} tone="yellow" />
      <MarigoldFlower3D x={0} y={64} r={7.6} tone="deep" />

      {/* Antique gold spacer pearl */}
      <circle cx="0" cy="73" r="2.8" fill="#F5D783" stroke="#6D4A10" strokeWidth="0.6" />

      {/* Independently swinging 3D brass temple bell */}
      <g
        className={idPrefix.includes('right') ? 'royal-bell-swing-alt' : 'royal-bell-swing'}
        style={{ transformOrigin: '0px 73px' }}
      >
        <g transform="translate(0 71)">
          <BrassBell3D idPrefix={`${idPrefix}-hb`} scale={0.95} />
        </g>
      </g>
    </svg>
  );
}

/**
 * Reusable edge-to-edge horizontal row of lush 3D marigold rosettes, glossy mango leaves,
 * braided antique-gold silk cord, gold pearls, and tiny gently swaying brass bells.
 * Never stretches on any screen width because every flower is rendered as its own round SVG.
 */
function FullHorizontalMarigoldRow({
  uid,
  density,
}: {
  uid: string;
  density: 'hero' | 'card' | 'coverHalf';
}) {
  const blooms: readonly { tone: 'orange' | 'yellow' | 'deep'; r: number; bell?: boolean; leafAngle: number; drop?: boolean }[] =
    density === 'card'
      ? [
          { tone: 'deep', r: 9.8, leafAngle: 16 },
          { tone: 'yellow', r: 9.0, leafAngle: -14, drop: true },
          { tone: 'orange', r: 9.6, bell: true, leafAngle: 12 },
          { tone: 'yellow', r: 9.0, leafAngle: -10, drop: true },
          { tone: 'deep', r: 9.6, leafAngle: 14 },
          { tone: 'yellow', r: 9.2, bell: true, leafAngle: -16, drop: true },
          { tone: 'orange', r: 9.8, leafAngle: 12 },
          { tone: 'yellow', r: 9.0, leafAngle: -12, drop: true },
          { tone: 'deep', r: 9.6, bell: true, leafAngle: 16 },
          { tone: 'yellow', r: 9.0, leafAngle: -14, drop: true },
          { tone: 'orange', r: 9.8, leafAngle: 12 },
        ]
      : density === 'hero'
        ? [
            { tone: 'deep', r: 10.2, leafAngle: 18 },
            { tone: 'yellow', r: 9.4, leafAngle: -12, drop: true },
            { tone: 'orange', r: 10.0, bell: true, leafAngle: 14 },
            { tone: 'yellow', r: 9.4, leafAngle: -16, drop: true },
            { tone: 'deep', r: 10.0, leafAngle: 10 },
            { tone: 'yellow', r: 9.4, bell: true, leafAngle: -12, drop: true },
            { tone: 'orange', r: 10.2, leafAngle: 16 },
            { tone: 'yellow', r: 9.4, leafAngle: -14, drop: true },
            { tone: 'deep', r: 10.0, bell: true, leafAngle: 12 },
            { tone: 'yellow', r: 9.4, leafAngle: -10, drop: true },
            { tone: 'orange', r: 10.2, leafAngle: 16 },
          ]
        : [
            { tone: 'deep', r: 10.6, leafAngle: 18 },
            { tone: 'yellow', r: 9.6, leafAngle: -12, drop: true },
            { tone: 'orange', r: 10.4, bell: true, leafAngle: 14 },
            { tone: 'yellow', r: 9.6, leafAngle: -16, drop: true },
            { tone: 'deep', r: 10.4, leafAngle: 10 },
            { tone: 'yellow', r: 9.6, bell: true, leafAngle: -14, drop: true },
            { tone: 'orange', r: 10.4, leafAngle: 16 },
            { tone: 'yellow', r: 9.6, leafAngle: -12, drop: true },
            { tone: 'deep', r: 10.6, leafAngle: 12 },
          ];

  return (
    <div className="relative w-full overflow-visible">
      {/* Continuous braided antique-gold silk horizontal cord */}
      <div
        className={`pointer-events-none absolute inset-x-0 bg-gradient-to-r from-[#7F5612] via-[#F2D378] to-[#7F5612] shadow-[0_2px_5px_rgba(72,26,8,0.3)] ${
          density === 'card' ? 'top-1.5 h-[2px]' : 'top-2.5 h-[2.5px]'
        }`}
      />
      <div
        className="relative flex w-full items-start justify-between overflow-visible px-0.5 pt-0.5"
        style={{
          filter:
            density === 'card'
              ? 'drop-shadow(0 4px 6px rgba(72, 24, 8, 0.28))'
              : 'drop-shadow(0 5px 9px rgba(72, 24, 8, 0.32))',
        }}
      >
        {blooms.map((b, idx) => (
          <svg
            key={idx}
            viewBox="-18 -4 36 54"
            className={`shrink-0 overflow-visible ${
              density === 'card'
                ? 'h-9 w-6 sm:h-11 sm:w-7'
                : density === 'hero'
                  ? 'h-11 w-6 sm:h-14 sm:w-9 md:w-10'
                  : 'h-11 w-6 sm:h-14 sm:w-9'
            }`}
          >
            <MangoLeaf3D
              x={0}
              y={density === 'card' ? 7 : 8}
              angle={b.leafAngle}
              scale={density === 'card' ? 0.66 : 0.78}
            />
            <MarigoldFlower3D
              x={0}
              y={b.drop ? (density === 'card' ? 10 : 12) : density === 'card' ? 7.5 : 9}
              r={b.r}
              tone={b.tone}
            />
            {b.bell && (
              <g
                className={idx % 2 === 0 ? 'royal-bell-swing' : 'royal-bell-swing-alt'}
                style={{ transformOrigin: '0px 18px' }}
              >
                <g transform="translate(0 16)">
                  <BrassBell3D
                    idPrefix={`hbell-${density}-${idx}-${uid}`}
                    scale={density === 'card' ? 0.48 : 0.56}
                  />
                </g>
              </g>
            )}
          </svg>
        ))}
      </div>
    </div>
  );
}

/**
 * 2. Full Edge-to-Edge 3D Marigold Torans & Brass Bells for Hero AND all 5 Event Cards.
 *    Everywhere a toran appears, it now spans the entire horizontal top edge (left-to-right)
 *    with connected swaying hanging garlands & volumetric brass bells on both sides.
 */
export function MarigoldToranGarlands({
  variant = 'hero',
}: {
  variant?: 'hero' | 'card';
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  if (variant === 'card') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 inset-x-0 z-30 overflow-visible"
      >
        {/* Full edge-to-edge horizontal top toran row across the entire card width */}
        <FullHorizontalMarigoldRow uid={`ct-${uid}`} density="card" />

        {/* Connected left & right hanging corner garlands + brass bells */}
        <div className="pointer-events-none absolute top-2.5 inset-x-1 flex justify-between overflow-visible sm:top-3 sm:inset-x-2">
          <div className="royal-toran-swing-left overflow-visible">
            <SlenderMarigoldStrand idPrefix={`cl-${uid}`} compact />
          </div>
          <div className="royal-toran-swing-right overflow-visible">
            <SlenderMarigoldStrand idPrefix={`cr-${uid}`} compact />
          </div>
        </div>
      </div>
    );
  }

  // Hero: full edge-to-edge top toran + connected hanging outer side garlands.
  // Music button stays cleanly above at z-[70] while Chamunda Maa sits well below with generous top padding.
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[max(0px,env(safe-area-inset-top))] z-20 overflow-visible"
    >
      {/* Full edge-to-edge horizontal top marigold, mango-leaf & brass bell row */}
      <FullHorizontalMarigoldRow uid={`ht-${uid}`} density="hero" />

      {/* Connected descending left & right hanging garlands & brass temple bells */}
      <div className="pointer-events-none absolute inset-x-1.5 top-5 flex justify-between overflow-visible sm:inset-x-4 sm:top-6 md:inset-x-8">
        <div className="royal-toran-swing-left overflow-visible">
          <SlenderMarigoldStrand idPrefix={`hero-left-${uid}`} />
        </div>
        <div className="royal-toran-swing-right overflow-visible">
          <SlenderMarigoldStrand idPrefix={`hero-right-${uid}`} />
        </div>
      </div>
    </div>
  );
}

const AURA_SPARKLES = [
  { left: '14%', bottom: '12%', size: 4, duration: '4.6s', delay: '-0.8s' },
  { left: '28%', bottom: '20%', size: 5, duration: '5.2s', delay: '-2.1s' },
  { left: '43%', bottom: '8%', size: 3.5, duration: '4.2s', delay: '-3.0s' },
  { left: '58%', bottom: '18%', size: 5, duration: '5.4s', delay: '-1.5s' },
  { left: '72%', bottom: '10%', size: 4, duration: '4.8s', delay: '-3.8s' },
  { left: '86%', bottom: '16%', size: 4.5, duration: '5.0s', delay: '-0.4s' },
] as const;

/**
 * 3. Soft warm golden palace morning sunlight aura & subtle rising sparkles behind headings.
 */
export function GoldenHeadingAura({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 overflow-visible ${
        compact ? 'h-32 sm:h-40' : 'h-44 sm:h-56'
      }`}
    >
      <div className="royal-glow-pulse mx-auto h-full w-[min(96vw,560px)] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(235,192,96,0.34)_0%,rgba(218,165,68,0.16)_42%,transparent_72%)] blur-xl will-change-transform" />

      {AURA_SPARKLES.map((s, idx) => (
        <span
          key={idx}
          className="royal-sparkle-rise absolute rounded-full bg-[#FFF2C2] shadow-[0_0_8px_2px_rgba(230,180,75,0.75)] will-change-transform"
          style={{
            left: s.left,
            bottom: s.bottom,
            width: s.size,
            height: s.size,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}

/**
 * 4. Full Cover-Page 3D Marigold Toran split into left & right halves:
 *    - Seamless edge-to-edge horizontal lush marigold, mango-leaf & swaying brass bell top row
 *    - Long slender vertical hanging garlands with gently swaying 3D brass bells on both outer sides
 *    - Splits smoothly with the parting cover doors when opened (zero clipping, zero overlap)
 */
export function CoverFullToran3D({ half }: { half: 'left' | 'right' }) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const isLeft = half === 'left';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-[max(0px,env(safe-area-inset-top))] bottom-0 z-30 w-1/2 overflow-visible ${
        isLeft ? 'left-0' : 'right-0'
      }`}
    >
      {/* Full-width edge-to-edge lush horizontal 3D marigold & brass bell top row */}
      <FullHorizontalMarigoldRow uid={`cov-${half}-${uid}`} density="coverHalf" />

      {/* Hanging vertical 3D marigold garland & swaying brass temple bell along outer edge */}
      <div
        className={`absolute top-5 overflow-visible sm:top-6 ${
          isLeft ? 'left-0.5 sm:left-2.5' : 'right-0.5 sm:right-2.5'
        } ${isLeft ? 'royal-toran-swing-left' : 'royal-toran-swing-right'}`}
      >
        <svg
          viewBox="-34 -4 68 206"
          className="h-[178px] w-[46px] overflow-visible sm:h-[214px] sm:w-[58px] md:h-[246px] md:w-[68px]"
          style={{ filter: 'drop-shadow(0 8px 12px rgba(72, 24, 8, 0.3))' }}
        >
          {/* Braided golden silk vertical cord */}
          <line x1="0" y1="0" x2="0" y2="146" stroke="#9C6E1F" strokeWidth="1.6" />
          <line x1="-0.3" y1="0" x2="0.4" y2="146" stroke="#F8DF95" strokeWidth="0.65" strokeDasharray="3 3" />

          {/* Paired glossy mango leaves */}
          <MangoLeaf3D x={-4} y={14} angle={50} scale={0.86} />
          <MangoLeaf3D x={4} y={14} angle={-50} scale={0.86} />
          <MangoLeaf3D x={-4} y={56} angle={44} scale={0.8} />
          <MangoLeaf3D x={4} y={56} angle={-44} scale={0.8} />
          <MangoLeaf3D x={-3} y={100} angle={38} scale={0.72} />
          <MangoLeaf3D x={3} y={100} angle={-38} scale={0.72} />

          {/* Stacked realistic 3D marigold rosettes */}
          <MarigoldFlower3D x={0} y={8} r={10.2} tone="orange" />
          <MarigoldFlower3D x={0} y={24} r={9.6} tone="yellow" />
          <MarigoldFlower3D x={0} y={40} r={9.2} tone="deep" />
          <MarigoldFlower3D x={0} y={56} r={9.0} tone="yellow" />
          <MarigoldFlower3D x={0} y={72} r={8.6} tone="orange" />
          <MarigoldFlower3D x={0} y={88} r={8.2} tone="yellow" />
          <MarigoldFlower3D x={0} y={104} r={7.8} tone="deep" />
          <MarigoldFlower3D x={0} y={119} r={7.4} tone="yellow" />
          <MarigoldFlower3D x={0} y={133} r={6.8} tone="orange" />

          {/* Gold spacer bead */}
          <circle cx="0" cy="144" r="2.8" fill="#F5D783" stroke="#6D4A10" strokeWidth="0.6" />

          {/* Independently swaying volumetric 3D brass temple bell */}
          <g
            className={isLeft ? 'royal-bell-swing' : 'royal-bell-swing-alt'}
            style={{ transformOrigin: '0px 144px' }}
          >
            <g transform="translate(0 142)">
              <BrassBell3D idPrefix={`cside-${half}-${uid}`} scale={0.98} />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Sculpted 3D embossed metallic gold flower with soft occlusion shadow,
 * layered cupped petals, specular crest highlights, and stippled stamen center
 * so it blends organically into the royal blush-crimson silk background.
 */
function GoldenFlower3D({
  x,
  y,
  r = 12,
  uid,
}: {
  x: number;
  y: number;
  r?: number;
  uid: string;
}) {
  const outerAngles = [0, 60, 120, 180, 240, 300];
  const innerAngles = [30, 90, 150, 210, 270, 330];
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Soft diffused rose-bronze occlusion shadow blending into silk card */}
      <circle cx={r * 0.08} cy={r * 0.22} r={r * 1.08} fill="#6E3A26" opacity="0.2" />
      <circle cx={r * 0.04} cy={r * 0.14} r={r * 0.88} fill="#5C3408" opacity="0.26" />

      {/* Outer sculpted cupped petal ring */}
      {outerAngles.map((deg) => (
        <g key={`o-${deg}`} transform={`rotate(${deg})`}>
          <path
            d={`M0 0 C${r * 0.42} ${-r * 0.25}, ${r * 0.46} ${-r * 0.85}, 0 ${-r * 1.04} C${-r * 0.46} ${-r * 0.85}, ${-r * 0.42} ${-r * 0.25}, 0 0 Z`}
            fill={`url(#gf-outer-${uid})`}
          />
          {/* Subtle sunlit petal rim highlight (no harsh dark cartoon outline) */}
          <path
            d={`M${-r * 0.22} ${-r * 0.56} C${-r * 0.18} ${-r * 0.8}, ${-r * 0.06} ${-r * 0.94}, ${r * 0.08} ${-r * 0.96}`}
            stroke="#FFF5CF"
            strokeWidth="0.65"
            strokeLinecap="round"
            opacity="0.62"
            fill="none"
          />
        </g>
      ))}

      {/* Inner staggered bright gold petal crown */}
      {innerAngles.map((deg) => (
        <g key={`i-${deg}`} transform={`rotate(${deg})`}>
          <path
            d={`M0 0 C${r * 0.3} ${-r * 0.18}, ${r * 0.32} ${-r * 0.6}, 0 ${-r * 0.72} C${-r * 0.32} ${-r * 0.6}, ${-r * 0.3} ${-r * 0.18}, 0 0 Z`}
            fill={`url(#gf-petal-${uid})`}
          />
          <path
            d={`M${-r * 0.12} ${-r * 0.38} C${-r * 0.1} ${-r * 0.55}, 0 ${-r * 0.64}, ${r * 0.05} ${-r * 0.66}`}
            stroke="#FFFBEF"
            strokeWidth="0.55"
            strokeLinecap="round"
            opacity="0.7"
            fill="none"
          />
        </g>
      ))}

      {/* Soft antique gold embossed stamen core */}
      <circle r={r * 0.3} fill={`url(#gf-center-${uid})`} />
      {outerAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={`s-${deg}`}
            cx={Math.cos(rad) * r * 0.19}
            cy={Math.sin(rad) * r * 0.19}
            r={r * 0.048}
            fill="#FFF7D6"
            opacity="0.88"
          />
        );
      })}
      <circle cx={-r * 0.06} cy={-r * 0.06} r={r * 0.1} fill="#FFFDF5" opacity="0.92" />
    </g>
  );
}

/**
 * Glossy sculpted 3D golden leaf with lit/shaded halves and blended vein highlight.
 */
function GoldenLeaf3D({
  x,
  y,
  angle = 0,
  scale = 1,
  uid,
}: {
  x: number;
  y: number;
  angle?: number;
  scale?: number;
  uid: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d="M1 2 C7 8, 8 18, 1 28 C-5 18, -4 8, 1 2 Z" fill="#6E3A26" opacity="0.18" />
      <path d="M0 0 C-6.5 6, -7.2 16, 0 27 Z" fill={`url(#gf-petal-${uid})`} />
      <path d="M0 0 C6.5 6, 7.2 16, 0 27 Z" fill={`url(#gf-outer-${uid})`} />
      <path d="M0 1 L0 25" stroke="#FFF6D6" strokeWidth="0.65" opacity="0.7" />
      <path d="M0 8 L-3 10.5 M0 13 L-3.6 15.8 M0 18 L-2.4 20.5" stroke="#FFF8DE" strokeWidth="0.38" opacity="0.48" />
    </g>
  );
}

const COVER_FAIRY_LIGHTS = [
  { left: '12%', top: '25%', size: 5, delay: '0s', dur: '3.2s' },
  { left: '7.5%', top: '42%', size: 4.2, delay: '1.1s', dur: '3.6s' },
  { left: '14%', top: '60%', size: 5.5, delay: '0.6s', dur: '3.0s' },
  { left: '9.5%', top: '77%', size: 6, delay: '1.8s', dur: '3.5s' },
  { left: '24%', top: '88%', size: 4.5, delay: '0.3s', dur: '3.3s' },
  { left: '77%', top: '87%', size: 5, delay: '1.4s', dur: '3.4s' },
  { left: '89.5%', top: '75%', size: 5.5, delay: '0.8s', dur: '3.1s' },
  { left: '92.5%', top: '52%', size: 4.2, delay: '2.0s', dur: '3.7s' },
  { left: '88%', top: '28%', size: 4.8, delay: '0.5s', dur: '3.3s' },
  { left: '50%', top: '13.5%', size: 5.5, delay: '1.2s', dur: '2.9s' },
  { left: '29%', top: '18.5%', size: 3.8, delay: '2.3s', dur: '3.6s' },
  { left: '71%', top: '18.5%', size: 3.8, delay: '1.6s', dur: '3.4s' },
] as const;

/**
 * 5. Premium 3D Embossed Royal Arch, Backlit Laser-Cut Golden Jali & Blended 3D Floral Vines
 *    for the Cover Page ONLY. Strictly pointer-events: none.
 */
export function CoverLuxuryRoyalFrame() {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {/* Rich warm golden backlit glow radiating softly through both laser-cut side jali borders */}
      <div className="royal-glow-pulse absolute inset-y-4 left-0 w-24 bg-[radial-gradient(ellipse_at_left,rgba(255,222,126,0.62)_0%,rgba(222,168,62,0.24)_46%,transparent_78%)]" />
      <div className="royal-glow-pulse absolute inset-y-4 right-0 w-24 bg-[radial-gradient(ellipse_at_right,rgba(255,222,126,0.62)_0%,rgba(222,168,62,0.24)_46%,transparent_78%)]" />

      {/* Fine intricate laser-cut Mughal star-diamond golden jali lattice panels (left & right) */}
      <svg
        className="absolute inset-y-10 left-0 h-[calc(100%-5rem)] w-7 opacity-68 sm:w-9"
        style={{
          filter:
            'drop-shadow(1px 2px 3px rgba(68, 38, 6, 0.34)) drop-shadow(0 0 8px rgba(246, 198, 86, 0.65))',
        }}
      >
        <defs>
          <pattern id={`jali-l-${uid}`} width="24" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M12 1 L23 16 L12 31 L1 16 Z M12 6 L19 16 L12 26 L5 16 Z"
              fill="none"
              stroke="#B27F20"
              strokeWidth="0.95"
            />
            <path
              d="M12 10 L15 16 L12 22 L9 16 Z M4 16 L8 16 M16 16 L20 16"
              fill="none"
              stroke="#F7DF92"
              strokeWidth="0.7"
              opacity="0.92"
            />
            <circle cx="12" cy="16" r="1.9" fill="#FFF2C2" opacity="0.9" />
            <circle cx="1" cy="1" r="1" fill="#D5A644" opacity="0.65" />
            <circle cx="23" cy="1" r="1" fill="#D5A644" opacity="0.65" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#jali-l-${uid})`} />
        <line x1="100%" y1="0" x2="100%" y2="100%" stroke="#B88628" strokeWidth="1.2" opacity="0.7" />
      </svg>

      <svg
        className="absolute inset-y-10 right-0 h-[calc(100%-5rem)] w-7 opacity-68 sm:w-9"
        style={{
          filter:
            'drop-shadow(-1px 2px 3px rgba(68, 38, 6, 0.34)) drop-shadow(0 0 8px rgba(246, 198, 86, 0.65))',
        }}
      >
        <defs>
          <pattern id={`jali-r-${uid}`} width="24" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M12 1 L23 16 L12 31 L1 16 Z M12 6 L19 16 L12 26 L5 16 Z"
              fill="none"
              stroke="#B27F20"
              strokeWidth="0.95"
            />
            <path
              d="M12 10 L15 16 L12 22 L9 16 Z M4 16 L8 16 M16 16 L20 16"
              fill="none"
              stroke="#F7DF92"
              strokeWidth="0.7"
              opacity="0.92"
            />
            <circle cx="12" cy="16" r="1.9" fill="#FFF2C2" opacity="0.9" />
            <circle cx="1" cy="1" r="1" fill="#D5A644" opacity="0.65" />
            <circle cx="23" cy="1" r="1" fill="#D5A644" opacity="0.65" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#jali-r-${uid})`} />
        <line x1="0" y1="0" x2="0" y2="100%" stroke="#B88628" strokeWidth="1.2" opacity="0.7" />
      </svg>

      {/* Deeply Embossed 3D Royal Mehrab Arched Frame with warm golden backlit glow */}
      <div className="absolute inset-x-4 top-[max(3.5rem,calc(env(safe-area-inset-top)+2.7rem))] bottom-5 flex items-center justify-center sm:inset-x-7 sm:top-12 sm:bottom-6">
        <div className="royal-glow-pulse absolute inset-1 rounded-t-[999px] rounded-b-3xl bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,235,172,0.52)_0%,rgba(232,182,78,0.2)_50%,transparent_76%)] blur-xl" />
        <svg
          viewBox="0 0 360 600"
          preserveAspectRatio="none"
          className="relative h-full w-full overflow-visible"
          style={{
            filter:
              'drop-shadow(0 6px 12px rgba(72, 38, 6, 0.28)) drop-shadow(0 0 12px rgba(242, 194, 86, 0.5))',
          }}
        >
          <defs>
            <linearGradient id={`arch-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C5310" />
              <stop offset="22%" stopColor="#D7A742" />
              <stop offset="44%" stopColor="#FFF0B8" />
              <stop offset="62%" stopColor="#A6741D" />
              <stop offset="84%" stopColor="#F4D782" />
              <stop offset="100%" stopColor="#6D470C" />
            </linearGradient>
            <linearGradient id={`arch-shadow-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4A2C06" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#6E440C" stopOpacity="0.38" />
            </linearGradient>
          </defs>

          {/* 1. Deep embossed lower-right bevel shadow stroke */}
          <path
            d="M17.5 586 L17.5 189.5 C17.5 129.5, 73.5 87.5, 127.5 63.5 C153.5 51.5, 171.5 31.5, 181.5 15.5 C191.5 31.5, 209.5 51.5, 235.5 63.5 C289.5 87.5, 345.5 129.5, 345.5 189.5 L345.5 586 Z"
            fill="none"
            stroke={`url(#arch-shadow-${uid})`}
            strokeWidth="4.2"
          />
          {/* 2. Raised metallic antique-gold outer arch molding */}
          <path
            d="M16 584 L16 188 C16 128, 72 86, 126 62 C152 50, 170 30, 180 14 C190 30, 208 50, 234 62 C288 86, 344 128, 344 188 L344 584 Z"
            fill="none"
            stroke={`url(#arch-grad-${uid})`}
            strokeWidth="3.2"
          />
          {/* 3. Crisp bright specular top-edge crest */}
          <path
            d="M15.2 583 L15.2 187.2 C15.2 127.2, 71.2 85.2, 125.2 61.2 C151.2 49.2, 169.2 29.2, 179.2 13.2 C189.2 29.2, 207.2 49.2, 233.2 61.2 C287.2 85.2, 343.2 127.2, 343.2 187.2 L343.2 583 Z"
            fill="none"
            stroke="#FFF5CC"
            strokeWidth="0.9"
            opacity="0.72"
          />
          {/* 4. Inner fine pearl-beaded arch trim */}
          <path
            d="M27 572 L27 192 C27 137, 77 97, 129 73 C153 61, 171 43, 180 27 C189 43, 207 61, 231 73 C283 97, 333 137, 333 192 L333 572 Z"
            fill="none"
            stroke="#D6A844"
            strokeWidth="1.25"
            strokeDasharray="3.5 4.2"
            opacity="0.9"
          />
          {/* Subtle upper inner hairline */}
          <path
            d="M34 565 L34 195 C34 144, 82 106, 132 82 C155 71, 172 55, 180 40 C188 55, 205 71, 228 82 C278 106, 326 144, 326 195 L326 565 Z"
            fill="none"
            stroke="#E7C26B"
            strokeWidth="0.7"
            opacity="0.55"
          />

          {/* Raised 3D golden crown lotus medallion at arch apex */}
          <path d="M180 2 L190 15 L180 29 L170 15 Z" fill="#5C3A08" opacity="0.35" transform="translate(1 2)" />
          <path d="M180 2 L190 15 L180 29 L170 15 Z" fill={`url(#arch-grad-${uid})`} stroke="#70490A" strokeWidth="0.8" />
          <path d="M180 7 L185 15 L180 23 L175 15 Z" fill="#FFF7D6" opacity="0.9" />
        </svg>
      </div>

      {/* Smoothly blended Left-edge & Bottom-left 3D Embossed Golden Flowers, Leaves & Vines */}
      <svg
        viewBox="0 0 185 268"
        className="absolute bottom-0 left-0 h-56 w-40 overflow-visible sm:h-68 sm:w-48"
        style={{
          filter:
            'drop-shadow(1px 5px 10px rgba(72, 34, 10, 0.28)) drop-shadow(0 0 6px rgba(242, 198, 92, 0.28))',
        }}
      >
        <defs>
          <radialGradient id={`gf-outer-${uid}`} cx="35%" cy="24%" r="78%">
            <stop offset="0%" stopColor="#F5D376" />
            <stop offset="52%" stopColor="#BA8424" />
            <stop offset="100%" stopColor="#724A0C" />
          </radialGradient>
          <radialGradient id={`gf-petal-${uid}`} cx="34%" cy="26%" r="76%">
            <stop offset="0%" stopColor="#FFF7D8" />
            <stop offset="48%" stopColor="#E6B954" />
            <stop offset="100%" stopColor="#9A6B16" />
          </radialGradient>
          <radialGradient id={`gf-center-${uid}`} cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFFDF2" />
            <stop offset="55%" stopColor="#C8932C" />
            <stop offset="100%" stopColor="#6B460B" />
          </radialGradient>
        </defs>

        {/* Soft translucent blush-gold ambient base blending vines organically into card */}
        <ellipse cx="44" cy="236" rx="56" ry="30" fill="#E6B86A" opacity="0.18" />

        {/* Tapering embossed curved golden vines */}
        <path
          d="M10 262 C26 212, 10 166, 34 114 C48 80, 24 50, 42 18"
          fill="none"
          stroke={`url(#gf-outer-${uid})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.92"
        />
        <path
          d="M10 262 C56 250, 98 256, 160 232"
          fill="none"
          stroke={`url(#gf-outer-${uid})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity="0.88"
        />
        {/* Delicate specular rim along main vine */}
        <path
          d="M11 260 C25 212, 11 166, 33 114 C47 80, 25 50, 41 18"
          fill="none"
          stroke="#FFF3C8"
          strokeWidth="0.7"
          opacity="0.58"
        />

        <GoldenLeaf3D x={18} y={188} angle={-46} scale={0.94} uid={uid} />
        <GoldenLeaf3D x={38} y={158} angle={58} scale={0.84} uid={uid} />
        <GoldenLeaf3D x={22} y={98} angle={-34} scale={0.78} uid={uid} />
        <GoldenLeaf3D x={42} y={62} angle={54} scale={0.72} uid={uid} />
        <GoldenLeaf3D x={76} y={248} angle={78} scale={0.88} uid={uid} />
        <GoldenLeaf3D x={122} y={242} angle={-110} scale={0.8} uid={uid} />

        {/* Multi-layered 3D golden embossed blossoms */}
        <GoldenFlower3D x={34} y={230} r={20} uid={uid} />
        <GoldenFlower3D x={26} y={144} r={13.5} uid={uid} />
        <GoldenFlower3D x={92} y={240} r={15} uid={uid} />
        <GoldenFlower3D x={38} y={48} r={10.5} uid={uid} />
      </svg>

      {/* Bottom-right matching smoothly blended 3D Golden Corner Blossom & Vine */}
      <svg
        viewBox="0 0 156 156"
        className="absolute right-0 bottom-0 h-40 w-40 overflow-visible sm:h-48 sm:w-48"
        style={{
          filter:
            'drop-shadow(-1px 5px 10px rgba(72, 34, 10, 0.28)) drop-shadow(0 0 6px rgba(242, 198, 92, 0.26))',
        }}
      >
        <defs>
          <radialGradient id={`gf-outer-r-${uid}`} cx="35%" cy="24%" r="78%">
            <stop offset="0%" stopColor="#F5D376" />
            <stop offset="52%" stopColor="#BA8424" />
            <stop offset="100%" stopColor="#724A0C" />
          </radialGradient>
          <radialGradient id={`gf-petal-r-${uid}`} cx="34%" cy="26%" r="76%">
            <stop offset="0%" stopColor="#FFF7D8" />
            <stop offset="48%" stopColor="#E6B954" />
            <stop offset="100%" stopColor="#9A6B16" />
          </radialGradient>
          <radialGradient id={`gf-center-r-${uid}`} cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFFDF2" />
            <stop offset="55%" stopColor="#C8932C" />
            <stop offset="100%" stopColor="#6B460B" />
          </radialGradient>
        </defs>
        <ellipse cx="118" cy="130" rx="44" ry="26" fill="#E6B86A" opacity="0.16" />
        <g transform="translate(156 0) scale(-1 1)">
          <path
            d="M10 148 C48 138, 82 146, 132 124 M10 148 C22 110, 12 78, 30 40"
            fill="none"
            stroke={`url(#gf-outer-r-${uid})`}
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.9"
          />
          <GoldenLeaf3D x={22} y={96} angle={54} scale={0.8} uid={`r-${uid}`} />
          <GoldenLeaf3D x={66} y={138} angle={84} scale={0.84} uid={`r-${uid}`} />
          <GoldenFlower3D x={32} y={122} r={17.5} uid={`r-${uid}`} />
          <GoldenFlower3D x={86} y={132} r={12.5} uid={`r-${uid}`} />
        </g>
      </svg>

      {/* Warm twinkling fairy lights / golden sparkles */}
      {COVER_FAIRY_LIGHTS.map((light, idx) => (
        <span
          key={idx}
          className="royal-fairy-twinkle absolute rounded-full bg-[#FFF7D6] shadow-[0_0_12px_3px_rgba(246,198,84,0.88)]"
          style={{
            left: light.left,
            top: light.top,
            width: light.size,
            height: light.size,
            animationDelay: light.delay,
            animationDuration: light.dur,
          }}
        />
      ))}
    </div>
  );
}



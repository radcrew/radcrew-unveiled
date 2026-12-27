/**
 * The hero's scene until the real-time 3D one lands: a star field, a planet's
 * horizon with the R worn into its surface, and a crew's rocket standing on it.
 * Plain SVG, so it costs nothing to load and needs no reduced-motion fallback
 * beyond the beacon's pulse.
 */

/** A small seeded generator, so the stars sit in the same place on every render. */
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const random = seeded(7);
const stars = Array.from({ length: 150 }, () => ({
  x: random() * 1600,
  y: random() * 760,
  r: 0.5 + random() * 1.1,
  opacity: 0.25 + random() * 0.65,
}));

/** The planet: a circle far below the frame, so only its curved horizon shows. */
const PLANET = { cx: 1180, cy: 1720, r: 1040 };
const HORIZON_Y = PLANET.cy - PLANET.r;

export const HeroBackdrop = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1600 1000"
    preserveAspectRatio="xMidYMid slice"
    className="pointer-events-none absolute inset-0 h-full w-full"
  >
    <defs>
      <radialGradient id="hero-planet" cx="0.38" cy="0.08" r="0.75">
        <stop offset="0" stopColor="#3B4C8F" />
        <stop offset="0.35" stopColor="#1A2350" />
        <stop offset="1" stopColor="#060812" />
      </radialGradient>
      <filter id="hero-haze" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="18" />
      </filter>
      <filter id="hero-glow" x="-200%" y="-200%" width="500%" height="500%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <clipPath id="hero-planet-clip">
        <circle cx={PLANET.cx} cy={PLANET.cy} r={PLANET.r} />
      </clipPath>
    </defs>

    <g fill="#fff">
      {stars.map((star, index) => (
        <circle key={index} cx={star.x} cy={star.y} r={star.r} opacity={star.opacity} />
      ))}
    </g>

    {/* Atmosphere: a soft glow under the sharp limb. */}
    <circle cx={PLANET.cx} cy={PLANET.cy} r={PLANET.r + 6} fill="none" stroke="#6E8BFF" strokeWidth="26" opacity="0.35" filter="url(#hero-haze)" />
    <circle cx={PLANET.cx} cy={PLANET.cy} r={PLANET.r} fill="url(#hero-planet)" />
    <circle cx={PLANET.cx} cy={PLANET.cy} r={PLANET.r} fill="none" stroke="#9DB2FF" strokeWidth="1.5" opacity="0.7" />

    {/* The R, worn into the surface like a landing site. */}
    <text
      x={PLANET.cx + 40}
      y={HORIZON_Y + 330}
      textAnchor="middle"
      clipPath="url(#hero-planet-clip)"
      fontFamily="Inter Tight, Inter, sans-serif"
      fontWeight="800"
      fontSize="360"
      fill="#9DB2FF"
      opacity="0.07"
    >
      R
    </text>

    {/* The crew's rocket, landed on the horizon. */}
    <g transform={`translate(${PLANET.cx - 120} ${HORIZON_Y + 3})`}>
      <path d="M-9 -12 -20 4 M9 -12 20 4" stroke="#AAB6D8" strokeWidth="2" fill="none" />
      <rect x="-7" y="-96" width="14" height="86" rx="2" fill="#E9EDF7" />
      <path d="M-7 -96 0 -118 7 -96Z" fill="#E9EDF7" />
      <rect x="-7" y="-70" width="14" height="5" fill="#1A2350" />
      <path d="M-7 -30 -15 -12 -7 -14Z M7 -30 15 -12 7 -14Z" fill="#AAB6D8" />
      <circle cx="0" cy="-124" r="3" fill="#7DF0E8" filter="url(#hero-glow)" className="motion-safe:animate-pulse" />
      <circle cx="0" cy="-124" r="1.6" fill="#7DF0E8" />
    </g>
  </svg>
);

/**
 * Moroccan grand-taxi emblem: a deep-red disc, the emerald pentagram of the
 * Moroccan flag drawn around it, and a crisp white centre carrying a taxi car.
 */
export default function Logo({ size = 64, className = '' }) {
  const cx = 50
  const cy = 50
  const outer = 45
  const points = []
  for (let i = 0; i < 5; i += 1) {
    const angle = (-90 + i * 144) * (Math.PI / 180)
    points.push(`${(cx + outer * Math.cos(angle)).toFixed(2)},${(cy + outer * Math.sin(angle)).toFixed(2)}`)
  }

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Dalil Grand Taxi Maroc"
    >
      <defs>
        <linearGradient id="tm-disc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d83136" />
          <stop offset="100%" stopColor="#a51c25" />
        </linearGradient>
      </defs>

      {/* deep red field */}
      <circle cx="50" cy="50" r="49" fill="url(#tm-disc)" />

      {/* emerald pentagram, interlaced */}
      <polygon
        points={points.join(' ')}
        fill="none"
        stroke="#0e7a43"
        strokeWidth="3.4"
        strokeLinejoin="miter"
        opacity="0.95"
      />
      <polygon points={points.join(' ')} fill="none" stroke="#006233" strokeWidth="1.2" strokeLinejoin="miter" />

      {/* crisp white disc carrying the taxi */}
      <circle cx="50" cy="50" r="24.5" fill="#fdfcf9" />
      <circle cx="50" cy="50" r="24.5" fill="none" stroke="#006233" strokeWidth="1.4" />

      {/* taxi car */}
      <g>
        <rect x="45.2" y="39.8" width="9.6" height="3.4" rx="1.2" fill="#006233" />
        <path
          d="M37.6 51.6h24.8l-2.7-5.6a4.2 4.2 0 0 0-3.8-2.4H44.1a4.2 4.2 0 0 0-3.8 2.4z"
          fill="#c1272d"
        />
        <rect x="31.6" y="51" width="36.8" height="8.6" rx="3.2" fill="#c1272d" />
        <rect x="44.6" y="45.2" width="4.6" height="5.2" rx="1" fill="#fdfcf9" opacity="0.92" />
        <rect x="50.8" y="45.2" width="4.6" height="5.2" rx="1" fill="#fdfcf9" opacity="0.92" />
        <circle cx="39.6" cy="60.6" r="3.6" fill="#1f1f1f" />
        <circle cx="60.4" cy="60.6" r="3.6" fill="#1f1f1f" />
        <circle cx="39.6" cy="60.6" r="1.3" fill="#fdfcf9" />
        <circle cx="60.4" cy="60.6" r="1.3" fill="#fdfcf9" />
      </g>
    </svg>
  )
}

export function Wordmark({ size = 40, stacked = false, light = false }) {
  return (
    <div className={`flex items-center gap-3 ${stacked ? 'flex-col text-center' : ''}`}>
      <Logo size={size} />
      <div className={stacked ? '' : 'leading-tight'}>
        <div
          className={`font-display text-[16px] font-extrabold tracking-tight ${light ? 'text-white' : 'text-neutral-900'}`}
        >
          دليل طاكسي كبير المغرب
        </div>
        <div
          className={`font-latin text-[10px] font-semibold uppercase tracking-[0.14em] ${
            light ? 'text-white/65' : 'text-neutral-400'
          }`}
        >
          Dalil Grand Taxi Maroc
        </div>
      </div>
    </div>
  )
}

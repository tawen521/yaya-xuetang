import type { RankInfo } from '../data/heroes'

export function RankCrest({ rank, size = 'md' }: { rank: RankInfo; size?: 'sm' | 'md' | 'lg' }) {
  const isHigh = rank.index >= 4
  const isKing = rank.index >= 6
  return (
    <svg
      className={`rank-crest rank-crest--${size}`}
      viewBox="0 0 88 88"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`crest-bg-${rank.index}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff3c4" />
          <stop offset="45%" stopColor={rank.color} />
          <stop offset="100%" stopColor="#4f3510" />
        </linearGradient>
      </defs>

      {/* Wings */}
      <path
        d="M16 40 L4 28 L12 46 L6 52 L22 54 Z"
        fill={rank.color}
        opacity={isHigh ? 0.95 : 0.7}
      />
      <path
        d="M72 40 L84 28 L76 46 L82 52 L66 54 Z"
        fill={rank.color}
        opacity={isHigh ? 0.95 : 0.7}
      />

      {/* Crown for King */}
      {isKing && (
        <path
          d="M28 20 L34 8 L44 16 L54 8 L60 20 Z"
          fill="#ffd95c"
          stroke="#fff7d6"
          strokeWidth="1.5"
        />
      )}

      {/* Shield */}
      <path
        d="M44 14 L68 24 L64 56 L44 74 L24 56 L20 24 Z"
        fill="#132248"
        stroke={`url(#crest-bg-${rank.index})`}
        strokeWidth="4"
      />
      <path
        d="M44 21 L61 28 L58 53 L44 66 L30 53 L27 28 Z"
        fill={rank.color}
        fillOpacity="0.22"
      />

      {/* Center Star Gem */}
      <polygon
        points="44,28 48.8,38.5 60,40 51.8,47.8 53.8,59 44,53.4 34.2,59 36.2,47.8 28,40 39.2,38.5"
        fill={rank.color}
        stroke="#fff8db"
        strokeWidth="1.8"
      />
    </svg>
  )
}

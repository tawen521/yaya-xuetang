import type { HeroId } from '../types'

export function HeroAvatar({
  heroId,
  mood = 'idle',
  size = 'md',
}: {
  heroId: HeroId
  mood?: 'idle' | 'cheer' | 'attack' | 'think'
  size?: 'sm' | 'md' | 'lg'
}) {
  const mouth =
    mood === 'cheer' || mood === 'attack'
      ? 'M40 65 Q50 77 60 65'
      : mood === 'think'
        ? 'M44 68 Q50 65 56 68'
        : 'M42 66 Q50 73 58 66'

  return (
    <svg
      className={`hero-avatar hero-avatar--${size} hero-avatar--${mood}`}
      viewBox="0 0 110 116"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`aura-${heroId}`} cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={
              heroId === 'yaya'
                ? '#36f1b4'
                : heroId === 'xingchen'
                  ? '#47d7ff'
                  : heroId === 'lingyi'
                    ? '#c68eff'
                    : '#ff9d76'
            }
            stopOpacity="0.55"
          />
          <stop offset="100%" stopColor="#0e1938" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gold-trim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff2b2" />
          <stop offset="50%" stopColor="#f6c146" />
          <stop offset="100%" stopColor="#b97b18" />
        </linearGradient>
      </defs>

      {/* Halo aura */}
      <circle cx="55" cy="58" r="50" fill={`url(#aura-${heroId})`} />
      <ellipse cx="55" cy="107" rx="26" ry="5" fill="rgba(0,0,0,0.3)" />

      {/* Hero-specific back cape / wings / weapon */}
      {heroId === 'yaya' && (
        <g>
          {/* Floating jade sword */}
          <path d="M88 22 L95 14 L98 22 L92 64 L86 64 Z" fill="#dffef2" stroke="url(#gold-trim)" strokeWidth="2" />
          <rect x="81" y="61" width="16" height="5" rx="2" fill="url(#gold-trim)" />
          <rect x="87" y="66" width="4" height="10" rx="2" fill="#236a52" />
          {/* Flowing emerald cape */}
          <path d="M26 70 Q14 86 24 98 L86 98 Q96 86 84 70 Z" fill="#1b7f62" />
          <path d="M32 72 L78 72 L72 95 L38 95 Z" fill="#27b385" />
          {/* Body */}
          <circle cx="55" cy="58" r="30" fill="#5fe09f" stroke="url(#gold-trim)" strokeWidth="2.5" />
          <circle cx="55" cy="59" r="24" fill="#c7fbd7" />
          {/* Sprout crown */}
          <path d="M55 24 C50 10 38 10 36 16 C42 22 48 25 55 30 C62 25 68 22 74 16 C72 10 60 10 55 24Z" fill="#2fe0a6" stroke="url(#gold-trim)" strokeWidth="1.6" />
          <polygon points="55,14 58,21 55,25 52,21" fill="url(#gold-trim)" />
        </g>
      )}

      {heroId === 'xingchen' && (
        <g>
          {/* Starlight staff */}
          <line x1="90" y1="30" x2="90" y2="96" stroke="url(#gold-trim)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="90" cy="24" r="9" fill="#58e1ff" stroke="#fff6cc" strokeWidth="2" />
          <polygon points="90,17 92,22 97,24 92,26 90,31 88,26 83,24 88,22" fill="#ffffff" />
          {/* Royal mage robe */}
          <path d="M26 74 L84 74 L90 99 L20 99 Z" fill="#1e4099" stroke="url(#gold-trim)" strokeWidth="2" />
          <circle cx="55" cy="60" r="28" fill="#ffe6d1" stroke="url(#gold-trim)" strokeWidth="2.5" />
          {/* Wizard hat */}
          <path d="M22 46 Q55 34 88 46 L76 38 L55 8 L34 38 Z" fill="#214ec4" stroke="url(#gold-trim)" strokeWidth="2.2" />
          <path d="M25 45 Q55 36 85 45" fill="none" stroke="url(#gold-trim)" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="55,20 57.5,26 64,26 59,30 61,36 55,32 49,36 51,30 46,26 52.5,26" fill="#ffd966" />
        </g>
      )}

      {heroId === 'lingyi' && (
        <g>
          {/* Glowing wings */}
          <path d="M26 56 Q6 36 14 22 Q28 30 34 46 Z" fill="#c99bff" stroke="#fff2b2" strokeWidth="1.6" />
          <path d="M84 56 Q104 36 96 22 Q82 30 76 46 Z" fill="#c99bff" stroke="#fff2b2" strokeWidth="1.6" />
          {/* Archer tunic */}
          <path d="M30 76 L80 76 L84 99 L26 99 Z" fill="#5e37a6" stroke="url(#gold-trim)" strokeWidth="2" />
          {/* Face */}
          <circle cx="55" cy="58" r="28" fill="#ffebd8" stroke="url(#gold-trim)" strokeWidth="2.5" />
          {/* Hair & gold circlet */}
          <path d="M27 54 Q30 28 55 28 Q80 28 83 54 Q72 40 55 40 Q38 40 27 54 Z" fill="#4f298f" />
          <path d="M32 42 Q55 34 78 42" fill="none" stroke="url(#gold-trim)" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="55,31 60,39 55,44 50,39" fill="#58e1ff" stroke="#fff" strokeWidth="1.2" />
        </g>
      )}

      {heroId === 'linglu' && (
        <g>
          {/* Auspicious cloud ribbon */}
          <path d="M18 82 Q32 70 55 82 Q78 94 92 80" fill="none" stroke="#ffd88a" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
          {/* Golden antlers */}
          <path d="M40 34 Q32 18 24 14 M34 24 L26 26" fill="none" stroke="url(#gold-trim)" strokeWidth="4" strokeLinecap="round" />
          <path d="M70 34 Q78 18 86 14 M76 24 L84 26" fill="none" stroke="url(#gold-trim)" strokeWidth="4" strokeLinecap="round" />
          {/* Deer ears */}
          <ellipse cx="29" cy="46" rx="9" ry="5" transform="rotate(-24 29 46)" fill="#ff9e7d" stroke="url(#gold-trim)" strokeWidth="1.6" />
          <ellipse cx="81" cy="46" rx="9" ry="5" transform="rotate(24 81 46)" fill="#ff9e7d" stroke="url(#gold-trim)" strokeWidth="1.6" />
          {/* Body */}
          <path d="M32 77 L78 77 L82 99 L28 99 Z" fill="#d95f52" stroke="url(#gold-trim)" strokeWidth="2" />
          {/* Face */}
          <circle cx="55" cy="59" r="28" fill="#ffe9d6" stroke="url(#gold-trim)" strokeWidth="2.5" />
          <circle cx="55" cy="45" r="3" fill="url(#gold-trim)" />
        </g>
      )}

      {/* Expressive eyes + blush + mouth */}
      <circle cx="44" cy="57" r="4.3" fill="#1b243b" />
      <circle cx="66" cy="57" r="4.3" fill="#1b243b" />
      <circle cx="45.6" cy="55.3" r="1.5" fill="#ffffff" />
      <circle cx="67.6" cy="55.3" r="1.5" fill="#ffffff" />
      <ellipse cx="37" cy="64" rx="4.2" ry="2.6" fill="#ff8f8f" opacity="0.65" />
      <ellipse cx="73" cy="64" rx="4.2" ry="2.6" fill="#ff8f8f" opacity="0.65" />
      <path d={mouth} fill="none" stroke="#1b243b" strokeWidth="2.6" strokeLinecap="round" />

      {/* Attack sparkle */}
      {mood === 'attack' && (
        <g>
          <polygon points="94,46 97,53 104,56 97,59 94,66 91,59 84,56 91,53" fill="#ffe67a" />
          <polygon points="18,32 20,37 25,39 20,41 18,46 16,41 11,39 16,37" fill="#63ecff" />
        </g>
      )}
    </svg>
  )
}

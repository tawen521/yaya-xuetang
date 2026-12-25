export function Mascot({ mood = 'happy' }: { mood?: 'happy' | 'cheer' | 'think' }) {
  const mouth = mood === 'cheer' ? 'M38 62 Q50 76 62 62' : mood === 'think' ? 'M42 66 H58' : 'M40 64 Q50 72 60 64'
  return (
    <svg className="mascot" viewBox="0 0 100 110" aria-hidden="true">
      <ellipse cx="50" cy="102" rx="22" ry="5" fill="rgba(40,70,40,0.12)" />
      <path d="M50 18 C50 18 46 8 38 10 C42 18 46 20 50 28 C54 20 58 18 62 10 C54 8 50 18 50 18Z" fill="#3fa36a" />
      <circle cx="50" cy="58" r="32" fill="#7ed08a" />
      <circle cx="50" cy="58" r="26" fill="#b7efb0" />
      <circle cx="40" cy="54" r="4.2" fill="#23402a" />
      <circle cx="60" cy="54" r="4.2" fill="#23402a" />
      <circle cx="41.4" cy="52.6" r="1.3" fill="#fff" />
      <circle cx="61.4" cy="52.6" r="1.3" fill="#fff" />
      <circle cx="34" cy="62" r="3.4" fill="#f4a7a0" opacity="0.8" />
      <circle cx="66" cy="62" r="3.4" fill="#f4a7a0" opacity="0.8" />
      <path d={mouth} fill="none" stroke="#23402a" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

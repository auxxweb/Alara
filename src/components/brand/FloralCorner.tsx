export function FloralCorner({
  className = '',
  tone = 'burgundy',
}: {
  className?: string
  tone?: 'burgundy' | 'gold' | 'ivory'
}) {
  const stroke =
    tone === 'gold' ? '#C9A46A' : tone === 'ivory' ? '#F3E8DC' : '#550F0A'

  return (
    <svg
      className={`pointer-events-none opacity-30 ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden
    >
      <path
        d="M40 160c20-40 50-70 90-90M70 170c10-35 35-60 70-75M30 120c35-15 60-40 75-80"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M120 40c8 12 8 28-2 38s-26 12-38 4c14 2 28-4 36-16 4-8 4-16 4-26z"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M145 70c6 10 4 22-4 30-8 8-20 10-30 4 12 0 22-6 28-16 4-6 4-12 6-18z"
        stroke={stroke}
        strokeWidth="1"
      />
      <circle cx="118" cy="48" r="2" fill={stroke} opacity="0.6" />
    </svg>
  )
}

import { Link } from 'react-router-dom'
import { images } from '@/data/images'

type Props = {
  onNavigate?: () => void
  className?: string
  /** Compact for dense headers; default is fluid across breakpoints */
  compact?: boolean
}

export function BrandLogo({
  onNavigate,
  className = '',
  compact = false,
}: Props) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      className={`relative z-10 inline-flex min-w-0 shrink items-center gap-0 ${className}`}
      aria-label="ALARA home"
    >
      <img
        src={images.logoMark}
        alt=""
        className={
          compact
            ? 'h-10 w-10 shrink-0 rounded-full object-cover sm:h-11 sm:w-11'
            : 'h-10 w-10 shrink-0 rounded-full object-cover sm:h-12 sm:w-12 md:h-14 md:w-14'
        }
        width={56}
        height={56}
        decoding="async"
        fetchPriority="high"
      />
      {/* Crop square wordmark padding; width scales by viewport without raising nav height */}
      <span
        className={
          compact
            ? 'relative -ml-2 inline-flex h-7 w-[5.75rem] items-center overflow-hidden sm:h-8 sm:w-[7.5rem]'
            : 'relative -ml-2.5 inline-flex h-8 w-[6.25rem] items-center overflow-hidden sm:-ml-3 sm:h-9 sm:w-[9rem] md:h-10 md:w-[11.5rem] lg:w-[13rem]'
        }
      >
        <img
          src={images.logoWordmark}
          alt="ALARA"
          className="h-[230%] w-auto max-w-none object-contain sm:h-[240%] md:h-[250%]"
          width={200}
          height={56}
          decoding="async"
          fetchPriority="high"
        />
      </span>
    </Link>
  )
}

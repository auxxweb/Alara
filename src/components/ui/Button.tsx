import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import { trackEvent } from '@/utils/analytics'

type Variant = 'primary' | 'secondary' | 'ghost' | 'gold' | 'ivory'
type Size = 'sm' | 'md' | 'lg'

type Common = {
  children: ReactNode
  variant?: Variant
  size?: Size
  showArrow?: boolean
  className?: string
  trackName?: string
}

const variants: Record<Variant, string> = {
  primary:
    'bg-burgundy text-ivory hover:bg-burgundy-deep border border-burgundy',
  secondary:
    'bg-transparent text-burgundy border border-burgundy/40 hover:border-burgundy hover:bg-burgundy/5',
  ghost: 'bg-transparent text-ivory border border-ivory/40 hover:bg-ivory/10',
  gold: 'bg-champagne text-burgundy-deep border border-champagne hover:bg-gold',
  ivory: 'bg-ivory text-burgundy border border-ivory hover:bg-cream',
}

const sizes: Record<Size, string> = {
  sm: 'min-h-10 px-4 py-2 text-[11px] tracking-[0.12em] sm:text-xs sm:tracking-[0.14em]',
  md: 'min-h-11 px-5 py-3 text-[11px] tracking-[0.12em] sm:px-6 sm:text-xs sm:tracking-[0.16em]',
  lg: 'min-h-12 px-5 py-3.5 text-xs tracking-[0.12em] sm:px-8 sm:text-sm sm:tracking-[0.18em]',
}

function baseClass(variant: Variant, size: Size, className?: string) {
  return [
    'inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium uppercase transition-all duration-300',
    'hover:-translate-y-0.5 active:translate-y-0 text-center',
    variants[variant],
    sizes[size],
    className ?? '',
  ].join(' ')
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  showArrow,
  className,
  trackName,
  onClick,
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={baseClass(variant, size, className)}
      onClick={(e) => {
        if (trackName) trackEvent(trackName)
        onClick?.(e)
      }}
      {...props}
    >
      <span className="inline-flex items-center gap-2">{children}</span>
      {showArrow ? <ArrowUpRight className="h-4 w-4" aria-hidden /> : null}
    </button>
  )
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  size = 'md',
  showArrow,
  className,
  trackName,
  external,
  ...rest
}: Common & {
  to: string
  external?: boolean
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'children' | 'className' | 'onClick'
>) {
  const cls = baseClass(variant, size, className)
  const onClick = () => {
    if (trackName) trackEvent(trackName)
  }

  if (external) {
    return (
      <a
        href={to}
        className={cls}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        {...rest}
      >
        <span className="inline-flex items-center gap-2">{children}</span>
        {showArrow ? <ArrowUpRight className="h-4 w-4" aria-hidden /> : null}
      </a>
    )
  }

  return (
    <Link to={to} className={cls} onClick={onClick} {...rest}>
      <span className="inline-flex items-center gap-2">{children}</span>
      {showArrow ? <ArrowUpRight className="h-4 w-4" aria-hidden /> : null}
    </Link>
  )
}

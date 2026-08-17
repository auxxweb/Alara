type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light,
  className = '',
}: Props) {
  return (
    <div
      className={[
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl',
        className,
      ].join(' ')}
    >
      {eyebrow ? (
        <p
          className={[
            'mb-4 text-[11px] uppercase editorial-tracking font-medium',
            light ? 'text-champagne' : 'text-burgundy/70',
          ].join(' ')}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={[
          'heading-section text-balance',
          light ? 'text-ivory' : 'text-burgundy-deep',
        ].join(' ')}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={[
            'mt-4 text-sm leading-relaxed max-w-2xl sm:mt-5 sm:text-base md:text-lg',
            align === 'center' ? 'mx-auto' : '',
            light ? 'text-ivory/75' : 'text-ink/70',
          ].join(' ')}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

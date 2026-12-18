import { images } from '@/data/images'

type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  backgroundImage?: string
  /** Set when the image is content (e.g. a featured photo), not decoration */
  backgroundAlt?: string
  className?: string
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  backgroundImage = images.salon.brandedWall,
  backgroundAlt = '',
  className = '',
}: Props) {
  return (
    <section
      className={[
        'relative isolate flex min-h-[52dvh] items-end overflow-hidden grain sm:min-h-[56dvh] md:min-h-[60vh] md:items-center',
        className,
      ].join(' ')}
    >
      <img
        src={backgroundImage}
        alt={backgroundAlt}
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden={backgroundAlt ? undefined : true}
      />
      {/* Darker scrim so title + description stay readable over bright photos */}
      <div
        className="absolute inset-0 bg-burgundy-deep/55"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-burgundy-deep/90 via-burgundy-deep/75 to-burgundy-deep/88"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-burgundy-deep/50 via-transparent to-burgundy-deep/35"
        aria-hidden
      />
      <div className="relative section-pad w-full max-w-5xl pb-12 pt-28 sm:pb-16 sm:pt-32 md:pb-20 md:pt-40">
        {eyebrow ? (
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-champagne sm:mb-4 sm:text-[11px] sm:tracking-[0.22em]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="heading-page text-balance text-ivory drop-shadow-sm">{title}</h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/95 sm:mt-5 sm:text-base md:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  )
}

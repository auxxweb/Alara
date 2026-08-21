import { useEffect, useRef, useState } from 'react'

type Props = {
  youtubeId: string
  title: string
  className?: string
  /** Autoplay starts muted (required by browsers). */
  autoplay?: boolean
}

/**
 * Portrait YouTube Shorts embed — loads iframe only when scrolled into view.
 */
export function YoutubeEmbed({
  youtubeId,
  title,
  className = '',
  autoplay = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px 0px', threshold: 0.05 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    mute: '1',
    playsinline: '1',
    controls: '1',
    rel: '0',
    modestbranding: '1',
    loop: '1',
    playlist: youtubeId,
  })
  const src = `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`

  return (
    <div
      ref={ref}
      className={[
        'relative mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-champagne/50 bg-burgundy-deep shadow-[0_20px_50px_-28px_rgba(41,13,14,0.55)]',
        className,
      ].join(' ')}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent" />
      <div className="aspect-[9/16] w-full bg-burgundy-deep">
        {active ? (
          <iframe
            src={src}
            title={title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center text-[11px] uppercase tracking-[0.16em] text-ivory/45">
            Loading film…
          </div>
        )}
      </div>
      <p className="border-t border-champagne/20 bg-burgundy-deep px-4 py-2.5 text-center text-[10px] uppercase tracking-[0.16em] text-ivory/55">
        Sound off · tap to unmute
      </p>
    </div>
  )
}

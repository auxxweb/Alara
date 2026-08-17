import { useCallback, useEffect, useRef, type TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export type LightboxImage = {
  src: string
  alt: string
}

type Props = {
  images: LightboxImage[]
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

export function Lightbox({ images, index, onClose, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)

  const open = index !== null && images.length > 0
  const current = open ? images[index] : null
  const hasMany = images.length > 1

  const go = useCallback(
    (dir: -1 | 1) => {
      if (index === null || images.length < 2) return
      onChange((index + dir + images.length) % images.length)
    },
    [index, images.length, onChange],
  )

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, go, onClose])

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null
  }

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStartX.current
    const end = e.changedTouches[0]?.clientX
    touchStartX.current = null
    if (start == null || end == null) return
    const dx = end - start
    if (dx > 50) go(-1)
    if (dx < -50) go(1)
  }

  if (!open || !current) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-burgundy-deep/92"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close lightbox"
        onClick={onClose}
      />

      <button
        ref={closeRef}
        type="button"
        className="absolute right-4 top-4 z-10 rounded-md p-2 text-ivory hover:bg-ivory/10 md:right-6 md:top-6"
        aria-label="Close"
        onClick={onClose}
      >
        <X className="h-6 w-6" />
      </button>

      {hasMany ? (
        <button
          type="button"
          className="absolute left-2 z-10 rounded-md p-2 text-ivory hover:bg-ivory/10 md:left-6"
          aria-label="Previous image"
          onClick={() => go(-1)}
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
      ) : null}

      {hasMany ? (
        <button
          type="button"
          className="absolute right-2 z-10 rounded-md p-2 text-ivory hover:bg-ivory/10 md:right-6"
          aria-label="Next image"
          onClick={() => go(1)}
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      ) : null}

      <figure className="relative z-10 mx-12 flex max-h-[88vh] max-w-5xl flex-col items-center">
        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[80vh] w-auto max-w-full object-contain"
        />
        <figcaption className="mt-4 text-center text-sm text-ivory/70">
          {current.alt}
          {hasMany && index !== null ? (
            <span className="ml-3 text-[11px] uppercase tracking-[0.16em] text-champagne">
              {index + 1} / {images.length}
            </span>
          ) : null}
        </figcaption>
      </figure>
    </div>,
    document.body,
  )
}

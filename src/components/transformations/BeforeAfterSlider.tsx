import { useCallback, useId, useRef, useState, type PointerEvent, type KeyboardEvent } from 'react'

type Props = {
  before: string
  after: string
  altBefore: string
  altAfter: string
  className?: string
}

export function BeforeAfterSlider({
  before,
  after,
  altBefore,
  altAfter,
  className = '',
}: Props) {
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const labelId = useId()

  const setFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }, [])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    setFromClientX(e.clientX)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging && e.buttons === 0) return
    setFromClientX(e.clientX)
  }

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.releasePointerCapture(e.pointerId)
    setDragging(false)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPosition((p) => Math.max(0, p - step))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPosition((p) => Math.min(100, p + step))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPosition(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPosition(100)
    }
  }

  return (
    <figure className={['space-y-3', className].join(' ')}>
      <div
        ref={frameRef}
        className="relative mx-auto aspect-[9/16] w-full max-w-md cursor-ew-resize touch-none overflow-hidden rounded-md bg-burgundy-deep select-none sm:aspect-[3/4] sm:max-w-lg"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <img
          src={after}
          alt={altAfter}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <img
          src={before}
          alt={altBefore}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-champagne"
          style={{ left: `${position}%` }}
        />

        <div
          role="slider"
          tabIndex={0}
          aria-labelledby={labelId}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)} percent before`}
          className="absolute top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne bg-cream text-burgundy shadow-lg outline-none"
          style={{ left: `${position}%` }}
          onKeyDown={onKeyDown}
        >
          <span className="sr-only">Reveal transformation</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
            <path
              d="M8 7 4 12l4 5M16 7l4 5-4 5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-burgundy-deep/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-sm bg-burgundy-deep/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory">
          After
        </span>
      </div>
      <figcaption
        id={labelId}
        className="text-center text-[11px] uppercase tracking-[0.18em] text-burgundy/70"
      >
        Drag to reveal the transformation
      </figcaption>
    </figure>
  )
}

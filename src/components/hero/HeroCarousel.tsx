import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { images } from '@/data/images'
import { useReducedMotion } from '@/hooks/useMedia'

const INTERVAL_MS = 5500

type Props = {
  className?: string
}

export function HeroCarousel({ className = '' }: Props) {
  const slides = images.heroCarousel
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || slides.length < 2) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [reduced, slides.length])

  const go = (dir: -1 | 1) => {
    setIndex((i) => (i + dir + slides.length) % slides.length)
  }

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={[
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out',
            i === index ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
          style={
            i === index && !reduced
              ? { animation: 'heroZoom 8s ease-out forwards' }
              : undefined
          }
          fetchPriority={i === 0 ? 'high' : 'low'}
          loading={i === 0 ? 'eager' : 'lazy'}
          aria-hidden={i !== index}
        />
      ))}

      <div className="absolute bottom-[5.5rem] left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 sm:bottom-10 lg:bottom-12">
        <button
          type="button"
          onClick={() => go(-1)}
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-ivory/30 bg-burgundy-deep/40 text-ivory backdrop-blur-sm transition hover:bg-burgundy-deep/70 md:inline-flex"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-2" role="tablist" aria-label="Hero slides">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={[
                'h-1.5 rounded-full transition-all',
                i === index
                  ? 'w-8 bg-champagne'
                  : 'w-1.5 bg-ivory/40 hover:bg-ivory/70',
              ].join(' ')}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          className="hidden h-9 w-9 items-center justify-center rounded-full border border-ivory/30 bg-burgundy-deep/40 text-ivory backdrop-blur-sm transition hover:bg-burgundy-deep/70 md:inline-flex"
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <style>{`
        @keyframes heroZoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.12); }
        }
      `}</style>
    </div>
  )
}

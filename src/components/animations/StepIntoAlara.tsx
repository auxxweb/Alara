import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { images } from '@/data/images'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { useReducedMotion } from '@/hooks/useMedia'

gsap.registerPlugin(ScrollTrigger)

export function StepIntoAlara() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !ref.current) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 70%',
            end: 'center center',
            scrub: 1,
          },
        })
        .fromTo(
          ref.current,
          { backgroundColor: '#FAF6F0' },
          { backgroundColor: '#290D0E', ease: 'none' },
          0,
        )
        .fromTo(
          '[data-step-logo]',
          { rotate: -6, scale: 0.92 },
          { rotate: 6, scale: 1.04, ease: 'none' },
          0,
        )
        .fromTo(
          '[data-step-line1]',
          { color: '#290D0E', opacity: 0.4, y: 30 },
          { color: '#F3E8DC', opacity: 1, y: 0, ease: 'none' },
          0,
        )
        .fromTo(
          '[data-step-line2]',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, ease: 'none' },
          0.15,
        )
    }, ref)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-cream py-28 md:py-40 section-pad"
    >
      <FloralCorner className="absolute left-8 top-16 h-48 w-48" tone="gold" />
      <FloralCorner
        className="absolute bottom-10 right-8 h-48 w-48 rotate-180"
        tone="gold"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <div
          data-step-logo
          className="mb-10 flex h-36 w-36 items-center justify-center rounded-full border border-champagne/40 bg-ivory p-3 shadow-lg md:h-44 md:w-44"
        >
          <img
            src={images.logoMark}
            alt="ALARA emblem"
            className="h-full w-full rounded-full object-cover"
            loading="lazy"
          />
        </div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-champagne">
          Step into ALARA
        </p>
        <h2
          data-step-line1
          className="mt-5 font-serif text-4xl text-burgundy-deep md:text-6xl lg:text-7xl"
        >
          More than a salon.
        </h2>
        <p
          data-step-line2
          className="mt-4 font-serif text-3xl italic text-champagne md:text-5xl"
        >
          An experience.
        </p>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { images } from '@/data/images'
import { useReducedMotion } from '@/hooks/useMedia'

const SESSION_KEY = 'alara_loader_seen'
const DURATION_MS = 850

export function PageLoader() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!visible) return
    const ms = reduced ? 180 : DURATION_MS
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        /* private mode */
      }
      setVisible(false)
    }, ms)
    return () => window.clearTimeout(timer)
  }, [visible, reduced])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-cream"
      role="status"
      aria-live="polite"
      aria-label="Loading ALARA"
    >
      <div className="flex flex-col items-center gap-6 px-8">
        <img
          src={images.logoMark}
          alt="ALARA"
          className="h-16 w-16 rounded-full object-cover md:h-20 md:w-20"
          width={80}
          height={80}
        />
        <div className="h-px w-40 overflow-hidden bg-burgundy/10">
          <motion.span
            className="block h-full w-full origin-left bg-gradient-to-r from-champagne to-gold"
            initial={reduced ? false : { scaleX: 0, opacity: 0.4 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { WhatsAppIcon } from '@/components/brand/WhatsAppIcon'
import { useEnquiry } from '@/context/EnquiryContext'
import { ButtonLink } from '@/components/ui/Button'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'
import { trackEvent } from '@/utils/analytics'
import { useIsMobile } from '@/hooks/useMedia'

const STORAGE_KEY = 'alara_promo_last_closed'
/** Delay before showing (and re-showing) the promo popup */
const PROMO_DELAY_MS = 90_000 // 1.5 minutes

export function PromoPopup() {
  const { isPromoOpen, openPromo, closePromo, isOpen: enquiryOpen } =
    useEnquiry()
  const isMobile = useIsMobile()
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    const schedule = () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        if (enquiryOpen) {
          schedule()
          return
        }
        openPromo()
        trackEvent('promo_popup_shown')
      }, PROMO_DELAY_MS)
    }
    schedule()
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [openPromo, enquiryOpen])

  const handleClose = () => {
    sessionStorage.setItem(STORAGE_KEY, String(Date.now()))
    closePromo()
    trackEvent('promo_popup_closed')
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      if (!enquiryOpen) openPromo()
    }, PROMO_DELAY_MS)
  }

  if (!isPromoOpen || enquiryOpen) return null

  const panel = (
    <div className="relative rounded-t-2xl border border-burgundy/10 bg-cream p-6 shadow-2xl md:rounded-xl md:p-8">
      <button
        type="button"
        onClick={handleClose}
        className="absolute right-3 top-3 rounded-md p-2 text-burgundy hover:bg-burgundy/5"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>
      <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">
        ALARA
      </p>
      <h3 className="mt-2 font-serif text-3xl leading-tight text-burgundy-deep">
        Your Next Beauty Experience Awaits
      </h3>
      <p className="mt-3 text-sm text-ink/70">
        Have a service in mind? Let ALARA help you choose.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <ButtonLink
          to={createWhatsAppLink(defaultWhatsAppMessages.book)}
          external
          trackName="promo_whatsapp"
          className="flex-1 text-ivory"
          aria-label="Message ALARA on WhatsApp"
        >
          <WhatsAppIcon className="h-7 w-auto max-w-[10rem]" />
        </ButtonLink>
        <Link
          to="/offers"
          onClick={handleClose}
          className="inline-flex flex-1 items-center justify-center rounded-md border border-burgundy/40 px-6 py-3 text-xs uppercase tracking-[0.16em] text-burgundy transition hover:bg-burgundy/5"
        >
          EXPLORE OFFERS
        </Link>
      </div>
    </div>
  )

  if (isMobile) {
    return (
      <div className="fixed inset-x-0 bottom-0 z-[70] p-3 pb-[calc(env(safe-area-inset-bottom)+5.5rem)]">
        {panel}
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
      <button
        type="button"
        className="absolute inset-0 bg-burgundy-deep/40"
        aria-label="Close promotional popup"
        onClick={handleClose}
      />
      <div className="relative z-10 w-full max-w-md">{panel}</div>
    </div>
  )
}

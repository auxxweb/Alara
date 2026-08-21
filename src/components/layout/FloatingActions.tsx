import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Phone, Share2, Sparkles } from 'lucide-react'
import { ShareModal } from '@/components/share/ShareModal'
import { contact } from '@/data/contact'
import { useEnquiry } from '@/context/EnquiryContext'
import { useIsMobile } from '@/hooks/useMedia'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'
import { trackEvent } from '@/utils/analytics'

const whatsappHref = createWhatsAppLink(defaultWhatsAppMessages.book)
const callHref = `tel:${contact.phoneTel}`

export function FloatingActions() {
  const isCompact = useIsMobile()
  const { openEnquiry } = useEnquiry()
  const [shareOpen, setShareOpen] = useState(false)

  const openShare = () => {
    trackEvent('floating_share')
    setShareOpen(true)
  }

  return (
    <>
      {/* Phone + tablet bottom bar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-ivory/10 bg-burgundy-deep pb-[env(safe-area-inset-bottom)] print:hidden lg:hidden"
        aria-label="Quick actions"
        aria-hidden={!isCompact}
      >
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center justify-center border-r border-ivory/10 px-1 text-ivory"
          onClick={() => trackEvent('floating_whatsapp')}
          tabIndex={isCompact ? 0 : -1}
          aria-label="Message ALARA on WhatsApp"
        >
          <WhatsAppMark className="h-5 w-5" />
        </a>
        <a
          href={callHref}
          className="flex min-h-14 flex-col items-center justify-center gap-0.5 border-r border-ivory/10 px-1 text-[9px] font-medium uppercase tracking-[0.1em] text-ivory sm:text-[10px] sm:tracking-[0.14em]"
          onClick={() => trackEvent('floating_call')}
          tabIndex={isCompact ? 0 : -1}
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden />
          Call
        </a>
        <button
          type="button"
          className="flex min-h-14 flex-col items-center justify-center gap-0.5 border-r border-ivory/10 px-1 text-[9px] font-medium uppercase tracking-[0.1em] text-ivory sm:text-[10px] sm:tracking-[0.14em]"
          onClick={openShare}
          tabIndex={isCompact ? 0 : -1}
          aria-label="Share this page"
        >
          <Share2 className="h-4 w-4 shrink-0" aria-hidden />
          Share
        </button>
        <button
          type="button"
          className="flex min-h-14 items-center justify-center bg-champagne px-1 text-[9px] font-medium uppercase tracking-[0.1em] text-burgundy-deep sm:text-[10px] sm:tracking-[0.14em]"
          onClick={() => {
            trackEvent('floating_book')
            openEnquiry()
          }}
          tabIndex={isCompact ? 0 : -1}
        >
          Book
        </button>
      </nav>

      {/* Laptop / desktop side rail */}
      <nav
        className="fixed right-3 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-2 print:hidden lg:flex xl:right-5"
        aria-label="Quick actions"
        aria-hidden={isCompact}
      >
        <RailLink
          href={whatsappHref}
          label="WhatsApp"
          eventName="floating_whatsapp"
          external
        >
          <WhatsAppMark className="h-4 w-4" />
        </RailLink>
        <RailLink href={callHref} label="Call" eventName="floating_call">
          <Phone className="h-4 w-4" aria-hidden />
        </RailLink>
        <RailButton label="Share" onClick={openShare}>
          <Share2 className="h-4 w-4" aria-hidden />
        </RailButton>
        <RailLink to="/offers" label="Offers" eventName="floating_offers">
          <Sparkles className="h-4 w-4" aria-hidden />
        </RailLink>
        <RailLink
          href={contact.links.brochure}
          label="Brochure"
          eventName="floating_brochure"
          download="ALARA-Brochure.pdf"
        >
          <FileText className="h-4 w-4" aria-hidden />
        </RailLink>
      </nav>

      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  )
}

function RailButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className="group relative flex h-11 w-11 items-center justify-center rounded-md border border-burgundy/15 bg-cream text-burgundy shadow-md transition hover:border-champagne hover:bg-burgundy hover:text-ivory"
      aria-label={label}
      onClick={onClick}
    >
      {children}
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-burgundy-deep px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-ivory opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
        {label}
      </span>
    </button>
  )
}

function RailLink({
  href,
  to,
  label,
  eventName,
  external,
  download,
  children,
}: {
  href?: string
  to?: string
  label: string
  eventName: string
  external?: boolean
  download?: string | boolean
  children: ReactNode
}) {
  const className =
    'group relative flex h-11 w-11 items-center justify-center rounded-md border border-burgundy/15 bg-cream text-burgundy shadow-md transition hover:border-champagne hover:bg-burgundy hover:text-ivory'

  const inner = (
    <>
      {children}
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-burgundy-deep px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-ivory opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
        {label}
      </span>
    </>
  )

  const onClick = () => trackEvent(eventName)

  if (to) {
    return (
      <Link to={to} className={className} aria-label={label} onClick={onClick}>
        {inner}
      </Link>
    )
  }

  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      onClick={onClick}
      {...(download
        ? { download: download === true ? undefined : download }
        : {})}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {inner}
    </a>
  )
}

function WhatsAppMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 fill-current ${className}`} aria-hidden>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01zM12.04 20.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22z" />
    </svg>
  )
}

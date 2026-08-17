import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Check,
  Copy,
  Download,
  Link2,
  QrCode,
  Share2,
} from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { contact } from '@/data/contact'
import { trackEvent } from '@/utils/analytics'
import {
  createBrandedQrCardDataUrl,
  createLogoQrDataUrl,
  downloadDataUrl,
} from '@/utils/qrBranded'

type View = 'menu' | 'social' | 'qr'

type Props = {
  open: boolean
  onClose: () => void
}

export function ShareModal({ open, onClose }: Props) {
  const location = useLocation()
  const [view, setView] = useState<View>('menu')
  const [copied, setCopied] = useState(false)
  const [qrPreview, setQrPreview] = useState<string | null>(null)
  const [qrBusy, setQrBusy] = useState(false)
  const [qrError, setQrError] = useState<string | null>(null)

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `${contact.shortName}${location.pathname}`

  useEffect(() => {
    if (!open) {
      setView('menu')
      setCopied(false)
      setQrPreview(null)
      setQrError(null)
    }
  }, [open])

  useEffect(() => {
    if (!open || view !== 'qr') return
    let cancelled = false
    setQrBusy(true)
    setQrError(null)
    createLogoQrDataUrl(window.location.href)
      .then((url) => {
        if (!cancelled) setQrPreview(url)
      })
      .catch(() => {
        if (!cancelled) setQrError('Could not generate QR code. Please try again.')
      })
      .finally(() => {
        if (!cancelled) setQrBusy(false)
      })
    return () => {
      cancelled = true
    }
  }, [open, view, location.pathname, location.search])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      trackEvent('share_copy_link')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const shareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          text: contact.tagline,
          url: window.location.href,
        })
        trackEvent('share_native')
        return
      } catch {
        // fall through to social panel
      }
    }
    setView('social')
  }

  const openSocial = (network: 'whatsapp' | 'facebook' | 'x' | 'telegram') => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent(`${document.title} — ${contact.tagline}`)
    const hrefs = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      telegram: `https://t.me/share/url?url=${url}&text=${text}`,
    }
    trackEvent('share_social', { network })
    window.open(hrefs[network], '_blank', 'noopener,noreferrer')
  }

  const downloadCard = async () => {
    setQrBusy(true)
    try {
      const card = await createBrandedQrCardDataUrl(window.location.href)
      downloadDataUrl(card, `alara-share-${Date.now()}.png`)
      trackEvent('share_qr_download')
    } catch {
      setQrError('Download failed. Please try again.')
    } finally {
      setQrBusy(false)
    }
  }

  const title =
    view === 'qr'
      ? 'QR code'
      : view === 'social'
        ? 'Share on social'
        : 'Share this page'

  return (
    <Modal open={open} onClose={onClose} title={title}>
      {view === 'menu' ? (
        <div className="space-y-3">
          <p className="text-sm text-ink/65">
            Share ALARA with a friend — copy the link, post on social, or scan
            a branded QR for this page.
          </p>
          <OptionButton
            icon={copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
            label={copied ? 'Link copied' : 'Copy link'}
            onClick={copyLink}
          />
          <OptionButton
            icon={<Share2 className="h-5 w-5" />}
            label="Share on social"
            onClick={shareNative}
          />
          <OptionButton
            icon={<QrCode className="h-5 w-5" />}
            label="QR code"
            onClick={() => {
              trackEvent('share_qr_open')
              setView('qr')
            }}
          />
        </div>
      ) : null}

      {view === 'social' ? (
        <div className="space-y-3">
          <button
            type="button"
            className="text-[11px] uppercase tracking-[0.14em] text-burgundy/60 hover:text-burgundy"
            onClick={() => setView('menu')}
          >
            ← Back
          </button>
          <OptionButton
            icon={<WhatsAppGlyph />}
            label="WhatsApp"
            onClick={() => openSocial('whatsapp')}
          />
          <OptionButton
            icon={<FacebookGlyph />}
            label="Facebook"
            onClick={() => openSocial('facebook')}
          />
          <OptionButton
            icon={<span className="text-sm font-semibold">𝕏</span>}
            label="X / Twitter"
            onClick={() => openSocial('x')}
          />
          <OptionButton
            icon={<Link2 className="h-5 w-5" />}
            label="Telegram"
            onClick={() => openSocial('telegram')}
          />
        </div>
      ) : null}

      {view === 'qr' ? (
        <div className="space-y-4">
          <button
            type="button"
            className="text-[11px] uppercase tracking-[0.14em] text-burgundy/60 hover:text-burgundy"
            onClick={() => setView('menu')}
          >
            ← Back
          </button>
          <p className="text-sm text-ink/65">
            Scan to open this page. The ALARA mark sits at the centre of the
            code.
          </p>
          <div className="flex justify-center rounded-lg border border-burgundy/10 bg-ivory p-4">
            {qrBusy && !qrPreview ? (
              <p className="py-16 text-sm text-ink/50">Generating…</p>
            ) : qrError ? (
              <p className="py-8 text-sm text-burgundy">{qrError}</p>
            ) : qrPreview ? (
              <img
                src={qrPreview}
                alt="QR code for this ALARA page"
                className="h-56 w-56 object-contain sm:h-64 sm:w-64"
              />
            ) : null}
          </div>
          <p className="break-all text-center text-[11px] text-ink/45">{pageUrl}</p>
          <Button
            className="w-full"
            onClick={downloadCard}
            disabled={qrBusy}
            trackName="share_qr_download_click"
          >
            <Download className="h-4 w-4" />
            Download branded QR card
          </Button>
        </div>
      ) : null}
    </Modal>
  )
}

function OptionButton({
  icon,
  label,
  onClick,
}: {
  icon: ReactNode
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-lg border border-burgundy/15 bg-ivory px-4 py-3.5 text-left text-sm text-burgundy-deep transition hover:border-champagne hover:bg-cream"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-burgundy/5 text-burgundy">
        {icon}
      </span>
      <span className="font-medium uppercase tracking-[0.12em]">{label}</span>
    </button>
  )
}

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01zM12.04 20.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22z" />
    </svg>
  )
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
    </svg>
  )
}

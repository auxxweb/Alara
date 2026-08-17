import { images } from '@/data/images'

type Props = {
  className?: string
  /** `light` = white mark (dark buttons). `dark` = black mark (light buttons). */
  tone?: 'light' | 'dark'
}

/** Official WhatsApp icon + wordmark from brand assets. */
export function WhatsAppIcon({ className = 'h-6 w-auto', tone = 'light' }: Props) {
  return (
    <img
      src={images.whatsapp}
      alt=""
      aria-hidden
      className={[
        'inline-block object-contain',
        tone === 'dark' ? 'brightness-0' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}

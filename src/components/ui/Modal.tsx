import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { createPortal } from 'react-dom'

type Props = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  size?: 'md' | 'lg'
}

export function Modal({ open, onClose, title, children, size = 'md' }: Props) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    panelRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end md:items-center justify-center p-0 md:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-burgundy-deep/55 backdrop-blur-[2px]"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={[
          'relative z-10 w-full bg-cream shadow-2xl outline-none',
          'max-h-[92vh] overflow-y-auto rounded-t-2xl md:rounded-xl',
          size === 'lg' ? 'md:max-w-2xl' : 'md:max-w-lg',
        ].join(' ')}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-burgundy/10 bg-cream/95 px-5 py-4 backdrop-blur">
          <h2 id={titleId} className="font-serif text-2xl text-burgundy-deep">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-burgundy hover:bg-burgundy/5"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5 md:p-6">{children}</div>
      </div>
    </div>,
    document.body,
  )
}

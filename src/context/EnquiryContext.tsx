import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type EnquiryDefaults = {
  service?: string
  message?: string
  offerId?: string
}

type EnquiryContextValue = {
  isOpen: boolean
  defaults: EnquiryDefaults
  openEnquiry: (defaults?: EnquiryDefaults) => void
  closeEnquiry: () => void
  isPromoOpen: boolean
  openPromo: () => void
  closePromo: () => void
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null)

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isPromoOpen, setIsPromoOpen] = useState(false)
  const [defaults, setDefaults] = useState<EnquiryDefaults>({})

  const openEnquiry = useCallback((next?: EnquiryDefaults) => {
    setDefaults(next ?? {})
    setIsPromoOpen(false)
    setIsOpen(true)
  }, [])

  const closeEnquiry = useCallback(() => setIsOpen(false), [])

  const openPromo = useCallback(() => {
    setIsOpen((open) => {
      if (open) return open
      setIsPromoOpen(true)
      return open
    })
  }, [])

  const closePromo = useCallback(() => setIsPromoOpen(false), [])

  const value = useMemo(
    () => ({
      isOpen,
      defaults,
      openEnquiry,
      closeEnquiry,
      isPromoOpen,
      openPromo,
      closePromo,
    }),
    [isOpen, defaults, openEnquiry, closeEnquiry, isPromoOpen, openPromo, closePromo],
  )

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  )
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error('useEnquiry must be used within EnquiryProvider')
  return ctx
}

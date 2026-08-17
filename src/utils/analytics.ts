type TrackPayload = Record<string, string | number | boolean | undefined>

export function trackEvent(eventName: string, payload: TrackPayload = {}) {
  if (typeof window === 'undefined') return

  // Analytics-ready hook — wire GA / Meta when IDs are configured
  const detail = { eventName, ...payload, timestamp: Date.now() }
  window.dispatchEvent(new CustomEvent('alara:track', { detail }))

  if (import.meta.env.DEV) {
    console.debug('[ALARA track]', detail)
  }

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID
  if (gaId && 'gtag' in window) {
    // @ts-expect-error optional global
    window.gtag?.('event', eventName, payload)
  }

  const pixelId = import.meta.env.VITE_META_PIXEL_ID
  if (pixelId && 'fbq' in window) {
    // @ts-expect-error optional global
    window.fbq?.('trackCustom', eventName, payload)
  }
}

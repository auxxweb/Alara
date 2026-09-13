type TrackPayload = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

let analyticsBootstrapped = false

/** Load GA4 / Meta Pixel only when measurement IDs are configured (never invent IDs). */
export function initAnalytics() {
  if (typeof window === 'undefined' || analyticsBootstrapped) return
  analyticsBootstrapped = true

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
  if (gaId) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`
    document.head.appendChild(script)
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
    window.gtag('js', new Date())
    window.gtag('config', gaId, {
      anonymize_ip: true,
      send_page_view: false,
    })
  }

  const pixelId = import.meta.env.VITE_META_PIXEL_ID?.trim()
  if (pixelId) {
    type FbqStub = ((...args: unknown[]) => void) & {
      callMethod?: (...a: unknown[]) => void
      queue: unknown[]
      loaded: boolean
      version: string
      push: (...args: unknown[]) => void
    }
    const stub = ((...args: unknown[]) => {
      if (stub.callMethod) stub.callMethod(...args)
      else stub.queue.push(args)
    }) as FbqStub
    stub.queue = []
    stub.loaded = true
    stub.version = '2.0'
    stub.push = stub
    window.fbq = stub
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)
    window.fbq('init', pixelId)
  }
}

function withPageContext(payload: TrackPayload): TrackPayload {
  if (typeof window === 'undefined') return payload
  return {
    page_path: window.location.pathname,
    page_location: window.location.href,
    page_title: document.title,
    ...payload,
  }
}

/** SPA route change — call from router when path changes. */
export function trackPageView(path?: string) {
  if (typeof window === 'undefined') return
  const page_path = path || window.location.pathname
  const payload = withPageContext({ page_path })

  window.dispatchEvent(
    new CustomEvent('alara:track', {
      detail: { eventName: 'page_view', ...payload, timestamp: Date.now() },
    }),
  )

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
  if (gaId && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path,
      page_location: window.location.href,
      page_title: document.title,
    })
  }

  const pixelId = import.meta.env.VITE_META_PIXEL_ID?.trim()
  if (pixelId && typeof window.fbq === 'function') {
    window.fbq('track', 'PageView')
  }
}

export function trackEvent(eventName: string, payload: TrackPayload = {}) {
  if (typeof window === 'undefined') return

  const enriched = withPageContext(payload)
  const detail = { eventName, ...enriched, timestamp: Date.now() }
  window.dispatchEvent(new CustomEvent('alara:track', { detail }))

  if (import.meta.env.DEV) {
    console.debug('[ALARA track]', detail)
  }

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID
  if (gaId && typeof window.gtag === 'function') {
    window.gtag('event', eventName, enriched)
  }

  const pixelId = import.meta.env.VITE_META_PIXEL_ID
  if (pixelId && typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, enriched)
  }
}

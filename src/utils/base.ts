/**
 * Path helpers for custom domain (alarasalon.com) and optional /Alara project Pages.
 * Asset URLs are always root-absolute (`/images/...`) so nested routes never break logos.
 */
const PROJECT_PAGES_PREFIX = '/Alara'

/** Absolute site root path ending with `/` (e.g. `/` or `/Alara/`). */
export function siteBase(): string {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname
    if (path === PROJECT_PAGES_PREFIX || path.startsWith(`${PROJECT_PAGES_PREFIX}/`)) {
      return `${PROJECT_PAGES_PREFIX}/`
    }
    return '/'
  }
  const env = import.meta.env.BASE_URL || '/'
  if (env === './' || env === '' || env === '/') return '/'
  return env.endsWith('/') ? env : `${env}/`
}

/** Public asset path that always resolves from the site root. */
export function withBase(path: string): string {
  if (!path) return path
  if (/^(https?:|data:|blob:|mailto:|tel:)/i.test(path)) return path
  const normalized = path.replace(/^\//, '')
  return `${siteBase()}${normalized}`
}

/** Router basename without trailing slash (except root). */
export function routerBasename(): string | undefined {
  const base = siteBase()
  if (base === '/') return undefined
  return base.replace(/\/$/, '')
}

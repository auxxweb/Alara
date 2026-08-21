/**
 * Runtime + build base helpers.
 * Assets are built with relative base (`./`) so both work:
 * - https://auxxweb.github.io/Alara/
 * - https://alarasalon.com / https://www.alarasalon.com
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
  if (env === './' || env === '') return '/'
  return env.endsWith('/') ? env : `${env}/`
}

/** Vite base path helper for public assets and local media. */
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

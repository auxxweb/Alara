/** Vite base path helper for GitHub Pages project sites (`/repo/`) and root hosts (`/`). */
export function withBase(path: string): string {
  if (!path) return path
  if (/^(https?:|data:|blob:|mailto:|tel:)/i.test(path)) return path
  const base = import.meta.env.BASE_URL || '/'
  const normalized = path.replace(/^\//, '')
  return `${base}${normalized}`
}

/** Router basename without trailing slash (except root). */
export function routerBasename(): string | undefined {
  const base = import.meta.env.BASE_URL || '/'
  if (base === '/') return undefined
  return base.replace(/\/$/, '')
}

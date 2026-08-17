import { useEffect } from 'react'
import { SITE_URL, contact } from '@/data/contact'
import { images } from '@/data/images'

type Props = {
  title: string
  description: string
  path?: string
  image?: string
  keywords?: string
  type?: 'website' | 'article'
  noindex?: boolean
}

function absoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith('http')) return pathOrUrl
  const site = SITE_URL.replace(/\/$/, '')
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  let path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  // Avoid doubling GitHub Pages base (/repo/repo/...)
  if (base && path.startsWith(`${base}/`)) {
    path = path.slice(base.length)
  }
  return `${site}${path}`
}

export function SEO({
  title,
  description,
  path = '',
  image = images.og,
  keywords,
  type = 'website',
  noindex = false,
}: Props) {
  const url = absoluteUrl(path || '/')
  const imageUrl = absoluteUrl(image)
  const fullTitle = title.includes('ALARA')
    ? title
    : `${title} | ALARA Beauty Parlour`

  useEffect(() => {
    document.title = fullTitle
    document.documentElement.lang = 'en'

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    const setLink = (rel: string, href: string, extras?: Record<string, string>) => {
      let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
      if (!el) {
        el = document.createElement('link')
        el.rel = rel
        document.head.appendChild(el)
      }
      el.href = href
      if (extras) {
        Object.entries(extras).forEach(([k, v]) => el!.setAttribute(k, v))
      }
    }

    setMeta('name', 'description', description)
    setMeta(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    )
    setMeta('name', 'author', contact.businessName)
    setMeta('name', 'application-name', contact.shortName)
    setMeta('name', 'geo.region', 'IN-KL')
    setMeta('name', 'geo.placename', 'Kasaragod')
    setMeta(
      'name',
      'geo.position',
      '12.4996;74.9869',
    )
    setMeta('name', 'ICBM', '12.4996, 74.9869')
    if (keywords) setMeta('name', 'keywords', keywords)

    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', imageUrl)
    setMeta('property', 'og:image:secure_url', imageUrl)
    setMeta('property', 'og:image:alt', `${contact.shortName} — ${fullTitle}`)
    setMeta('property', 'og:image:width', '1200')
    setMeta('property', 'og:image:height', '630')
    setMeta('property', 'og:site_name', contact.businessName)
    setMeta('property', 'og:locale', 'en_IN')

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', imageUrl)
    setMeta('name', 'twitter:image:alt', `${contact.shortName} salon Kasaragod`)

    setLink('canonical', url)
    setLink('icon', absoluteUrl(images.logoMark), { type: 'image/png' })
    setLink('apple-touch-icon', absoluteUrl(images.logoMark))
  }, [fullTitle, description, url, imageUrl, keywords, type, noindex])

  return null
}

export function StructuredData({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[]
}) {
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'alara-jsonld'
    script.text = JSON.stringify(data)
    const existing = document.getElementById('alara-jsonld')
    if (existing) existing.remove()
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [data])

  return null
}

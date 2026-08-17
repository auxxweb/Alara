/**
 * Central image registry.
 * Salon interiors & brand assets are ALARA originals.
 * Editorial service imagery marked TODO for replacement with ALARA photos.
 * Local paths use withBase() so GitHub Pages project URLs resolve correctly.
 */
import { withBase } from '@/utils/base'

const local = (path: string) => withBase(path)

export const images = {
  /** Icon-only mark — navbar, favicon, compact UI */
  logoMark: local('/images/brand/alara-logo-mark.png'),
  /** ALARA text wordmark for navbar */
  logoWordmark: local('/images/brand/alara-wordmark.png'),
  /** Full wordmark + emblem — footer and brand lockups */
  logoFull: local('/images/brand/alara-logo-full.png'),
  /** Alias to mark for older references */
  logo: local('/images/brand/alara-logo-mark.png'),
  /** Official WhatsApp icon + wordmark (white on transparent) */
  whatsapp: local('/images/brand/whatsapp-logo.png'),
  /** Primary share / OG image — premium storefront */
  og: local('/images/salon/storefront-hero.png'),
  offers: {
    onam: local('/images/brand/offer-onam.png'),
    hair: local('/images/brand/offer-hair.png'),
  },
  salon: {
    productWall: local('/images/salon/salon-01.png'),
    washStation: local('/images/salon/salon-02.png'),
    reception: local('/images/salon/salon-03.png'),
    waiting: local('/images/salon/salon-04.png'),
    shelving: local('/images/salon/salon-05.png'),
    pedicure: local('/images/salon/salon-06.png'),
    waitingAlt: local('/images/salon/salon-07.png'),
    entrance: local('/images/salon/salon-08.png'),
    waitingCorner: local('/images/salon/salon-09.png'),
    hallway: local('/images/salon/salon-10.png'),
    brandedWall: local('/images/salon/salon-11.png'),
    storefront: local('/images/salon/storefront-hero.png'),
  },
  /** Home hero carousel — storefront first */
  heroCarousel: [
    {
      src: local('/images/salon/storefront-hero.png'),
      alt: 'ALARA Beauty Parlour & Wellness Centre storefront on MG Road, Kasaragod',
    },
    {
      src: local('/images/salon/salon-11.png'),
      alt: 'ALARA branded feature wall and styling area',
    },
    {
      src: local('/images/salon/salon-03.png'),
      alt: 'ALARA reception and waiting lounge',
    },
    {
      src: local('/images/salon/salon-02.png'),
      alt: 'ALARA hair washing station',
    },
    {
      src: local('/images/salon/salon-06.png'),
      alt: 'ALARA pedicure and spa station',
    },
    {
      src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80',
      alt: 'Premium beauty styling inspiration',
    },
  ],
  /** Distinct heroes per page */
  pageHeroes: {
    about: local('/images/salon/storefront-hero.png'),
    services: local('/images/salon/salon-01.png'),
    bridal:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
    offers:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80',
    whyChooseUs: local('/images/salon/storefront-hero.png'),
    beforeAfter:
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=1600&q=80',
    gallery: local('/images/salon/salon-05.png'),
    testimonials: local('/images/salon/salon-07.png'),
    team: local('/images/salon/salon-10.png'),
    careers: local('/images/salon/salon-04.png'),
    blog: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1600&q=80',
    faq: local('/images/salon/salon-09.png'),
    contact: local('/images/salon/storefront-hero.png'),
    privacy: local('/images/salon/salon-01.png'),
    terms: local('/images/salon/salon-05.png'),
    cancellation: local('/images/salon/salon-07.png'),
  },
  // TODO: Replace temporary editorial images with ALARA original photographs
  editorial: {
    hero: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80',
    bridal:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    hair: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    hairColour:
      'https://images.unsplash.com/photo-1522336284037-91f7da073525?auto=format&fit=crop&w=1200&q=80',
    facial:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    nails:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
    waxing:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80',
    manicure:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80',
    skin: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=80',
    microblading:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80',
    makeup:
      'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=80',
    beautyClose:
      'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1200&q=80',
    hairGloss:
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=1200&q=80',
    spa: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
  },
} as const

export type ImageKey = keyof typeof images

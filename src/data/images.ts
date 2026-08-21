/**
 * Central image registry.
 * Local paths use withBase() so project Pages (`/Alara/`) and custom domain both resolve.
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
  /** Social share / Open Graph thumbnail (1200×630) — footer-style cream + full logo */
  og: local('/images/brand/og-thumbnail.jpg'),
  offers: {
    onam: local('/images/brand/offer-onam.png'),
    hair: local('/images/brand/offer-hair.png'),
    smoothening: local('/images/offers/hair-smoothening.jpg'),
    blowDry: local('/images/offers/permanent-blow-dry.jpg'),
    keratin: local('/images/offers/keratin.jpg'),
    botox: local('/images/offers/hair-botox.jpg'),
    nanoplastia: local('/images/offers/nanoplastia.jpg'),
    keratinFeatured: local('/images/offers/keratin-featured.jpg'),
    spaCut: local('/images/offers/hair-spa-cut.jpg'),
    haircut: local('/images/offers/haircut.jpg'),
    cleanup: local('/images/offers/cleanup-dtan.jpg'),
    facial: local('/images/offers/facial.jpg'),
    maniPedi: local('/images/offers/mani-pedi.jpg'),
    waxing: local('/images/offers/waxing.jpg'),
  },
  /** ALARA original before / after transformation photos */
  transformations: {
    hairBefore: local('/images/transformations/hair-before.jpg'),
    hairAfter: local('/images/transformations/hair-after.jpg'),
  },
  salon: {
    productWall: local('/images/salon/salon-01.jpg'),
    washStation: local('/images/salon/salon-02.jpg'),
    reception: local('/images/salon/salon-03.jpg'),
    waiting: local('/images/salon/salon-04.jpg'),
    shelving: local('/images/salon/salon-05.jpg'),
    pedicure: local('/images/salon/salon-06.jpg'),
    waitingAlt: local('/images/salon/salon-07.jpg'),
    entrance: local('/images/salon/salon-08.jpg'),
    waitingCorner: local('/images/salon/salon-09.jpg'),
    hallway: local('/images/salon/salon-10.jpg'),
    brandedWall: local('/images/salon/salon-11.jpg'),
    storefront: local('/images/salon/storefront-hero.jpg'),
    experience: local('/images/salon/alara-experience-entrance.jpg'),
    experienceLounge: local('/images/salon/experience-lounge.jpg'),
    experiencePedicure: local('/images/salon/experience-pedicure.jpg'),
    whyChooseUs: local('/images/salon/why-choose-us.jpg'),
  },
  /** Home hero carousel — storefront first (kept short for speed) */
  heroCarousel: [
    {
      src: local('/images/salon/storefront-hero.jpg'),
      alt: 'ALARA Beauty Parlour & Wellness Centre storefront on MG Road, Kasaragod',
    },
    {
      src: local('/images/salon/salon-11.jpg'),
      alt: 'ALARA branded feature wall and styling area',
    },
    {
      src: local('/images/salon/salon-03.jpg'),
      alt: 'ALARA reception and waiting lounge',
    },
  ],
  /** Distinct heroes per page */
  pageHeroes: {
    about: local('/images/salon/alara-experience-entrance.jpg'),
    services: local('/images/salon/salon-01.jpg'),
    bridal:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
    offers: local('/images/offers/page-hero-offers.jpg'),
    whyChooseUs: local('/images/salon/why-choose-us.jpg'),
    beforeAfter:
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=1600&q=80',
    gallery: local('/images/salon/salon-05.jpg'),
    testimonials: local('/images/salon/salon-07.jpg'),
    team: local('/images/salon/salon-10.jpg'),
    careers: local('/images/salon/salon-04.jpg'),
    blog: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1600&q=80',
    faq: local('/images/salon/salon-09.jpg'),
    contact: local('/images/salon/storefront-hero.jpg'),
    privacy: local('/images/salon/salon-01.jpg'),
    terms: local('/images/salon/salon-05.jpg'),
    cancellation: local('/images/salon/salon-07.jpg'),
  },
  editorial: {
    hero: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80',
    bridal: local('/images/services/bridal-makeup.jpg'),
    hair: local('/images/services/hair-treatments.jpg'),
    hairColour: local('/images/services/hair-colour.jpg'),
    facial: local('/images/services/facials.jpg'),
    nails:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
    waxing: local('/images/services/waxing.jpg'),
    manicure: local('/images/services/manicure-pedicure.jpg'),
    skin: local('/images/services/skin-care.jpg'),
    microblading: local('/images/services/microblading-piercing.jpg'),
    makeup: local('/images/services/bridal-makeup.jpg'),
    completeMakeover: local('/images/services/complete-makeover.jpg'),
    beautyClose:
      'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1200&q=80',
    hairGloss: local('/images/services/hair-treatments.jpg'),
    spa: local('/images/services/manicure-pedicure.jpg'),
  },
} as const

export type ImageKey = keyof typeof images

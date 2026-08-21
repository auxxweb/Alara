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
    hairBefore: local('/images/transformations/hair-before.png'),
    hairAfter: local('/images/transformations/hair-after.png'),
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
    /** Featured entrance mural — The ALARA Experience section */
    experience: local('/images/salon/alara-experience-entrance.png'),
    /** Pair under “Step inside a calmer kind of beauty” */
    experienceLounge: local('/images/salon/experience-lounge.png'),
    experiencePedicure: local('/images/salon/experience-pedicure.png'),
    /** Why Choose Us — waiting lounge */
    whyChooseUs: local('/images/salon/why-choose-us.png'),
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
    about: local('/images/salon/alara-experience-entrance.png'),
    services: local('/images/salon/salon-01.png'),
    bridal:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
    offers: local('/images/offers/page-hero-offers.jpg'),
    whyChooseUs: local('/images/salon/why-choose-us.png'),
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
  // Service imagery for The Art of Beauty and service detail pages
  editorial: {
    hero: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=80',
    bridal: local('/images/services/bridal-makeup.png'),
    hair: local('/images/services/hair-treatments.png'),
    hairColour: local('/images/services/hair-colour.png'),
    facial: local('/images/services/facials.png'),
    nails:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
    waxing: local('/images/services/waxing.png'),
    manicure: local('/images/services/manicure-pedicure.png'),
    skin: local('/images/services/skin-care.png'),
    microblading: local('/images/services/microblading-piercing.png'),
    makeup: local('/images/services/bridal-makeup.png'),
    completeMakeover: local('/images/services/complete-makeover.png'),
    beautyClose:
      'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1200&q=80',
    hairGloss: local('/images/services/hair-treatments.png'),
    spa: local('/images/services/manicure-pedicure.png'),
  },
} as const

export type ImageKey = keyof typeof images

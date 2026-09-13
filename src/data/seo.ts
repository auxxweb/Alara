import { contact } from '@/data/contact'
import { images } from '@/data/images'

export type PageSeo = {
  title: string
  description: string
  keywords: string
  image?: string
  path: string
}

const salonKw =
  'best salon in Kasaragod, beauty parlour Kasaragod, ALARA Beauty Parlour, MG Road salon, wellness centre Kasaragod'

/** Unique SEO copy per route — local-first for Kasaragod. */
export const pageSeo = {
  home: {
    path: '/',
    title: 'Best Beauty Parlour & Salon in Kasaragod | ALARA',
    description:
      'ALARA Beauty Parlour & Wellness Centre — the premium salon on MG Road, Kasaragod. Bridal makeup, hair treatments, facials, nails & grooming since 2017. Book your visit today.',
    keywords: `${salonKw}, bridal makeup Kasaragod, hair spa Kasaragod, keratin Kasaragod`,
    image: images.og,
  },
  about: {
    path: '/about',
    title: 'About ALARA | Best Beauty Salon in Kasaragod Since 2017',
    description:
      'Since 2017, ALARA has been Kasaragod’s trusted beauty, salon, grooming and wellness destination on MG Road. Feel beautiful. Feel confident. Stay with Alara.',
    keywords: `${salonKw}, about ALARA, beauty centre Kasaragod since 2017`,
    image: images.pageHeroes.about,
  },
  services: {
    path: '/services',
    title: 'Beauty Services in Kasaragod | Hair, Skin, Bridal | ALARA',
    description:
      'Explore full beauty services at the best salon in Kasaragod — bridal makeup, hair smoothening, keratin, facials, nails, waxing and wellness at ALARA, MG Road.',
    keywords: `${salonKw}, hair treatment Kasaragod, facial Kasaragod, nail salon Kasaragod`,
    image: images.pageHeroes.services,
  },
  bridal: {
    /** Canonical bridal URL — /bridal redirects here to avoid duplicate indexing */
    path: '/services/bridal-makeup',
    title: 'Bridal Makeup in Kasaragod | ALARA Beauty Parlour',
    description:
      'Bridal, engagement and reception makeup at ALARA — Kasaragod’s premium beauty parlour on MG Road. HD, long-wear looks composed for your day.',
    keywords: `${salonKw}, bridal makeup Kasaragod, wedding makeup MG Road, engagement makeup Kerala`,
    image: images.pageHeroes.bridal,
  },
  offers: {
    path: '/offers',
    title: 'Salon Offers in Kasaragod | Keratin, Hair & Skin | ALARA',
    description:
      'Exclusive ALARA offers in Kasaragod — keratin, smoothening, hair spa, facials, waxing and more. Enquire to reserve your promotional slot on MG Road.',
    keywords: `${salonKw}, keratin offer Kasaragod, hair spa offer, beauty parlour offers Kerala`,
    image: images.pageHeroes.offers,
  },
  whyChooseUs: {
    path: '/why-choose-us',
    title: 'Why Choose ALARA | Premium Salon Experience Kasaragod',
    description:
      'Why guests choose ALARA as the best beauty parlour in Kasaragod — personalised care, professional artists and a calm premium salon on MG Road since 2017.',
    keywords: `${salonKw}, why ALARA, premium salon Kasaragod, trusted beauty parlour`,
    image: images.pageHeroes.whyChooseUs,
  },
  beforeAfter: {
    path: '/before-after',
    title: 'Before & After Transformations | ALARA Kasaragod Salon',
    description:
      'See hair, colour, makeup and skin transformations at ALARA Beauty Parlour, Kasaragod. Start your before-and-after journey on MG Road.',
    keywords: `${salonKw}, hair transformation Kasaragod, salon before after Kerala`,
    image: images.pageHeroes.beforeAfter,
  },
  gallery: {
    path: '/gallery',
    title: 'Salon Gallery | ALARA Beauty Parlour Kasaragod',
    description:
      'Tour ALARA’s premium salon interiors and beauty lookbook in Kasaragod — hair, bridal, makeup, skin and nails on MG Road.',
    keywords: `${salonKw}, salon interior Kasaragod, beauty gallery Kerala`,
    image: images.pageHeroes.gallery,
  },
  testimonials: {
    path: '/testimonials',
    title: 'Client Reviews | Best Beauty Parlour in Kasaragod | ALARA',
    description:
      'Guest Google reviews for ALARA Beauty Parlour & Wellness Centre — real ratings from MG Road, Kasaragod. Read synced reviews or leave yours after a visit.',
    keywords: `${salonKw}, ALARA reviews, salon reviews Kasaragod, Google reviews beauty parlour`,
    image: images.pageHeroes.testimonials,
  },
  team: {
    path: '/team',
    title: 'Our Beauty Artists | ALARA Salon Team Kasaragod',
    description:
      'Meet the ALARA team — hair, skin, makeup and bridal artists at the best beauty parlour on MG Road, Kasaragod.',
    keywords: `${salonKw}, makeup artist Kasaragod, hair stylist Kasaragod, salon team`,
    image: images.pageHeroes.team,
  },
  careers: {
    path: '/careers',
    title: 'Careers at ALARA | Beauty Jobs in Kasaragod',
    description:
      'Join ALARA Beauty Parlour & Wellness Centre in Kasaragod. Apply for hair stylist, makeup artist, therapist and front-of-house roles on MG Road.',
    keywords: `${salonKw}, beauty jobs Kasaragod, salon careers Kerala, makeup artist jobs`,
    image: images.pageHeroes.careers,
  },
  blog: {
    path: '/blog',
    title: 'Beauty Tips & Guides | ALARA Blog Kasaragod',
    description:
      'Hair treatment guides, bridal prep and facial tips from ALARA — the premium beauty parlour on MG Road, Kasaragod.',
    keywords: `${salonKw}, beauty tips Kasaragod, hair care blog Kerala`,
    image: images.pageHeroes.blog,
  },
  faq: {
    path: '/faq',
    title: 'FAQ | ALARA Beauty Parlour Kasaragod Hours & Booking',
    description:
      'Booking, hours, bridal timing and location — FAQs for ALARA Beauty Parlour & Wellness Centre, MG Road, Kasaragod.',
    keywords: `${salonKw}, ALARA hours, book salon Kasaragod, beauty parlour FAQ`,
    image: images.pageHeroes.faq,
  },
  contact: {
    path: '/contact',
    title: 'Contact ALARA | Beauty Parlour MG Road Kasaragod',
    description: `Visit the best salon in Kasaragod at ${contact.address.full}. Call ${contact.phonesDisplay}. Open ${contact.hoursShort}.`,
    keywords: `${salonKw}, ALARA contact, MG Road beauty parlour, Mariyam Trade Centre salon`,
    image: images.pageHeroes.contact,
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy | ALARA Beauty Parlour Kasaragod',
    description:
      'Privacy policy for ALARA Beauty Parlour & Wellness Centre, Kasaragod — how we collect, use and protect guest and website enquiry information.',
    keywords: 'ALARA privacy policy, beauty parlour Kasaragod privacy, salon data policy',
    image: images.pageHeroes.privacy,
  },
  terms: {
    path: '/terms',
    title: 'Terms & Conditions | ALARA Beauty Parlour Kasaragod',
    description:
      'Terms and conditions for using the ALARA Beauty Parlour website and salon services on MG Road, Kasaragod.',
    keywords: 'ALARA terms and conditions, beauty parlour terms Kasaragod, salon terms of use',
    image: images.pageHeroes.terms,
  },
  cancellation: {
    path: '/cancellation-policy',
    title: 'Cancellation Policy | ALARA Beauty Parlour Kasaragod',
    description:
      'Cancellation, rescheduling, late arrival and no-show policy for ALARA Beauty Parlour & Wellness Centre on MG Road, Kasaragod.',
    keywords: 'ALARA cancellation policy, salon appointment cancel Kasaragod, bridal booking cancel',
    image: images.pageHeroes.cancellation,
  },
  notFound: {
    path: '/404',
    title: 'Page Not Found | ALARA Beauty Parlour Kasaragod',
    description:
      'This page could not be found. Return to ALARA Beauty Parlour — the premium salon on MG Road, Kasaragod.',
    keywords: salonKw,
    image: images.og,
  },
} as const satisfies Record<string, PageSeo>

export type PageSeoKey = keyof typeof pageSeo

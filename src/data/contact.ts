import { withBase } from '@/utils/base'

export const SITE_URL =
  import.meta.env.VITE_SITE_URL || 'https://www.alarasalon.com'

export const contact = {
  businessName: 'ALARA Beauty Parlour & Wellness Centre',
  shortName: 'ALARA',
  tagline: 'Your beauty. Your confidence. Our care.',
  statement: 'Feel Beautiful. Feel Confident. Stay with Alara.',
  phoneDisplay: '6364 401260',
  phoneTel: '+916364401260',
  phoneDisplaySecondary: '98468 70088',
  phoneTelSecondary: '+919846870088',
  /** Both numbers for legal copy and SEO */
  phonesDisplay: '6364 401260 / 98468 70088',
  whatsappNumber: '916364401260',
  email: 'alarabeautyworld@gmail.com',
  hours: '7 Days a Week · 10:00 AM – 6:30 PM',
  hoursShort: 'Mon–Sun · 10:00 AM – 6:30 PM',
  since: 2017,
  address: {
    line1: 'Mariyam Trade Centre',
    line2: '2nd Floor, Opposite New Bustand',
    line3: 'MG Road, Kasaragod',
    line4: 'Kerala – 671121',
    full: 'Mariyam Trade Centre, 2nd Floor, Opposite New Bustand, MG Road, Kasaragod, Kerala – 671121',
  },
  links: {
    whatsapp: 'https://wa.me/916364401260',
    instagram: 'https://www.instagram.com/alarabty/',
    facebook: 'https://www.facebook.com/share/r/1D6i4yrdhe/',
    googleBusiness: 'https://share.google/MSZCqYWDIACsd7LqR',
    googleReviews: 'https://share.google/6iLpTKewdrxz0oFai',
    /** Direct “Write a review” form */
    googleWriteReview: 'https://g.page/r/Ccl2oHFFWuK_EBM/review',
    googleMaps: 'https://maps.app.goo.gl/pXDvDQqW4szGXkUt5',
    brochure: withBase('/brochure/alara-brochure.pdf'),
  },
  story:
    'Since 2017, Alara has been a trusted name in beauty, salon, grooming and wellness. We focus on quality service, personal care and making every guest feel confident, comfortable and special. We are not here for just one visit. We believe in building a long-lasting relationship with you.',
  positioning:
    'Premium beauty, salon, grooming and wellness destination in Kasaragod.',
  localSeoBlurb:
    'ALARA Beauty Parlour & Wellness Centre is among the best beauty salons in Kasaragod, offering bridal makeup, hair treatments, facials, nails, waxing and wellness on MG Road since 2017.',
} as const

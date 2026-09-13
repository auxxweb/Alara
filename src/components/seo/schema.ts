import { contact, SITE_URL } from '@/data/contact'
import { googleReviews } from '@/data/testimonials'

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['BeautySalon', 'LocalBusiness'],
  name: contact.businessName,
  alternateName: 'ALARA',
  image: [
    `${SITE_URL}/images/salon/storefront-hero.jpg`,
    `${SITE_URL}/images/brand/alara-logo-full.png`,
    `${SITE_URL}/images/brand/og-thumbnail.jpg`,
  ],
  logo: `${SITE_URL}/images/brand/alara-logo-mark.png`,
  url: SITE_URL,
  telephone: [contact.phoneTel, contact.phoneTelSecondary],
  email: contact.email,
  foundingDate: String(contact.since),
  priceRange: '₹₹',
  description:
    'ALARA Beauty Parlour & Wellness Centre is a premium beauty salon on MG Road, Kasaragod — bridal makeup, hair treatments, facials, nails, waxing and wellness since 2017. Trusted for personal care and a calm, professional experience.',
  slogan: contact.tagline,
  ...(googleReviews.rating != null
    ? {
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: googleReviews.rating,
          reviewCount: googleReviews.userRatingCount ?? googleReviews.reviews.length,
          bestRating: 5,
          worstRating: 1,
        },
        review: googleReviews.reviews.slice(0, 5).map((r) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.authorName },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: r.rating,
            bestRating: 5,
            worstRating: 1,
          },
          reviewBody: r.text,
          datePublished: r.publishTime || undefined,
        })),
      }
    : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${contact.address.line1}, ${contact.address.line2}, ${contact.address.line3}`,
    addressLocality: 'Kasaragod',
    addressRegion: 'Kerala',
    postalCode: '671121',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 12.4996,
    longitude: 74.9869,
  },
  areaServed: {
    '@type': 'City',
    name: 'Kasaragod',
  },
  hasMap: contact.links.googleMaps,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '10:00',
    closes: '18:30',
  },
  sameAs: [
    contact.links.instagram,
    contact.links.facebook,
    contact.links.googleBusiness,
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: contact.phoneTel,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Malayalam'],
    },
    {
      '@type': 'ContactPoint',
      telephone: contact.phoneTelSecondary,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Malayalam'],
    },
  ],
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function articleSchema(post: {
  title: string
  excerpt: string
  date: string
  dateModified?: string
  image: string
  slug: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.dateModified || post.date,
    image: post.image.startsWith('http')
      ? post.image
      : `${SITE_URL}${post.image.startsWith('/') ? '' : '/'}${post.image}`,
    author: {
      '@type': 'Organization',
      name: contact.businessName,
    },
    publisher: {
      '@type': 'Organization',
      name: contact.businessName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/brand/alara-logo-full.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  }
}

/** Service offering tied to ALARA BeautySalon — no invented prices/ratings. */
export function serviceSchema(service: {
  name: string
  description: string
  slug: string
  image?: string
  /** Override path when the commercial URL is not /services/{slug} */
  urlPath?: string
}) {
  const image = service.image
    ? service.image.startsWith('http')
      ? service.image
      : `${SITE_URL}${service.image.startsWith('/') ? '' : '/'}${service.image}`
    : undefined

  const pagePath = service.urlPath || `/services/${service.slug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: `${SITE_URL}${pagePath}`,
    ...(image ? { image } : {}),
    provider: {
      '@type': 'BeautySalon',
      name: contact.businessName,
      url: SITE_URL,
      telephone: contact.phoneTel,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${contact.address.line1}, ${contact.address.line2}, ${contact.address.line3}`,
        addressLocality: 'Kasaragod',
        addressRegion: 'Kerala',
        postalCode: '671121',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'Kasaragod',
    },
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: contact.businessName,
    alternateName: contact.shortName,
    url: SITE_URL,
    inLanguage: 'en-IN',
    publisher: {
      '@type': 'Organization',
      name: contact.businessName,
      url: SITE_URL,
      logo: `${SITE_URL}/images/brand/alara-logo-full.png`,
    },
  }
}

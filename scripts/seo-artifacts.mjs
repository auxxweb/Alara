/**
 * Build-time SEO artifacts for GitHub Pages SPA hosting.
 * - Expands sitemap with services + blog posts
 * - Writes per-route HTML shells so deep URLs return HTTP 200 (not soft-404)
 * - Injects unique title/description/canonical/OG into each shell
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

/** Read source with LF endings — the block markers below never match CRLF (Windows) checkouts. */
function readSource(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8').replace(/\r\n/g, '\n')
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function extractSingleQuoted(source, field) {
  const re = new RegExp(`${field}:\\s*'((?:\\\\'|[^'])*)'`, 'm')
  const m = source.match(re)
  return m ? m[1].replace(/\\'/g, "'") : null
}

function extractBlocks(source, marker) {
  const parts = source.split(marker)
  return parts.slice(1).map((part) => {
    const end = part.indexOf('\n  },')
    return end === -1 ? part : part.slice(0, end)
  })
}

const SERVICE_OG_IMAGES = {
  'bridal-makeup': '/images/services/bridal-makeup.jpg',
  'hair-treatments': '/images/services/hair-treatments.jpg',
  'haircut-hair-colour': '/images/services/hair-colour.jpg',
  'facial-treatments': '/images/services/facials.jpg',
  nails: '/images/brand/og-thumbnail.jpg',
  waxing: '/images/services/waxing.jpg',
  'manicure-pedicure': '/images/services/manicure-pedicure.jpg',
  'skin-treatments': '/images/services/skin-care.jpg',
  'microblading-piercing': '/images/services/microblading-piercing.jpg',
}

function loadServiceRoutes() {
  const full = readSource('src/data/services.ts')
  const start = full.indexOf('export const services:')
  const end = full.indexOf('export const getServiceBySlug')
  const src = start >= 0 && end > start ? full.slice(start, end) : full
  return extractBlocks(src, '\n  {\n    id:')
    .map((block) => {
      const slug = extractSingleQuoted(block, 'slug')
      const name = extractSingleQuoted(block, 'name')
      const seoTitle = extractSingleQuoted(block, 'seoTitle')
      const seoDescription = extractSingleQuoted(block, 'seoDescription')
      if (!slug || !seoTitle || !seoDescription) return null
      // Bridal commercial URL is /bridal-makeup-kasaragod (avoid duplicate sitemap entry)
      if (slug === 'bridal-makeup') return null
      return {
        path: `/services/${slug}`,
        title: seoTitle,
        description: seoDescription,
        image: SERVICE_OG_IMAGES[slug] || '/images/brand/og-thumbnail.jpg',
        priority: '0.9',
        changefreq: 'monthly',
        h1: name || seoTitle,
      }
    })
    .filter(Boolean)
}

function loadBlogRoutes() {
  const full = readSource('src/data/blog.ts')
  const start = full.indexOf('export const blogPosts:')
  const end = full.indexOf('export const getPostBySlug')
  const src = start >= 0 && end > start ? full.slice(start, end) : full
  return extractBlocks(src, '\n  {\n    slug:')
    .map((block) => {
      const slugMatch = block.match(/^\s*'([^']+)'/)
      const resolvedSlug = slugMatch?.[1]
      const seoTitle = extractSingleQuoted(block, 'seoTitle')
      const seoDescription = extractSingleQuoted(block, 'seoDescription')
      const title = extractSingleQuoted(block, 'title')
      if (!resolvedSlug || !seoTitle || !seoDescription) return null
      return {
        path: `/blog/${resolvedSlug}`,
        title: seoTitle,
        description: seoDescription,
        image: '/images/brand/og-thumbnail.jpg',
        priority: '0.7',
        changefreq: 'monthly',
        h1: title || seoTitle,
        type: 'article',
      }
    })
    .filter(Boolean)
}

/** Static marketing / info pages — keep in sync with src/data/seo.ts */
function staticRoutes() {
  return [
    {
      path: '/',
      title: 'Beauty Salon in Kasaragod | ALARA Salon',
      description:
        'ALARA is a beauty salon and parlour in Kasaragod on MG Road — bridal makeup, hair treatments, nanoplastia, facials and wellness since 2017. Call or WhatsApp to enquire.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '1.0',
      changefreq: 'weekly',
      h1: 'ALARA Beauty Parlour & Wellness Centre',
    },
    {
      path: '/about',
      title: 'About ALARA Salon Kasaragod | Beauty Parlour Since 2017',
      description:
        'Learn about ALARA Beauty Parlour & Wellness Centre — a ladies beauty salon in Kasaragod on MG Road since 2017. Care-first hair, skin, bridal and grooming.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.8',
      changefreq: 'monthly',
      h1: 'ALARA Salon in Kasaragod — care since 2017',
    },
    {
      path: '/services',
      title: 'Beauty Services in Kasaragod | Hair, Skin, Bridal | ALARA',
      description:
        'Explore full beauty services at the best salon in Kasaragod — bridal makeup, hair smoothening, keratin, facials, nails, waxing and wellness at ALARA, MG Road.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.9',
      changefreq: 'weekly',
      h1: 'Beauty Services in Kasaragod',
    },
    {
      path: '/bridal-makeup-kasaragod',
      title: 'Bridal Makeup in Kasaragod | ALARA Salon',
      description:
        'Looking for bridal makeup in Kasaragod? ALARA offers HD bridal, engagement and reception makeup on MG Road. Enquire about your wedding makeup consultation.',
      image: '/images/services/bridal-makeup.jpg',
      priority: '1.0',
      changefreq: 'weekly',
      h1: 'Bridal Makeup in Kasaragod',
    },
    {
      path: '/nanoplastia-kasaragod',
      title: 'Nanoplastia in Kasaragod | ALARA Salon',
      description:
        'Curious about nanoplastia in Kasaragod? Learn what the treatment involves, who may consider it, and enquire with ALARA on MG Road for a hair consultation.',
      image: '/images/services/hair-treatments.jpg',
      priority: '0.95',
      changefreq: 'weekly',
      h1: 'Nanoplastia in Kasaragod',
    },
    {
      path: '/hair-treatments-kasaragod',
      title: 'Hair Treatments in Kasaragod | ALARA Salon',
      description:
        'Explore hair treatments in Kasaragod at ALARA — keratin, smoothening, nanoplastia, hair spa and more. Enquire for guidance that fits your hair goals.',
      image: '/images/services/hair-treatments.jpg',
      priority: '0.95',
      changefreq: 'weekly',
      h1: 'Hair Treatments in Kasaragod',
    },
    {
      path: '/hair-salon-kasaragod',
      title: 'Hair Salon in Kasaragod | ALARA Salon',
      description:
        'Looking for a hair salon in Kasaragod? ALARA offers haircuts, hair colouring, highlights and styling on MG Road. Enquire or WhatsApp to book.',
      image: '/images/services/hair-colour.jpg',
      priority: '0.9',
      changefreq: 'weekly',
      h1: 'Hair Salon in Kasaragod',
    },
    {
      path: '/facial-skincare-kasaragod',
      title: 'Facial & Skincare in Kasaragod | ALARA Salon',
      description:
        'Book facial and skincare services in Kasaragod at ALARA — Hydra, O3, diamond, brightening and skin-focused care on MG Road. Enquire today.',
      image: '/images/services/facials.jpg',
      priority: '0.9',
      changefreq: 'weekly',
      h1: 'Facial & Skincare in Kasaragod',
    },
    {
      path: '/keratin-treatment-kasaragod',
      title: 'Keratin Treatment in Kasaragod | ALARA Salon',
      description:
        'Considering keratin treatment in Kasaragod? ALARA helps you understand suitability, aftercare and how keratin compares with smoothening or nanoplastia. Enquire on MG Road.',
      image: '/images/services/hair-treatments.jpg',
      priority: '0.95',
      changefreq: 'weekly',
      h1: 'Keratin Treatment in Kasaragod',
    },
    {
      path: '/hair-smoothening-kasaragod',
      title: 'Hair Smoothening in Kasaragod | ALARA Salon',
      description:
        'Explore hair smoothening in Kasaragod at ALARA — what it involves, who it may suit, and how it compares with keratin. Enquire for a hair consultation on MG Road.',
      image: '/images/services/hair-treatments.jpg',
      priority: '0.95',
      changefreq: 'weekly',
      h1: 'Hair Smoothening in Kasaragod',
    },
    {
      path: '/offers',
      title: 'Salon Offers in Kasaragod | Keratin, Hair & Skin | ALARA',
      description:
        'Exclusive ALARA offers in Kasaragod — keratin, smoothening, hair spa, facials, waxing and more. Enquire to reserve your promotional slot on MG Road.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.9',
      changefreq: 'weekly',
      h1: 'Salon Offers in Kasaragod',
    },
    {
      path: '/why-choose-us',
      title: 'Why Choose ALARA | Premium Salon Experience Kasaragod',
      description:
        'Why guests choose ALARA as the best beauty parlour in Kasaragod — personalised care, professional artists and a calm premium salon on MG Road since 2017.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.7',
      changefreq: 'monthly',
      h1: 'Why Choose ALARA',
    },
    {
      path: '/before-after',
      title: 'Before & After Transformations | ALARA Kasaragod Salon',
      description:
        'See hair, colour, makeup and skin transformations at ALARA Beauty Parlour, Kasaragod. Start your before-and-after journey on MG Road.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.7',
      changefreq: 'monthly',
      h1: 'Before & After Transformations',
    },
    {
      path: '/gallery',
      title: 'Salon Gallery | ALARA Beauty Parlour Kasaragod',
      description:
        'Tour ALARA’s premium salon interiors and beauty lookbook in Kasaragod — hair, bridal, makeup, skin and nails on MG Road.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.7',
      changefreq: 'weekly',
      h1: 'Salon Gallery',
    },
    {
      path: '/testimonials',
      title: 'Client Reviews | Best Beauty Parlour in Kasaragod | ALARA',
      description:
        'Guest Google reviews for ALARA Beauty Parlour & Wellness Centre — real ratings from MG Road, Kasaragod. Read synced reviews or leave yours after a visit.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.7',
      changefreq: 'monthly',
      h1: 'Client Reviews',
    },
    {
      path: '/team',
      title: 'Our Beauty Artists | ALARA Salon Team Kasaragod',
      description:
        'Meet the ALARA team — hair, skin, makeup and bridal artists at the best beauty parlour on MG Road, Kasaragod.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.6',
      changefreq: 'monthly',
      h1: 'Our Beauty Artists',
    },
    {
      path: '/careers',
      title: 'Careers at ALARA | Beauty Jobs in Kasaragod',
      description:
        'Join ALARA Beauty Parlour & Wellness Centre in Kasaragod. Apply for hair stylist, makeup artist, therapist and front-of-house roles on MG Road.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.5',
      changefreq: 'monthly',
      h1: 'Careers at ALARA',
    },
    {
      path: '/blog',
      title: 'Beauty Tips & Guides | ALARA Blog Kasaragod',
      description:
        'Hair treatment guides, bridal prep and facial tips from ALARA — the premium beauty parlour on MG Road, Kasaragod.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.7',
      changefreq: 'weekly',
      h1: 'Beauty Tips & Guides',
    },
    {
      path: '/faq',
      title: 'FAQ | ALARA Beauty Parlour Kasaragod Hours & Booking',
      description:
        'Booking, hours, bridal timing and location — FAQs for ALARA Beauty Parlour & Wellness Centre, MG Road, Kasaragod.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.7',
      changefreq: 'monthly',
      h1: 'Frequently Asked Questions',
    },
    {
      path: '/contact',
      title: 'ALARA Salon Kasaragod | Contact, WhatsApp & Directions',
      description:
        'Contact ALARA Salon in Kasaragod at Mariyam Trade Centre, 2nd Floor, Opposite New Bustand, MG Road, Kasaragod, Kerala – 671121. Call 6364 401260 / 98468 70088 or WhatsApp to enquire. Open Mon–Sun · 10:00 AM – 6:30 PM.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.8',
      changefreq: 'monthly',
      h1: 'Contact ALARA Salon in Kasaragod',
    },
    {
      path: '/privacy-policy',
      title: 'Privacy Policy | ALARA Beauty Parlour Kasaragod',
      description:
        'Privacy policy for ALARA Beauty Parlour & Wellness Centre, Kasaragod — how we collect, use and protect guest and website enquiry information.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.3',
      changefreq: 'yearly',
      h1: 'Privacy Policy',
    },
    {
      path: '/terms',
      title: 'Terms & Conditions | ALARA Beauty Parlour Kasaragod',
      description:
        'Terms and conditions for using the ALARA Beauty Parlour website and salon services on MG Road, Kasaragod.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.3',
      changefreq: 'yearly',
      h1: 'Terms & Conditions',
    },
    {
      path: '/cancellation-policy',
      title: 'Cancellation Policy | ALARA Beauty Parlour Kasaragod',
      description:
        'Cancellation, rescheduling, late arrival and no-show policy for ALARA Beauty Parlour & Wellness Centre on MG Road, Kasaragod.',
      image: '/images/brand/og-thumbnail.jpg',
      priority: '0.3',
      changefreq: 'yearly',
      h1: 'Cancellation Policy',
    },
  ]
}

function absolute(origin, assetPath) {
  if (assetPath.startsWith('http')) return assetPath
  return `${origin}${assetPath.startsWith('/') ? '' : '/'}${assetPath}`
}

function injectRouteMeta(html, route, origin) {
  const url = route.path === '/' ? `${origin}/` : `${origin}${route.path}`
  const imageUrl = absolute(origin, route.image || '/images/brand/og-thumbnail.jpg')
  const title = escapeHtml(route.title)
  const description = escapeHtml(route.description)
  const type = route.type || 'website'
  const h1 = escapeHtml(route.h1 || route.title)

  let out = html

  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`)
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${description}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${url}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${title}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${description}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${type}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${imageUrl}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:secure_url" content="${imageUrl}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${title}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${description}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${imageUrl}" />`,
  )

  const headExtras = `
    <link rel="canonical" href="${url}" />
    <meta name="twitter:url" content="${url}" />
  `

  if (!/<link\s+rel="canonical"/i.test(out)) {
    out = out.replace('</head>', `${headExtras}</head>`)
  } else {
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${url}" />`,
    )
  }

  if (route.path === '/') {
    const homeSchema = {
      '@context': 'https://schema.org',
      '@type': ['BeautySalon', 'LocalBusiness'],
      name: 'ALARA Beauty Parlour & Wellness Centre',
      alternateName: 'ALARA',
      url: `${origin}/`,
      telephone: ['+916364401260', '+919846870088'],
      email: 'info@alarasalon.com',
      image: `${origin}/images/brand/og-thumbnail.jpg`,
      logo: `${origin}/images/brand/alara-logo-mark.png`,
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'Mariyam Trade Centre, 2nd Floor, Opposite New Bustand, MG Road',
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
        'https://www.instagram.com/alarabty/',
        'https://www.facebook.com/share/r/1D6i4yrdhe/',
        'https://share.google/MSZCqYWDIACsd7LqR',
      ],
    }
    try {
      const reviewsPath = path.join(rootDir, 'src/data/googleReviews.json')
      if (fs.existsSync(reviewsPath)) {
        const reviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'))
        if (reviews.rating != null && reviews.userRatingCount) {
          homeSchema.aggregateRating = {
            '@type': 'AggregateRating',
            ratingValue: reviews.rating,
            reviewCount: reviews.userRatingCount,
            bestRating: 5,
            worstRating: 1,
          }
        }
      }
    } catch {
      /* keep schema without ratings */
    }
    const ld = `\n    <script type="application/ld+json">${JSON.stringify(homeSchema)}</script>\n`
    out = out.replace('</head>', `${ld}</head>`)
  }

  const noscript = `
    <noscript>
      <div style="max-width:40rem;margin:2rem auto;padding:1.5rem;font-family:Georgia,serif;color:#2a1210">
        <h1>${h1}</h1>
        <p>${description}</p>
        <p><strong>ALARA Beauty Parlour &amp; Wellness Centre</strong><br />
        Mariyam Trade Centre, 2nd Floor, Opposite New Bustand, MG Road, Kasaragod, Kerala – 671121<br />
        Phone: <a href="tel:+916364401260">6364 401260</a> / <a href="tel:+919846870088">98468 70088</a><br />
        Email: <a href="mailto:info@alarasalon.com">info@alarasalon.com</a></p>
        <p>
          <a href="${origin}/">Home</a> ·
          <a href="${origin}/services">Services</a> ·
          <a href="${origin}/contact">Contact</a> ·
          <a href="https://wa.me/916364401260">WhatsApp</a>
        </p>
        <p>Please enable JavaScript for the full ALARA experience.</p>
      </div>
    </noscript>
  `

  if (!/<noscript>/i.test(out)) {
    out = out.replace('<div id="root"></div>', `<div id="root"></div>${noscript}`)
  }

  return out
}

function writeRouteShell(dist, route, template, origin) {
  const html = injectRouteMeta(template, route, origin)
  if (route.path === '/') {
    fs.writeFileSync(path.join(dist, 'index.html'), html)
    return
  }
  // Prefer foo.html over foo/index.html so GitHub Pages serves /foo with HTTP 200
  // (no 301 redirect to /foo/).
  const rel = `${route.path.replace(/^\//, '')}.html`
  const outPath = path.join(dist, rel)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, html)
}

export function generateSeoArtifacts({ distDir, origin, customDomain }) {
  const dist = distDir || path.join(rootDir, 'dist')
  const site = (origin || 'https://alarasalon.com').replace(/\/$/, '')

  if (!fs.existsSync(dist)) {
    throw new Error(`SEO artifacts: dist not found at ${dist}`)
  }

  fs.writeFileSync(path.join(dist, '.nojekyll'), '')
  if (customDomain) {
    fs.writeFileSync(path.join(dist, 'CNAME'), `${customDomain}\n`)
  }

  const indexPath = path.join(dist, 'index.html')
  if (!fs.existsSync(indexPath)) {
    throw new Error('SEO artifacts: dist/index.html missing')
  }
  const template = fs.readFileSync(indexPath, 'utf8')

  // SPA fallback for truly unknown URLs (must remain noindex-friendly via app NotFound)
  fs.writeFileSync(path.join(dist, '404.html'), template)

  const services = loadServiceRoutes()
  const blogs = loadBlogRoutes()
  const pages = [...staticRoutes(), ...services, ...blogs]

  // Prefer /services/bridal-makeup; /bridal is a redirect shell only (not in sitemap)
  const sitemapRoutes = pages.filter((r) => r.path !== '/bridal')

  for (const route of pages) {
    writeRouteShell(dist, route, template, site)
  }

  // Soft redirect shells for legacy bridal URLs → /bridal-makeup-kasaragod
  const bridalCanonical = pages.find((r) => r.path === '/bridal-makeup-kasaragod')
  if (bridalCanonical) {
    const makeRedirect = (fromPath) => {
      const redirectHtml = injectRouteMeta(
        template,
        {
          ...bridalCanonical,
          path: fromPath,
          title: bridalCanonical.title,
          description: bridalCanonical.description,
        },
        site,
      ).replace(
        /<link rel="canonical" href="[^"]*" \/>/,
        `<link rel="canonical" href="${site}/bridal-makeup-kasaragod" />
    <meta http-equiv="refresh" content="0;url=${site}/bridal-makeup-kasaragod" />`,
      )
      const rel = `${fromPath.replace(/^\//, '')}.html`
      const outPath = path.join(dist, rel)
      fs.mkdirSync(path.dirname(outPath), { recursive: true })
      fs.writeFileSync(outPath, redirectHtml)
    }
    makeRedirect('/bridal')
    makeRedirect('/services/bridal-makeup')
  }

  const lastmod = new Date().toISOString().slice(0, 10)
  const urls = sitemapRoutes
    .filter((r) => r.path !== '/bridal' && r.path !== '/services/bridal-makeup')
    .map((route) => {
      const loc = route.path === '/' ? `${site}/` : `${site}${route.path}`
      return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${route.changefreq}</changefreq><priority>${route.priority}</priority></url>`
    })
    .join('\n')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
  fs.writeFileSync(path.join(rootDir, 'public/sitemap.xml'), sitemap)

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
  fs.writeFileSync(path.join(dist, 'robots.txt'), robots)
  fs.writeFileSync(path.join(rootDir, 'public/robots.txt'), robots)

  return {
    routeCount: pages.length + 2,
    sitemapCount: sitemapRoutes.filter(
      (r) => r.path !== '/bridal' && r.path !== '/services/bridal-makeup',
    ).length,
  }
}

// Allow direct CLI: node scripts/seo-artifacts.mjs
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('seo-artifacts.mjs')) {
  const siteUrl = process.env.VITE_SITE_URL || 'https://alarasalon.com'
  const customDomain = process.env.VITE_CUSTOM_DOMAIN || 'alarasalon.com'
  const result = generateSeoArtifacts({
    origin: siteUrl,
    customDomain,
  })
  console.log(
    `SEO artifacts: ${result.sitemapCount} sitemap URLs, ${result.routeCount} HTML shells`,
  )
}

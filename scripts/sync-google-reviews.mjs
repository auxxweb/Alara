/**
 * Sync Google reviews for ALARA into src/data/googleReviews.json
 * Newest reviews first. Cap at 50 stored reviews.
 *
 *   GOOGLE_PLACES_API_KEY=... npm run sync:reviews
 *   npm run sync:reviews
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const outFile = path.join(root, 'src/data/googleReviews.json')
const MAX_REVIEWS = 50

const PLACE = {
  name: 'ALARA Beauty Parlour & Wellness Centre',
  featureId: '0x3ba48316d35abb21:0xbfe25a4571a076c9',
  mapsUrl:
    'https://www.google.com/maps/place/ALARA,+Maryam+Trade+Centre,+KMC+32%2F2350+D8,+MG+Rd,+opp.+Kasargod+Head+Post+Office,+Kasaragod,+Kerala+671121/data=!4m2!3m1!1s0x3ba48316d35abb21:0xbfe25a4571a076c9',
  reviewsUrl: 'https://share.google/6iLpTKewdrxz0oFai',
  profileUrl: 'https://share.google/MSZCqYWDIACsd7LqR',
  writeReviewUrl: 'https://g.page/r/Ccl2oHFFWuK_EBM/review',
}

function relativeTimeSortKey(relative = '') {
  const t = relative.toLowerCase().trim()
  if (!t) return Number.MAX_SAFE_INTEGER
  if (t.includes('just now') || t.includes('a moment')) return 0
  const num = Number((t.match(/(\d+)/) || [])[1] || 1)
  if (t.includes('second')) return num * 1000
  if (t.includes('minute')) return num * 60_000
  if (t.includes('hour')) return num * 3_600_000
  if (t.includes('day')) return num * 86_400_000
  if (t.includes('week')) return num * 7 * 86_400_000
  if (t.includes('month')) return num * 30 * 86_400_000
  if (t.includes('year')) return num * 365 * 86_400_000
  return Number.MAX_SAFE_INTEGER
}

async function fetchViaPlacesApi(apiKey, placeId) {
  const id = placeId || (await findPlaceId(apiKey))
  if (!id) throw new Error('Could not resolve Google Place ID')

  const fields = [
    'id',
    'displayName',
    'rating',
    'userRatingCount',
    'googleMapsUri',
    'reviews',
  ].join(',')

  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(id)}?languageCode=en`
  const res = await fetch(url, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': fields,
    },
  })
  if (!res.ok) throw new Error(`Places API ${res.status}: ${await res.text()}`)
  const data = await res.json()
  const reviews = (data.reviews || []).map((r, i) => {
    const relativeTime = r.relativePublishTimeDescription || ''
    return {
      id: r.name || `places-${i}`,
      authorName: r.authorAttribution?.displayName || 'Google user',
      authorUrl: r.authorAttribution?.uri || '',
      profilePhotoUrl: r.authorAttribution?.photoUri || '',
      rating: r.rating || 5,
      text: (r.text?.text || r.originalText?.text || '').trim(),
      relativeTime,
      publishTime: r.publishTime || '',
      sortKey: r.publishTime
        ? Date.now() - new Date(r.publishTime).getTime()
        : relativeTimeSortKey(relativeTime),
      source: 'google',
    }
  })

  return normalizePayload({
    placeId: data.id || id,
    placeName: data.displayName?.text || PLACE.name,
    rating: data.rating ?? null,
    userRatingCount: data.userRatingCount ?? null,
    mapsUrl: data.googleMapsUri || PLACE.mapsUrl,
    source: 'places-api',
    reviews,
  })
}

async function findPlaceId(apiKey) {
  if (process.env.GOOGLE_PLACE_ID) {
    return process.env.GOOGLE_PLACE_ID.replace(/^places\//, '')
  }
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'places.id,places.displayName',
    },
    body: JSON.stringify({
      textQuery: 'ALARA Beauty Parlour Wellness Centre MG Road Kasaragod',
      maxResultCount: 3,
    }),
  })
  if (!res.ok) throw new Error(`Place search ${res.status}: ${await res.text()}`)
  const data = await res.json()
  return data.places?.[0]?.id?.replace(/^places\//, '') || null
}

async function fetchViaPuppeteer() {
  const chrome =
    process.env.CHROME_PATH ||
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--lang=en-US,en'],
  })

  try {
    const page = await browser.newPage()
    await page.setUserAgent(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    )
    await page.setViewport({ width: 1400, height: 1000 })
    await page.goto(PLACE.mapsUrl, { waitUntil: 'networkidle2', timeout: 90000 })
    await new Promise((r) => setTimeout(r, 3000))

    await page.evaluate(() => {
      const el = [...document.querySelectorAll('button,div[role="tab"],a')].find(
        (n) =>
          /^Reviews$/i.test((n.textContent || '').trim()) ||
          /Reviews/i.test(n.getAttribute('aria-label') || ''),
      )
      el?.click()
    })
    await new Promise((r) => setTimeout(r, 3500))

    // Sort by newest if a sort control exists
    try {
      await page.evaluate(() => {
        const sortBtn = [...document.querySelectorAll('button')].find((b) =>
          /sort|most relevant|newest/i.test(b.textContent || ''),
        )
        sortBtn?.click()
      })
      await new Promise((r) => setTimeout(r, 800))
      await page.evaluate(() => {
        const newest = [...document.querySelectorAll('div[role="menuitemradio"], li, button, div[role="option"]')].find(
          (el) => /newest/i.test(el.textContent || ''),
        )
        newest?.click()
      })
      await new Promise((r) => setTimeout(r, 1500))
    } catch {
      /* ignore */
    }

    // Scroll the reviews feed to load more
    for (let i = 0; i < 25; i++) {
      await page.evaluate(() => {
        const feed =
          document.querySelector('div.m6QErb.DxyBCb.kA9KIf.dS8AEf') ||
          document.querySelector('[role="main"]') ||
          document.scrollingElement
        if (feed) feed.scrollTop = feed.scrollHeight
      })
      await new Promise((r) => setTimeout(r, 450))
    }

    for (let i = 0; i < 15; i++) {
      const clicked = await page.evaluate(() => {
        const btn = [...document.querySelectorAll('button')].find((b) =>
          /^(More|See more)$/i.test((b.textContent || '').trim()),
        )
        if (btn) {
          btn.click()
          return true
        }
        return false
      })
      if (!clicked) break
      await new Promise((r) => setTimeout(r, 250))
    }

    const scraped = await page.evaluate(() => {
      const headerText = document.body.innerText.slice(0, 4000)
      const ratingMatch =
        headerText.match(/(\d(?:\.\d)?)\s*\((\d[\d,]*)\)/) ||
        headerText.match(/(\d(?:\.\d)?)\s*stars?/i)
      const cards = [...document.querySelectorAll('[data-review-id]')]
      const reviews = []
      const seen = new Set()

      for (const card of cards) {
        const name =
          card.querySelector('.d4r55')?.textContent?.trim() ||
          card
            .querySelector('button[aria-label]')
            ?.getAttribute('aria-label')
            ?.replace(/\s*Photo$/i, '')
            ?.trim() ||
          'Google user'
        const stars =
          card
            .querySelector('[role="img"][aria-label*="star"]')
            ?.getAttribute('aria-label') || ''
        const rating = Number((stars.match(/(\d)/) || [])[1] || 5)
        let text =
          card.querySelector('.wiI7pd')?.textContent?.trim() ||
          card.querySelector('.MyEned')?.textContent?.trim() ||
          ''
        text = text.replace(/\s*…\s*$/, '').replace(/\s+/g, ' ').trim()
        const relativeTime = card.querySelector('.rsqaWe')?.textContent?.trim() || ''
        if (!text || text.length < 12) continue
        const key = `${name}::${text.slice(0, 100)}`
        if (seen.has(key)) continue
        seen.add(key)
        reviews.push({ name, rating, text, relativeTime })
      }

      return {
        rating: ratingMatch ? Number(ratingMatch[1]) : null,
        userRatingCount: ratingMatch?.[2]
          ? Number(String(ratingMatch[2]).replace(/,/g, ''))
          : null,
        reviews,
      }
    })

    return normalizePayload({
      placeId: PLACE.featureId,
      placeName: PLACE.name,
      rating: scraped.rating,
      userRatingCount: scraped.userRatingCount ?? scraped.reviews.length,
      mapsUrl: PLACE.mapsUrl,
      source: 'maps-scrape',
      reviews: scraped.reviews.map((r, i) => ({
        id: `google-${i}`,
        authorName: r.name,
        authorUrl: '',
        profilePhotoUrl: '',
        rating: r.rating,
        text: r.text,
        relativeTime: r.relativeTime,
        publishTime: '',
        sortKey: relativeTimeSortKey(r.relativeTime),
        source: 'google',
      })),
    })
  } finally {
    await browser.close()
  }
}

function normalizePayload(partial) {
  const reviews = [...partial.reviews]
    .filter((r) => r.text?.trim())
    .sort((a, b) => (a.sortKey ?? 0) - (b.sortKey ?? 0))
    .slice(0, MAX_REVIEWS)
    .map((r, i) => ({ ...r, id: r.id || `google-${i}` }))

  return {
    placeId: partial.placeId,
    placeName: partial.placeName,
    rating: partial.rating,
    userRatingCount: partial.userRatingCount,
    mapsUrl: partial.mapsUrl,
    reviewsUrl: PLACE.reviewsUrl,
    profileUrl: PLACE.profileUrl,
    writeReviewUrl: PLACE.writeReviewUrl,
    fetchedAt: new Date().toISOString(),
    source: partial.source,
    reviews,
  }
}

function writePayload(payload) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, `${JSON.stringify(payload, null, 2)}\n`)
  console.log(
    `Wrote ${payload.reviews.length} reviews (newest first) → ${path.relative(root, outFile)} (${payload.source})`,
  )
}

async function main() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || process.env.GOOGLE_MAPS_API_KEY
  console.log(apiKey ? 'Syncing via Google Places API…' : 'Syncing via Maps scrape…')
  const payload = apiKey
    ? await fetchViaPlacesApi(apiKey, process.env.GOOGLE_PLACE_ID)
    : await fetchViaPuppeteer()

  if (!payload.reviews.length) {
    console.warn('No reviews captured — keeping existing file if present.')
    if (fs.existsSync(outFile)) return
  }
  writePayload(payload)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

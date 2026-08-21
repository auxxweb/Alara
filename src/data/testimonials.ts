import googleReviewsData from './googleReviews.json'

export type GoogleReview = {
  id: string
  authorName: string
  authorUrl?: string
  profilePhotoUrl?: string
  rating: number
  text: string
  relativeTime?: string
  publishTime?: string
  /** Lower = more recent (for sorting). */
  sortKey?: number
  source: 'google'
}

export type GoogleReviewsPayload = {
  placeId: string
  placeName: string
  rating: number | null
  userRatingCount: number | null
  mapsUrl: string
  reviewsUrl: string
  profileUrl: string
  fetchedAt: string
  source: string
  reviews: GoogleReview[]
}

/** Parse Google relative times into a sortable age (ms). Smaller = newer. */
export function relativeTimeSortKey(relative?: string): number {
  if (!relative) return Number.MAX_SAFE_INTEGER
  const t = relative.toLowerCase().trim()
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

export const googleReviews = googleReviewsData as GoogleReviewsPayload

/** Google reviews, newest first (max available from sync, capped in UI). */
export const testimonials: Array<{
  id: string
  name: string
  rating: number
  review: string
  relativeTime?: string
  isPlaceholder: boolean
  source: 'google'
}> = [...googleReviews.reviews]
  .map((r) => ({
    ...r,
    sortKey: r.sortKey ?? relativeTimeSortKey(r.relativeTime),
  }))
  .sort((a, b) => (a.sortKey ?? 0) - (b.sortKey ?? 0))
  .map((r) => ({
    id: r.id,
    name: r.authorName,
    rating: r.rating,
    review: r.text,
    relativeTime: r.relativeTime,
    isPlaceholder: false,
    source: 'google' as const,
  }))

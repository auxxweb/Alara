import { useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { googleReviews, testimonials } from '@/data/testimonials'
import { contact } from '@/data/contact'

type Props = {
  /** Max reviews to show (Testimonials uses 50). */
  limit?: number
  className?: string
  showSummary?: boolean
}

const AVATAR_COLORS = [
  '#EA4335',
  '#4285F4',
  '#FBBC05',
  '#34A853',
  '#A142F4',
  '#FF6D01',
]

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'G'
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function avatarColor(name: string) {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = (hash + name.charCodeAt(i) * 17) % AVATAR_COLORS.length
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

function GoogleStars({
  rating,
  size = 16,
}: {
  rating: number
  size?: number
}) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < Math.round(rating)
        return (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path
              d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
              fill={filled ? '#FBBC04' : '#E8EAED'}
            />
          </svg>
        )
      })}
    </div>
  )
}

function GoogleMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

function ReviewCard({
  name,
  rating,
  review,
  relativeTime,
}: {
  name: string
  rating: number
  review: string
  relativeTime?: string
}) {
  const [expanded, setExpanded] = useState(false)
  const long = review.length > 220
  const body = !long || expanded ? review : `${review.slice(0, 220).trim()}…`

  return (
    <article className="flex flex-col rounded-2xl border border-[#dadce0] bg-white p-5 shadow-[0_1px_2px_rgba(60,64,67,0.12),0_1px_3px_rgba(60,64,67,0.16)] sm:p-6">
      <header className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: avatarColor(name) }}
          aria-hidden
        >
          {initials(name)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-[15px] font-medium leading-tight text-[#202124]">
                {name}
              </p>
              <p className="mt-0.5 text-xs text-[#70757a]">
                {relativeTime ? `${relativeTime} · ` : null}
                Posted on Google
              </p>
            </div>
            <GoogleMark className="mt-0.5 h-4 w-4 shrink-0 opacity-90" />
          </div>
          <div className="mt-2">
            <GoogleStars rating={rating} size={14} />
          </div>
        </div>
      </header>

      <p className="mt-3 flex-1 text-[14px] leading-[1.55] text-[#3c4043]">
        {body}
      </p>
      {long ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 self-start text-[13px] font-medium text-[#1a73e8] hover:underline"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      ) : null}
    </article>
  )
}

export function GoogleReviewsGrid({
  limit,
  className = '',
  showSummary = true,
}: Props) {
  const items = limit ? testimonials.slice(0, limit) : testimonials
  const rating = googleReviews.rating
  const count = googleReviews.userRatingCount ?? testimonials.length

  return (
    <div className={className}>
      {showSummary ? (
        <div className="mb-8 overflow-hidden rounded-2xl border border-[#dadce0] bg-white shadow-[0_1px_2px_rgba(60,64,67,0.12),0_1px_3px_rgba(60,64,67,0.16)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dadce0] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <GoogleMark className="h-7 w-7" />
              <div>
                <p className="text-[15px] font-medium text-[#202124]">
                  Google reviews
                </p>
                <p className="text-xs text-[#70757a]">
                  From {googleReviews.placeName} · newest first
                </p>
              </div>
            </div>
            <a
              href={contact.links.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dadce0] px-3.5 py-1.5 text-[13px] font-medium text-[#1a73e8] transition hover:bg-[#f8f9fa]"
            >
              <GoogleMark className="h-3.5 w-3.5" />
              View on Google
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 px-5 py-5 sm:px-6">
            <div className="flex items-end gap-2">
              <p className="text-[48px] font-normal leading-none tracking-tight text-[#202124]">
                {rating != null ? rating.toFixed(1) : '—'}
              </p>
              <div className="mb-1.5">
                <GoogleStars rating={rating ?? 5} size={18} />
                <p className="mt-1 text-xs text-[#70757a]">
                  {count} review{count === 1 ? '' : 's'} on Google
                </p>
              </div>
            </div>
            <p className="max-w-md text-[13px] leading-relaxed text-[#5f6368]">
              Real customer reviews imported from ALARA’s Google Business
              Profile. Newest reviews appear first.
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <ReviewCard
            key={item.id}
            name={item.name}
            rating={item.rating}
            review={item.review}
            relativeTime={item.relativeTime}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={contact.links.googleWriteReview}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1a73e8] px-5 py-2.5 text-[14px] font-medium text-white shadow-sm transition hover:bg-[#1765cc]"
        >
          Write a review
        </a>
        <a
          href={contact.links.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dadce0] bg-white px-5 py-2.5 text-[14px] font-medium text-[#1a73e8] transition hover:bg-[#f8f9fa]"
        >
          See all on Google
        </a>
        <ButtonLink
          to={contact.links.googleBusiness}
          external
          variant="ghost"
          trackName="google_profile_open"
          className="!rounded-full"
        >
          Google profile
        </ButtonLink>
      </div>
    </div>
  )
}

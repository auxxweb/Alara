import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GoogleReviewsGrid } from '@/components/reviews/GoogleReviewsGrid'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { useEnquiry } from '@/context/EnquiryContext'
import { contact } from '@/data/contact'
import { images } from '@/data/images'
import { googleReviews } from '@/data/testimonials'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

export default function Testimonials() {
  const { openEnquiry } = useEnquiry()
  const ratingLabel =
    googleReviews.rating != null
      ? `${googleReviews.rating.toFixed(1)} on Google`
      : 'Google reviews'

  return (
    <>
      <SEO
        title={pageSeo.testimonials.title}
        description={pageSeo.testimonials.description}
        keywords={pageSeo.testimonials.keywords}
        path={pageSeo.testimonials.path}
        image={pageSeo.testimonials.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Testimonials', path: '/testimonials' },
        ])}
      />

      <PageHero
        eyebrow="Google reviews"
        title="What guests say about ALARA."
        subtitle={`Real reviews synced from Google Business Profile — ${ratingLabel}. Read more or leave your own after a visit.`}
        backgroundImage={images.pageHeroes.testimonials}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <ButtonLink
            to={contact.links.googleReviews}
            external
            showArrow
            trackName="testimonials_google"
          >
            OPEN GOOGLE REVIEWS
          </ButtonLink>
          <Button variant="secondary" onClick={() => openEnquiry()}>
            BOOK YOUR VISIT
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="From Google"
            title="What guests say on Google."
            subtitle="Reviews below match Google’s Business Profile format — real names, star ratings, and unverified comments from visitors."
          />
          <div className="mt-14">
            <GoogleReviewsGrid limit={50} />
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream py-20 md:py-28">
        <div className="relative mx-auto max-w-3xl text-center">
          <FloralCorner className="absolute -left-4 top-0 hidden h-32 w-32 sm:block" />
          <SectionHeading
            align="center"
            eyebrow="Share yours"
            title="Loved your visit? Leave a Google review."
            subtitle="Your note on Google helps someone in Kasaragod find the right parlour — and helps us keep raising the standard."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={contact.links.googleWriteReview}
              external
              showArrow
              trackName="testimonials_write_review"
            >
              WRITE A REVIEW
            </ButtonLink>
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.general)}
              external
              variant="secondary"
              trackName="testimonials_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

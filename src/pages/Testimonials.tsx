import { Star } from 'lucide-react'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { contact } from '@/data/contact'
import { images } from '@/data/images'
import { testimonials } from '@/data/testimonials'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

export default function Testimonials() {
  const { openEnquiry } = useEnquiry()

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
        eyebrow="Kind words"
        title="What it feels like to be looked after."
        subtitle="We would rather you read real Google reviews than a wall of invented praise. The notes below are sample guest-style copy until verified quotes are published."
        backgroundImage={images.pageHeroes.testimonials}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-3">
          <ButtonLink
            to={contact.links.googleReviews}
            external
            showArrow
            trackName="testimonials_google"
          >
            GOOGLE REVIEWS
          </ButtonLink>
          <Button variant="secondary" onClick={() => openEnquiry()}>
            BOOK YOUR VISIT
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Guest notes"
            title="Sample voices, while we gather the real ones."
            subtitle="These cards use generic names from our placeholder set. They are not presented as verified customer quotes."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {testimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-lg border border-burgundy/10 bg-cream p-8"
              >
                <div className="flex gap-1" aria-label={`${item.rating} out of 5`}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-champagne text-champagne"
                    />
                  ))}
                </div>
                <p className="mt-5 flex-1 font-serif text-2xl leading-snug text-burgundy-deep">
                  “{item.review}”
                </p>
                <div className="mt-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                    {item.service ? (
                      <p className="text-xs uppercase tracking-[0.14em] text-burgundy/50">
                        {item.service}
                      </p>
                    ) : null}
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-ink/35">
                    Sample copy
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            align="center"
            eyebrow="Google"
            title="Read — or leave — a review."
            subtitle="The most useful words are the ones written after a real appointment. We welcome yours."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={contact.links.googleReviews}
              external
              showArrow
              trackName="testimonials_google_mid"
            >
              OPEN GOOGLE REVIEWS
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

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute right-0 top-0 w-52" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Become the next story we are proud of.
          </h2>
          <p className="mt-5 text-ivory/70">
            Book on WhatsApp. After your visit, if the experience moved you,
            Google is the kindest place to say so.
          </p>
          <div className="mt-8">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="testimonials_cta_whatsapp"
            >
              WHATSAPP TO BOOK
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

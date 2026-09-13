import { Link } from 'react-router-dom'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { SEO, StructuredData } from '@/components/seo/SEO'
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from '@/components/seo/schema'
import { Accordion } from '@/components/ui/Accordion'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import {
  getLandingById,
  type CommercialLanding,
} from '@/data/commercialLandings'
import { getPostBySlug } from '@/data/blog'
import { getServiceBySlug } from '@/data/services'
import { contact } from '@/data/contact'
import { createWhatsAppLink } from '@/utils/whatsapp'
import NotFound from '@/pages/NotFound'

type Props = { landingId: string }

export default function CommercialLandingPage({ landingId }: Props) {
  const landing = getLandingById(landingId)
  const { openEnquiry } = useEnquiry()

  if (!landing) return <NotFound />

  const service = landing.serviceSlug
    ? getServiceBySlug(landing.serviceSlug)
    : undefined

  const relatedPosts = (landing.relatedArticleSlugs || [])
    .map((slug) => getPostBySlug(slug))
    .filter((p) => p != null)

  const serviceName =
    landing.id === 'keratin'
      ? 'Keratin Treatment'
      : landing.id === 'smoothening'
        ? 'Hair Smoothening'
        : landing.id === 'nanoplastia'
          ? 'Nanoplastia Hair Treatment'
          : service?.name || landing.h1

  const schema: Record<string, unknown>[] = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: landing.h1, path: landing.path },
    ]) as Record<string, unknown>,
    faqSchema(
      landing.faqs.map((f) => ({
        question: f.question,
        answer: f.answer,
      })),
    ) as Record<string, unknown>,
  ]

  if (service) {
    schema.push(
      serviceSchema({
        name: serviceName,
        description: landing.description,
        slug: service.slug,
        urlPath: landing.path,
        image: landing.image,
      }) as Record<string, unknown>,
    )
  }

  return (
    <>
      <SEO
        title={landing.title}
        description={landing.description}
        keywords={landing.keywords}
        path={landing.path}
        image={landing.image}
      />
      <StructuredData data={schema} />

      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: landing.h1 },
        ]}
      />

      <PageHero
        eyebrow={landing.eyebrow}
        title={landing.h1}
        subtitle={landing.subtitle}
        backgroundImage={landing.image}
      />

      <CtaBar
        landing={landing}
        onEnquire={() =>
          openEnquiry({
            service: landing.h1,
            message: landing.primaryWhatsApp,
          })
        }
      />

      <section className="section-pad bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6">
          {landing.intro.map((p) => (
            <p
              key={p.slice(0, 40)}
              className="text-base leading-relaxed text-ink/80 md:text-lg"
            >
              {p}
            </p>
          ))}
          <p className="text-sm text-ink/60">
            Visit {contact.shortName} at {contact.address.line3},{' '}
            {contact.address.line4}. Open {contact.hoursShort}.
          </p>
        </div>
      </section>

      {landing.sections.map((section) => (
        <section
          key={section.heading}
          className="section-pad border-t border-burgundy/10 bg-cream py-16 md:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl text-burgundy-deep md:text-4xl">
              {section.heading}
            </h2>
            <div className="mt-6 space-y-4">
              {section.body.map((p) => (
                <p
                  key={p.slice(0, 40)}
                  className="text-base leading-relaxed text-ink/75 md:text-lg"
                >
                  {p}
                </p>
              ))}
            </div>
            {section.bullets?.length ? (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {section.bullets.map((item) => (
                  <li
                    key={item}
                    className="border-t border-burgundy/15 pt-3 font-serif text-lg text-burgundy-deep"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}

      <section className="section-pad bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked questions"
          />
          <div className="mt-10">
            <Accordion
              items={landing.faqs.map((f, i) => ({
                id: `${landing.id}-faq-${i}`,
                question: f.question,
                answer: f.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 ? (
        <section className="section-pad bg-cream py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Guides"
              title="Helpful reading before you book"
            />
            <ul className="mt-8 space-y-4">
              {relatedPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                  >
                    {post.title} →
                  </Link>
                  <p className="mt-1 text-sm text-ink/60">{post.excerpt}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section-pad bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Explore" title="Related at ALARA" />
          <ul className="mt-8 space-y-3">
            {landing.related.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                >
                  {link.label} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute bottom-0 left-0 w-52 rotate-180" tone="gold" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Ready to talk with ALARA?
          </h2>
          <p className="mt-5 text-ivory/70">
            WhatsApp or call — tell us what you need and we will guide the next
            step for your visit in Kasaragod.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={createWhatsAppLink(landing.primaryWhatsApp)}
              external
              variant="gold"
              showArrow
              trackName={`landing_wa_${landing.id}`}
            >
              WHATSAPP ALARA
            </ButtonLink>
            <ButtonLink
              to={`tel:${contact.phoneTel}`}
              external
              variant="ghost"
              trackName={`landing_call_${landing.id}`}
            >
              CALL {contact.phoneDisplay}
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              VISIT / CONTACT
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

function CtaBar({
  landing,
  onEnquire,
}: {
  landing: CommercialLanding
  onEnquire: () => void
}) {
  return (
    <section className="section-pad bg-ivory py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
        <Button showArrow onClick={onEnquire}>
          {landing.ctaLabel}
        </Button>
        <ButtonLink
          to={createWhatsAppLink(landing.primaryWhatsApp)}
          external
          variant="secondary"
          trackName={`landing_mid_wa_${landing.id}`}
        >
          WHATSAPP ALARA
        </ButtonLink>
        <ButtonLink
          to={`tel:${contact.phoneTel}`}
          external
          variant="secondary"
          trackName={`landing_mid_call_${landing.id}`}
        >
          CALL
        </ButtonLink>
      </div>
    </section>
  )
}

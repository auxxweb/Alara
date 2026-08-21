import { useMemo, useState } from 'react'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema, faqSchema } from '@/components/seo/schema'
import { Accordion } from '@/components/ui/Accordion'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { faqs, type FAQItem } from '@/data/faq'
import { images } from '@/data/images'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

const filters = ['all', 'appointments', 'services', 'location', 'policies'] as const
type Filter = (typeof filters)[number]

const labels: Record<Filter, string> = {
  all: 'All',
  appointments: 'Appointments',
  services: 'Services',
  location: 'Location',
  policies: 'Policies',
}

export default function FAQ() {
  const { openEnquiry } = useEnquiry()
  const [filter, setFilter] = useState<Filter>('all')
  const items: FAQItem[] =
    filter === 'all' ? faqs : faqs.filter((f) => f.category === filter)

  const schema = useMemo(
    () => [
      faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer }))),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'FAQ', path: '/faq' },
      ]),
    ],
    [],
  )

  return (
    <>
      <SEO
        title={pageSeo.faq.title}
        description={pageSeo.faq.description}
        keywords={pageSeo.faq.keywords}
        path={pageSeo.faq.path}
        image={pageSeo.faq.image}
      />
      <StructuredData data={schema} />

      <PageHero
        eyebrow="Questions"
        title="The things guests ask before they walk in."
        subtitle="Hours, bookings, bridal timing and how to find us. If your question is not here, WhatsApp ALARA — we reply personally."
        backgroundImage={images.pageHeroes.faq}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          <Button showArrow onClick={() => openEnquiry()}>
            BOOK NOW
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Answers"
            title="Open a question. Close it when you are ready."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {filters.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={[
                  'rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition',
                  filter === key
                    ? 'bg-burgundy text-ivory'
                    : 'border border-burgundy/20 text-burgundy hover:border-burgundy',
                ].join(' ')}
              >
                {labels[key]}
              </button>
            ))}
          </div>
          <div className="mt-8">
            <Accordion
              items={items.map((item) => ({
                id: item.id,
                question: item.question,
                answer: item.answer,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute right-0 bottom-0 w-52" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Still wondering?
          </h2>
          <p className="mt-5 text-ivory/70">
            Send the question as it is. We would rather answer than let you
            guess.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.general)}
              external
              variant="gold"
              showArrow
              trackName="faq_cta_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              CONTACT DETAILS
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

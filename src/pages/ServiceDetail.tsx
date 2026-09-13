import { Link, useParams } from 'react-router-dom'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/components/seo/schema'
import { Accordion } from '@/components/ui/Accordion'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { getServiceBySlug, services } from '@/data/services'
import { pathForServiceSlug } from '@/data/commercialLandings'
import { createWhatsAppLink } from '@/utils/whatsapp'
import NotFound from '@/pages/NotFound'

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const service = slug ? getServiceBySlug(slug) : undefined
  const { openEnquiry } = useEnquiry()

  if (!service) return <NotFound />

  const others = services.filter((s) => s.id !== service.id).slice(0, 3)
  const faqItems = [
    {
      id: `${service.id}-who`,
      question: 'Who is this for?',
      answer: service.whoFor,
    },
    {
      id: `${service.id}-includes`,
      question: 'What can I enquire about?',
      answer: `This category includes ${service.services.join(', ')}. We will confirm the right option for you during booking.`,
    },
    {
      id: `${service.id}-book`,
      question: 'How do I book?',
      answer:
        'WhatsApp ALARA with the look or treatment you have in mind, or send an enquiry. We will confirm your appointment personally. Walk-ins are welcome when availability allows.',
    },
  ]

  return (
    <>
      <SEO
        title={service.seoTitle}
        description={service.seoDescription}
        keywords={`${service.name}, best salon in Kasaragod, ALARA Beauty Parlour, beauty parlour Kasaragod, MG Road salon`}
        path={`/services/${service.slug}`}
        image={service.image}
      />
      <StructuredData
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
          serviceSchema({
            name: service.name,
            description: service.description,
            slug: service.slug,
            image: service.image,
          }),
          faqSchema(
            faqItems.map((item) => ({
              question: item.question,
              answer: item.answer,
            })),
          ),
        ]}
      />

      <PageHero
        eyebrow={`${service.number} · ${service.shortName}`}
        title={service.name}
        subtitle={service.description}
        backgroundImage={service.image}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button
            showArrow
            onClick={() =>
              openEnquiry({
                service: service.name,
                message: service.whatsappMessage,
              })
            }
          >
            {service.cta}
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="The experience"
              title="Considered, personal, never rushed."
              subtitle={service.whoFor}
            />
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button
                onClick={() =>
                  openEnquiry({
                    service: service.name,
                    message: service.whatsappMessage,
                  })
                }
                showArrow
              >
                BOOK THIS SERVICE
              </Button>
              <ButtonLink to="/offers" variant="secondary">
                VIEW OFFERS
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {service.benefits.map((benefit) => (
              <li
                key={benefit}
                className="border-t border-burgundy/15 pt-5 text-sm leading-relaxed text-ink/75 md:text-base"
              >
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The menu"
            title={`What sits inside ${service.shortName.toLowerCase()}.`}
            subtitle="Share which of these you would like — we will guide the rest."
          />
          <ul className="mt-14 grid gap-px bg-burgundy/10 sm:grid-cols-2">
            {service.services.map((item, index) => (
              <li
                key={item}
                className="flex items-center gap-4 bg-cream px-5 py-6"
              >
                <span className="font-serif text-champagne">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-serif text-xl text-burgundy-deep">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Before you book"
            title="A few things guests often ask."
          />
          <div className="mt-10">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Also at ALARA" title="Continue exploring." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.id}
                to={pathForServiceSlug(item.slug)}
                className="group overflow-hidden rounded-lg bg-ivory"
              >
                <img
                  src={item.image}
                  alt={`${item.name} at ALARA Beauty Parlour, Kasaragod`}
                  className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={640}
                  height={400}
                />
                <div className="p-5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/60">
                    {item.number}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-burgundy-deep">
                    {item.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute bottom-0 left-0 w-52 rotate-180" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Ready for {service.shortName.toLowerCase()}?
          </h2>
          <p className="mt-5 text-ivory/70">
            Message ALARA on WhatsApp. Tell us the date you have in mind — we
            will take it from there.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={createWhatsAppLink(service.whatsappMessage)}
              external
              variant="gold"
              showArrow
              trackName={`service_cta_${service.id}`}
            >
              WHATSAPP ALARA
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              VISIT THE SALON
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

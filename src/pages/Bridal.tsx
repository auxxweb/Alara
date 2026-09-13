import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { contact } from '@/data/contact'
import { images } from '@/data/images'
import { getServiceBySlug } from '@/data/services'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

const journey = [
  {
    number: '01',
    title: 'Consultation',
    body: 'Outfit, jewellery, photography, and the finish you love. We listen first so the look feels like you.',
  },
  {
    number: '02',
    title: 'Trial',
    body: 'When time allows, a trial refines colour, coverage and mood — so the wedding morning feels calm, not experimental.',
  },
  {
    number: '03',
    title: 'Your day',
    body: 'HD, long-wear artistry for ceremony, engagement or reception. You arrive. ALARA takes care of the rest.',
  },
]

export default function Bridal() {
  const { openEnquiry } = useEnquiry()
  const bridal = getServiceBySlug('bridal-makeup')

  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Bridal Makeup', path: '/services/bridal-makeup' },
    ]),
    ...(bridal
      ? [
          serviceSchema({
            name: bridal.name,
            description: bridal.description,
            slug: bridal.slug,
            image: bridal.image,
          }),
          faqSchema([
            {
              question: 'Who is bridal makeup for?',
              answer: bridal.whoFor,
            },
            {
              question: 'What bridal makeup options can I enquire about?',
              answer: `This category includes ${bridal.services.join(', ')}. We confirm the right look during consultation.`,
            },
            {
              question: 'How do I book bridal makeup at ALARA?',
              answer:
                'WhatsApp ALARA with your wedding date and preferred look, or send an enquiry from the website. We confirm appointments personally.',
            },
          ]),
        ]
      : []),
  ]

  return (
    <>
      <SEO
        title={pageSeo.bridal.title}
        description={pageSeo.bridal.description}
        keywords={pageSeo.bridal.keywords}
        path={pageSeo.bridal.path}
        image={pageSeo.bridal.image}
      />
      <StructuredData data={schema} />

      <PageHero
        eyebrow="Bridal at ALARA"
        title="Bridal Makeup in Kasaragod"
        subtitle="Your day. Your beauty. Your ALARA — HD, celebrity-inspired and engagement looks, composed with a calm, premium hand on MG Road."
        backgroundImage={images.pageHeroes.bridal}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button
            showArrow
            onClick={() =>
              openEnquiry({
                service: 'Bridal Makeup',
                message: defaultWhatsAppMessages.bridal,
              })
            }
          >
            BOOK A CONSULTATION
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="For the bride"
              title="A composed bridal journey — not a rushed morning."
              subtitle={bridal?.whoFor}
            />
            <p className="mt-8 text-base leading-relaxed text-ink/70">
              {bridal?.description} We recommend enquiring early so consultation,
              trial and wedding-day timing can be planned with ease.
            </p>
          </div>
          <ul className="space-y-8">
            {(bridal?.benefits ?? []).map((benefit, index) => (
              <li key={benefit} className="border-t border-burgundy/15 pt-6">
                <p className="font-serif text-sm text-champagne">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="mt-2 font-serif text-2xl text-burgundy-deep">
                  {benefit}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The path"
            title="Consultation. Trial. Your day."
          />
          <ol className="mt-16 grid gap-10 md:grid-cols-3">
            {journey.map((step) => (
              <li key={step.number}>
                <p className="font-serif text-champagne">{step.number}</p>
                <h3 className="mt-3 font-serif text-3xl text-burgundy-deep">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy-deep py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute right-0 top-0 w-64" tone="ivory" />
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            light
            eyebrow="The looks"
            title="Ceremony, engagement, reception — camera-ready."
            subtitle="Tell us which moment you are preparing for. We will compose the rest."
          />
          <ul className="mt-14 grid gap-px bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {(bridal?.services ?? []).map((item) => (
              <li
                key={item}
                className="bg-burgundy-deep px-6 py-8 font-serif text-2xl text-ivory"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <img
            src={bridal?.image ?? images.editorial.bridal}
            alt="Bridal makeup at ALARA"
            className="aspect-[4/5] w-full rounded-lg object-cover object-top"
          />
          <div>
            <SectionHeading
              eyebrow={contact.shortName}
              title="Begin your bridal enquiry."
              subtitle="WhatsApp us with your wedding date. We will help you plan makeup — and, if you wish, skin and hair around it."
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink
                to={createWhatsAppLink(defaultWhatsAppMessages.bridal)}
                external
                showArrow
                trackName="bridal_mid_whatsapp"
              >
                WHATSAPP BRIDAL
              </ButtonLink>
              <ButtonLink to="/contact" variant="secondary">
                VISIT / CONTACT
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

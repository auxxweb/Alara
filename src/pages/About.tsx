import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema, localBusinessSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { contact } from '@/data/contact'
import { images } from '@/data/images'
import { whyAlara } from '@/data/whyAlara'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

const timeline = [
  {
    year: '2017',
    title: 'ALARA begins',
    body: 'A beauty destination opens in Kasaragod — built on quality service, personal care, and making every guest feel confident, comfortable and special.',
  },
  {
    year: 'The years since',
    title: 'A trusted name',
    body: 'Guests returned. Relationships formed. ALARA grew as a place for hair, skin, makeup and grooming — not a one-time visit, but a salon that knows you.',
  },
  {
    year: 'Today',
    title: 'Beauty and wellness, together',
    body: 'On MG Road, ALARA is a complete parlour and wellness centre: bridal artistry, hair transformations, facials, nails and grooming under one calm roof.',
  },
  {
    year: 'Always',
    title: 'More than one appointment',
    body: contact.story.split('. ').slice(-2).join('. '),
  },
]

export default function About() {
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <SEO
        title={pageSeo.about.title}
        description={pageSeo.about.description}
        keywords={pageSeo.about.keywords}
        path={pageSeo.about.path}
        image={pageSeo.about.image}
      />
      <StructuredData
        data={[
          localBusinessSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Our story"
        title="ALARA Salon in Kasaragod — care since 2017"
        subtitle={contact.story}
        backgroundImage={images.pageHeroes.about}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button showArrow onClick={() => openEnquiry()}>
            BOOK AN APPOINTMENT
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <FloralCorner className="absolute -left-6 -top-6 w-40" tone="gold" />
            <img
              src={images.salon.experience}
              alt="ALARA Beauty Parlour entrance on MG Road, Kasaragod"
              className="relative aspect-[4/5] w-full rounded-lg object-cover object-center"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="The ALARA way"
              title="Feel beautiful. Feel confident. Stay with Alara."
              subtitle={contact.positioning}
            />
            <p className="mt-8 text-base leading-relaxed text-ink/70 md:text-lg">
              We focus on the experience as much as the result — a composed
              space, considered advice, and professionals who take time to
              understand what you want. From a quiet weekday facial to a bridal
              morning, the standard is the same: you should leave feeling looked
              after.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">
              Find us at {contact.address.full}. Open {contact.hoursShort}.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="2017 → today"
            title="A quiet timeline of becoming ALARA."
            subtitle="The facts that matter: when we began, where we stand, and what we still believe."
          />
          <ol className="mt-16 grid gap-0 md:grid-cols-2">
            {timeline.map((item, index) => (
              <li
                key={item.year}
                className="relative border-t border-burgundy/10 py-10 pr-6 md:px-10 md:py-14"
              >
                <p className="text-[11px] uppercase editorial-tracking text-champagne">
                  {String(index + 1).padStart(2, '0')} · {item.year}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-burgundy-deep">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70 md:text-base">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="What we hold to"
            title="The reasons guests return."
          />
          <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyAlara.map((item) => (
              <li key={item.number} className="border-t border-burgundy/15 pt-6">
                <p className="font-serif text-sm text-champagne">{item.number}</p>
                <h3 className="mt-2 font-serif text-2xl text-burgundy-deep">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner
          className="absolute bottom-0 left-0 w-56 rotate-180"
          tone="gold"
        />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-[11px] uppercase editorial-tracking text-champagne">
            Visit us
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory md:text-5xl">
            Your next beauty experience is waiting on MG Road.
          </h2>
          <p className="mt-5 text-ivory/70">
            WhatsApp ALARA to book, or walk in when availability allows. We would
            rather know you for years than impress you once.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="about_cta_whatsapp"
            >
              WHATSAPP TO BOOK
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              FIND THE SALON
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

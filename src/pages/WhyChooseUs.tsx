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
import { whyAlara } from '@/data/whyAlara'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

export default function WhyChooseUs() {
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <SEO
        title={pageSeo.whyChooseUs.title}
        description={pageSeo.whyChooseUs.description}
        keywords={pageSeo.whyChooseUs.keywords}
        path={pageSeo.whyChooseUs.path}
        image={pageSeo.whyChooseUs.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Why Choose Us', path: '/why-choose-us' },
        ])}
      />

      <PageHero
        eyebrow="Why ALARA"
        title="A salon you return to — not a place you visit once."
        subtitle="Six reasons our guests stay with ALARA. Quality service, personal care, and a calm room on MG Road."
        backgroundImage={images.pageHeroes.whyChooseUs}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button showArrow onClick={() => openEnquiry()}>
            BOOK AN APPOINTMENT
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The difference"
            title="What we actually stand on."
            subtitle={contact.statement}
          />
          <ol className="mt-16 divide-y divide-burgundy/10">
            {whyAlara.map((item) => (
              <li
                key={item.number}
                className="grid gap-4 py-10 md:grid-cols-[8rem_1fr_1.2fr] md:items-baseline md:gap-12"
              >
                <p className="font-serif text-3xl text-champagne">{item.number}</p>
                <h2 className="font-serif text-3xl text-burgundy-deep md:text-4xl">
                  {item.title}
                </h2>
                <p className="text-base leading-relaxed text-ink/70">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <img
            src={images.salon.whyChooseUs}
            alt="ALARA waiting lounge with product wall and soft lighting"
            className="aspect-[4/5] w-full rounded-lg object-cover object-center"
          />
          <div>
            <SectionHeading
              eyebrow="The room"
              title="Premium is a feeling, not a claim."
              subtitle="A composed environment, considered products on the wall, and professionals who explain before they begin. That is the ALARA standard — since 2017, in Kasaragod."
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink to="/gallery" variant="secondary">
                SEE THE SALON
              </ButtonLink>
              <ButtonLink to="/team" variant="secondary">
                MEET THE ARTISTS
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute left-0 top-0 w-56" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Come once. Stay with Alara.
          </h2>
          <p className="mt-5 text-ivory/70">{contact.story}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="why_cta_whatsapp"
            >
              WHATSAPP TO BOOK
            </ButtonLink>
            <ButtonLink to="/about" variant="ghost">
              READ OUR STORY
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { images } from '@/data/images'
import { services, signatureExperiences } from '@/data/services'
import { pathForServiceSlug } from '@/data/commercialLandings'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

export default function Services() {
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <SEO
        title={pageSeo.services.title}
        description={pageSeo.services.description}
        keywords={pageSeo.services.keywords}
        path={pageSeo.services.path}
        image={pageSeo.services.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />

      <PageHero
        eyebrow="The menu"
        title="Beauty, salon, grooming and wellness — under one roof."
        subtitle="Nine considered categories. One calm address on MG Road. Tell us what you need, or let us help you choose."
        backgroundImage={images.pageHeroes.services}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button showArrow onClick={() => openEnquiry()}>
            BOOK A SERVICE
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="All categories"
            title="Choose the ritual that fits today."
            subtitle="Every service begins with a conversation. Prices for current promotions live on our Offers page — everything else, we confirm personally."
          />
          <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                to={pathForServiceSlug(service.slug)}
                className="group relative flex flex-col overflow-hidden rounded-lg bg-cream"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={`${service.name} services at ALARA Salon, Kasaragod`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/70 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-serif text-sm text-champagne">
                    {service.number}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-serif text-2xl text-burgundy-deep">
                    {service.name}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                    {service.description}
                  </p>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.16em] text-burgundy">
                    {service.cta} →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Signature"
            title="Experiences composed for a full transformation."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {signatureExperiences.map((item) => (
              <article
                key={item.id}
                className="relative overflow-hidden rounded-lg"
              >
                <img
                  src={item.image}
                  alt={`${item.title} at ALARA Beauty Parlour, Kasaragod`}
                  className={[
                    'aspect-[16/10] w-full object-cover md:aspect-[16/9]',
                    item.imagePosition === 'top' ? 'object-top' : 'object-center',
                  ].join(' ')}
                  loading="lazy"
                  width={1200}
                  height={675}
                />
                <div className="absolute inset-0 bg-burgundy-deep/55" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <h3 className="font-serif text-3xl text-ivory">{item.title}</h3>
                  <p className="mt-2 max-w-md text-sm text-ivory/75">
                    {item.description}
                  </p>
                  <div className="mt-5">
                    <ButtonLink to={item.link} variant="gold" size="sm" showArrow>
                      {item.cta}
                    </ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute right-0 top-0 w-56" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Not sure where to begin?
          </h2>
          <p className="mt-5 text-ivory/70">
            Send a photo, a wish, or a date. ALARA will guide you to the right
            service — and confirm your appointment on WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="services_cta_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
            <ButtonLink to="/offers" variant="ghost">
              SEE CURRENT OFFERS
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

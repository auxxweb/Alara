import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { WhatsAppIcon } from '@/components/brand/WhatsAppIcon'
import { ContactForm } from '@/components/forms/ContactForm'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema, localBusinessSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { contact } from '@/data/contact'
import { images } from '@/data/images'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

export default function Contact() {
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <SEO
        title={pageSeo.contact.title}
        description={pageSeo.contact.description}
        keywords={pageSeo.contact.keywords}
        path={pageSeo.contact.path}
        image={pageSeo.contact.image}
      />
      <StructuredData
        data={[
          localBusinessSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="ALARA Salon Kasaragod"
        title="Contact ALARA Salon in Kasaragod"
        subtitle={`${contact.address.full}. Open ${contact.hours}. Call, WhatsApp or visit — we confirm appointments personally.`}
        backgroundImage={images.pageHeroes.contact}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <ButtonLink
            to={createWhatsAppLink(defaultWhatsAppMessages.book)}
            external
            trackName="contact_whatsapp"
            aria-label="Message ALARA on WhatsApp"
          >
            <WhatsAppIcon className="h-6 w-auto max-w-[9rem]" />
          </ButtonLink>
          <ButtonLink
            to={`tel:${contact.phoneTel}`}
            external
            variant="secondary"
            trackName="contact_call"
          >
            CALL {contact.phoneDisplay}
          </ButtonLink>
          <ButtonLink
            to={`tel:${contact.phoneTelSecondary}`}
            external
            variant="secondary"
            trackName="contact_call_secondary"
          >
            CALL {contact.phoneDisplaySecondary}
          </ButtonLink>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow={contact.shortName}
              title="Come up to the second floor."
              subtitle="Mariyam Trade Centre. We will confirm appointments on WhatsApp or by phone — walk-ins when the day allows."
            />
            <ul className="mt-12 space-y-8">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                    Address
                  </p>
                  <p className="mt-1 text-ink/80">
                    {contact.address.line1}
                    <br />
                    {contact.address.line2}
                    <br />
                    {contact.address.line3}
                    <br />
                    {contact.address.line4}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                    Hours
                  </p>
                  <p className="mt-1 text-ink/80">{contact.hours}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                    Phone
                  </p>
                  <a
                    href={`tel:${contact.phoneTel}`}
                    className="mt-1 block text-ink/80 hover:text-burgundy"
                  >
                    {contact.phoneDisplay}
                  </a>
                  <a
                    href={`tel:${contact.phoneTelSecondary}`}
                    className="mt-1 block text-ink/80 hover:text-burgundy"
                  >
                    {contact.phoneDisplaySecondary}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block text-ink/80 hover:text-burgundy"
                  >
                    {contact.email}
                  </a>
                </div>
              </li>
            </ul>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button
                onClick={() => openEnquiry()}
                showArrow
                trackName="contact_enquire"
              >
                BOOK AN APPOINTMENT
              </Button>
              <ButtonLink
                to={contact.links.googleMaps}
                external
                variant="secondary"
                trackName="contact_maps"
              >
                OPEN GOOGLE MAPS
              </ButtonLink>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg bg-cream p-8 md:p-12">
            <FloralCorner className="absolute right-0 top-0 w-40" tone="gold" />
            <p className="relative text-[11px] uppercase editorial-tracking text-champagne">
              Also find us
            </p>
            <ul className="relative mt-8 space-y-5">
              <li>
                <a
                  href={contact.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                >
                  Instagram →
                </a>
              </li>
              <li>
                <a
                  href={contact.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                >
                  Facebook →
                </a>
              </li>
              <li>
                <a
                  href={contact.links.googleBusiness}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                >
                  Google Business →
                </a>
              </li>
              <li>
                <a
                  href={contact.links.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                >
                  Google Reviews →
                </a>
              </li>
              <li>
                <a
                  href={contact.links.googleWriteReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                >
                  Write a review →
                </a>
              </li>
              <li>
                <a
                  href={contact.links.brochure}
                  download="ALARA-Brochure.pdf"
                  className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                >
                  Download brochure →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact-form" className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Contact form"
            title="Send a message. We’ll continue on WhatsApp."
            subtitle="Share your details below — you’ll be taken to WhatsApp with your message ready for ALARA."
          />
          <div className="rounded-lg border border-burgundy/10 bg-ivory p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory py-16 md:py-20">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-lg bg-burgundy-deep">
          <div className="grid md:grid-cols-2">
            <img
              src={images.salon.brandedWall}
              alt="ALARA branded interior"
              className="aspect-[4/3] w-full object-cover md:aspect-auto md:h-full"
            />
            <div className="flex flex-col justify-center p-8 md:p-12">
              <h2 className="font-serif text-3xl text-ivory md:text-4xl">
                Prefer a pin on the map?
              </h2>
              <p className="mt-4 text-ivory/70">
                Open Google Maps for walking and driving directions to ALARA
                Beauty Parlour & Wellness Centre.
              </p>
              <div className="mt-8 flex justify-center">
                <ButtonLink
                  to={contact.links.googleMaps}
                  external
                  variant="gold"
                  showArrow
                  trackName="contact_maps_band"
                >
                  GET DIRECTIONS
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute left-0 top-0 w-52" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Message first. Walk in when you can.
          </h2>
          <p className="mt-5 text-ivory/70">
            Bridal, treatments and busy days are kinder with a booking. Chat with
            us to hold a time.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              trackName="contact_cta_whatsapp"
              aria-label="Message ALARA on WhatsApp to book"
            >
              <WhatsAppIcon className="h-6 w-auto max-w-[9rem]" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

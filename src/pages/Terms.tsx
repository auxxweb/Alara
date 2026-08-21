import { Link } from 'react-router-dom'
import { PageHero } from '@/components/hero/PageHero'
import { images } from '@/data/images'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { ButtonLink } from '@/components/ui/Button'
import { contact } from '@/data/contact'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

type Section = {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

const lastUpdated = '17 August 2026'

const sections: Section[] = [
  {
    title: '1. Agreement to these terms',
    paragraphs: [
      `These Terms & Conditions (“Terms”) govern your use of the website and services of ${contact.businessName} (“ALARA”, “we”, “us”). By browsing this website, booking an appointment, walking in for a service, or contacting us, you agree to these Terms.`,
      'If you do not agree, please do not use the website or book our services.',
    ],
  },
  {
    title: '2. About ALARA',
    paragraphs: [
      `${contact.businessName} provides beauty, salon, grooming and wellness services from ${contact.address.full}. Our usual hours are ${contact.hours}.`,
      'Service menus, descriptions and promotional offers on this website are for information. Final suitability, technique and pricing are confirmed at consultation or booking.',
    ],
  },
  {
    title: '3. Website use',
    paragraphs: [
      'You may use this website to learn about ALARA, view services and offers, and send enquiries. You agree not to misuse the site, attempt unauthorised access, scrape content systematically, or use our brand materials without permission.',
      'All logos, text, photographs, designs and other content on this site belong to ALARA or its licensors. You may not copy, reproduce or commercially reuse them without our written consent.',
    ],
  },
  {
    title: '4. Services and consultations',
    paragraphs: [
      'Beauty and salon results vary by hair type, skin condition, previous treatments, aftercare and other personal factors. We provide professional advice in good faith, but we cannot guarantee an identical result for every guest.',
      'Please tell us about allergies, scalp or skin conditions, recent chemical treatments, pregnancy, medications, or other concerns before a service begins. Withholding relevant information may affect safety and results.',
    ],
  },
  {
    title: '5. Bookings and walk-ins',
    paragraphs: [
      'Appointments may be requested by WhatsApp, phone, website enquiry form, or in person. A booking is confirmed only when ALARA acknowledges it.',
      'Walk-ins are welcome when chairs and artists are available. Priority is given to confirmed appointments. Bridal, colour and advanced treatments usually require advance booking.',
    ],
  },
  {
    title: '6. Pricing and offers',
    paragraphs: [
      'Prices shown on promotional creatives or the Offers page apply only to the stated package, period and conditions. They may change or end without prior website notice once the offer period is over.',
      'Unless stated otherwise, promotional prices do not automatically combine with other discounts. Taxes, product add-ons or extra time may apply when discussed and agreed before the service.',
    ],
  },
  {
    title: '7. Payments',
    paragraphs: [
      'Payment is due as directed by the salon — typically after the service, or as a deposit for bridal / longer treatments when requested. Accepted payment methods will be confirmed at the salon.',
      'Deposits, where taken, help secure your booking and may be non-refundable if you cancel late. See our Cancellation Policy for related rules.',
    ],
  },
  {
    title: '8. Cancellations, lateness and no-shows',
    paragraphs: [
      'Please review our Cancellation Policy for notice periods, bridal bookings, late arrival and missed appointments. Those rules form part of these Terms.',
    ],
  },
  {
    title: '9. Products and retail',
    paragraphs: [
      'Home-care products recommended or sold at ALARA should be used as directed. We are not responsible for results if products are misused or stored incorrectly after purchase.',
    ],
  },
  {
    title: '10. Personal belongings',
    paragraphs: [
      'Please look after your belongings while at the salon. ALARA is not liable for loss or damage to personal items left unattended, except where required by applicable law.',
    ],
  },
  {
    title: '11. Health, safety and conduct',
    paragraphs: [
      'We reserve the right to refuse or stop a service if continuing would be unsafe, if information provided is incomplete, or if behaviour is abusive, harassing or disruptive to staff or other guests.',
      'Children and accompanying guests should remain supervised so the treatment area stays calm and safe.',
    ],
  },
  {
    title: '12. Photography and reviews',
    paragraphs: [
      'With your consent, we may photograph work for our portfolio, website or social media. You may decline at any time.',
      'Honest reviews are welcome. Please do not post unlawful, defamatory or misleading content about ALARA or our team.',
    ],
  },
  {
    title: '13. Limitation of liability',
    paragraphs: [
      'To the fullest extent permitted by law, ALARA is not liable for indirect or consequential loss arising from use of the website or salon services. Nothing in these Terms excludes liability that cannot legally be excluded, including for death or personal injury caused by negligence where such exclusion is not allowed.',
      'If you are unhappy with a service, please contact us promptly so we can review your concern fairly.',
    ],
  },
  {
    title: '14. Third-party links and tools',
    paragraphs: [
      'Our website may link to Google Maps, Instagram, Facebook, WhatsApp or other third-party services. Those sites have their own terms and privacy policies. ALARA is not responsible for their content or practices.',
    ],
  },
  {
    title: '15. Changes to these terms',
    paragraphs: [
      'We may update these Terms from time to time. The “Last updated” date will change when we do. Continued use of our website or services after changes means you accept the updated Terms.',
    ],
  },
  {
    title: '16. Governing law',
    paragraphs: [
      'These Terms are governed by the laws of India. Courts in Kasaragod / Kerala shall have jurisdiction, subject to any mandatory consumer-protection rights that apply to you.',
    ],
  },
  {
    title: '17. Contact',
    paragraphs: [
      `${contact.businessName}`,
      contact.address.full,
      `Email: ${contact.email}`,
      `Phone / WhatsApp: ${contact.phonesDisplay}`,
    ],
  },
]

export default function Terms() {
  return (
    <>
      <SEO
        title={pageSeo.terms.title}
        description={pageSeo.terms.description}
        keywords={pageSeo.terms.keywords}
        path={pageSeo.terms.path}
        image={pageSeo.terms.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms' },
        ])}
      />

      <PageHero
        eyebrow="Legal"
        title="Terms & conditions"
        subtitle={`Rules for using the ALARA website and salon services. Last updated ${lastUpdated}.`}
        backgroundImage={images.pageHeroes.terms}
      />

      <section className="section-pad bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-ink/60">Last updated: {lastUpdated}</p>
          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <article key={section.title}>
                <h2 className="font-serif text-2xl text-burgundy-deep">
                  {section.title}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 48)}
                    className="mt-3 text-sm leading-relaxed text-ink/75 md:text-base"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/75 md:text-base">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-12 text-sm text-ink/60">
            Also see our{' '}
            <Link to="/cancellation-policy" className="text-burgundy underline">
              cancellation policy
            </Link>{' '}
            and{' '}
            <Link to="/privacy-policy" className="text-burgundy underline">
              privacy policy
            </Link>
            .
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.general)}
              external
              variant="secondary"
              size="sm"
            >
              MESSAGE ALARA
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

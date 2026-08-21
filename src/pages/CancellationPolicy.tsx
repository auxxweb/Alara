import { Link } from 'react-router-dom'
import { PageHero } from '@/components/hero/PageHero'
import { images } from '@/data/images'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { ButtonLink } from '@/components/ui/Button'
import { contact } from '@/data/contact'
import { createWhatsAppLink } from '@/utils/whatsapp'

type Section = {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

const lastUpdated = '17 August 2026'

const sections: Section[] = [
  {
    title: '1. Purpose of this policy',
    paragraphs: [
      `This Cancellation & Appointment Policy explains how ${contact.businessName} (“ALARA”) handles cancellations, rescheduling, late arrivals and missed appointments. It helps us protect your time and the time of our artists.`,
      'By booking with ALARA, you agree to these guidelines along with our Terms & Conditions.',
    ],
  },
  {
    title: '2. How to cancel or reschedule',
    paragraphs: [
      'Please contact us as soon as your plans change so we can offer the slot to another guest.',
    ],
    bullets: [
      `WhatsApp or call: ${contact.phonesDisplay}`,
      `Email: ${contact.email}`,
      'Or visit / message us via the Contact page on this website',
    ],
  },
  {
    title: '3. Standard appointments — notice period',
    paragraphs: [
      'For most regular salon services (such as haircuts, facials, waxing, manicure / pedicure and standard grooming), we kindly request at least 24 hours’ notice to cancel or reschedule.',
      'With enough notice, we will do our best to move your booking to another available time without penalty.',
    ],
  },
  {
    title: '4. Late cancellations',
    paragraphs: [
      'Cancellations made with less than 24 hours’ notice may be treated as a late cancellation. Depending on the service and how often this occurs, ALARA may:',
    ],
    bullets: [
      'Ask for a booking deposit on future appointments',
      'Limit peak-hour or popular artist bookings',
      'Charge a late-cancellation fee where a deposit or package rule already applies',
    ],
  },
  {
    title: '5. Bridal, trials and longer treatments',
    paragraphs: [
      'Bridal makeup, engagement looks, hair colour, keratin / smoothening and other longer treatments need more preparation and reserved chair time.',
      'For these bookings we generally request at least 48–72 hours’ notice to cancel or reschedule. Deposits taken to secure bridal or premium slots may be non-refundable if you cancel late or do not attend, unless ALARA agrees otherwise in writing (including WhatsApp confirmation).',
      'Trial dates are part of bridal planning — missing a trial without notice may affect your final booking and deposit terms.',
    ],
  },
  {
    title: '6. Late arrival',
    paragraphs: [
      'Please arrive a few minutes early so consultation and prep can begin on time. If you are running late, message us immediately.',
      'Arrivals more than 15 minutes late may mean:',
    ],
    bullets: [
      'Your service is shortened to avoid delaying the next guest',
      'Your appointment is rescheduled to the next available slot',
      'Part of the service cannot be completed in the remaining time',
    ],
  },
  {
    title: '7. No-shows',
    paragraphs: [
      'A no-show is when you miss a confirmed appointment without notice. Repeated no-shows may result in:',
    ],
    bullets: [
      'A requirement to prepay or place a deposit before future bookings',
      'Temporary restriction on online or peak-time bookings',
      'Forfeiture of any non-refundable deposit already paid',
    ],
  },
  {
    title: '8. Salon-initiated changes',
    paragraphs: [
      'Occasionally we may need to reschedule due to artist illness, emergency, or operational reasons. If that happens, we will contact you promptly and offer an alternative time. You will not be penalised for salon-initiated changes.',
    ],
  },
  {
    title: '9. Group and event bookings',
    paragraphs: [
      'For groups, bridal parties or event makeup, cancellation terms will be confirmed at the time of booking. Larger bookings often need earlier notice and clearer deposit rules.',
    ],
  },
  {
    title: '10. Refunds',
    paragraphs: [
      'Completed services are generally non-refundable. If you are not satisfied, please tell us on the day or as soon as possible so we can review your concern.',
      'Prepaid packages or deposits are handled according to the terms shared when you purchased or booked them.',
    ],
  },
  {
    title: '11. How to reach us quickly',
    paragraphs: [
      `Fastest options: WhatsApp ${contact.phoneDisplay} or call ${contact.phonesDisplay} during salon hours (${contact.hoursShort}).`,
      `Address: ${contact.address.full}.`,
    ],
  },
  {
    title: '12. Policy updates',
    paragraphs: [
      'ALARA may update this policy from time to time. The “Last updated” date on this page will change when we do. The version published on this website applies to bookings made after that date.',
    ],
  },
]

export default function CancellationPolicy() {
  return (
    <>
      <SEO
        title={pageSeo.cancellation.title}
        description={pageSeo.cancellation.description}
        keywords={pageSeo.cancellation.keywords}
        path={pageSeo.cancellation.path}
        image={pageSeo.cancellation.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Cancellation Policy', path: '/cancellation-policy' },
        ])}
      />

      <PageHero
        eyebrow="Legal"
        title="Cancellation & appointment policy"
        subtitle={`How to cancel, reschedule or arrive on time at ALARA. Last updated ${lastUpdated}.`}
        backgroundImage={images.pageHeroes.cancellation}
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
            Related:{' '}
            <Link to="/faq" className="text-burgundy underline">
              FAQ
            </Link>
            {' · '}
            <Link to="/terms" className="text-burgundy underline">
              Terms &amp; conditions
            </Link>
            {' · '}
            <Link to="/contact" className="text-burgundy underline">
              Contact
            </Link>
            .
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to={createWhatsAppLink(
                'Hi ALARA, I would like to cancel or reschedule an appointment.',
              )}
              external
              variant="secondary"
              size="sm"
              trackName="cancel_policy_whatsapp"
            >
              MESSAGE TO RESCHEDULE
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

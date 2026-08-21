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
    title: '1. Introduction',
    paragraphs: [
      `This Privacy Policy explains how ${contact.businessName} (“ALARA”, “we”, “us” or “our”) collects, uses, stores and protects personal information when you visit our salon, use our website, or contact us by phone, WhatsApp, email or social media.`,
      'By booking an appointment, submitting an enquiry, or otherwise sharing your details with us, you agree to the practices described in this policy.',
    ],
  },
  {
    title: '2. Who we are',
    paragraphs: [
      `${contact.businessName} is a beauty parlour and wellness centre located at ${contact.address.full}.`,
      `For privacy-related questions, contact us at ${contact.email} or ${contact.phonesDisplay}.`,
    ],
  },
  {
    title: '3. Information we collect',
    paragraphs: [
      'We may collect the following information, depending on how you interact with us:',
    ],
    bullets: [
      'Identity and contact details — name, phone number, email address, and preferred contact method',
      'Appointment details — services requested, preferred dates and times, booking history, and special requests',
      'Service-related notes — hair, skin or bridal preferences you share with us so we can serve you safely and accurately',
      'Messages and enquiries — content you send via WhatsApp, call, email, website forms or social media',
      'Website technical data — basic device and browser information, pages viewed, and similar analytics if enabled',
      'Payment references — where applicable, confirmation that a payment or deposit was made (we do not store full card details on this website)',
    ],
  },
  {
    title: '4. How we use your information',
    paragraphs: [
      'We use personal information only as needed to operate the salon and improve your experience, including to:',
    ],
    bullets: [
      'Confirm, remind, reschedule or cancel appointments',
      'Respond to enquiries and provide service recommendations',
      'Deliver personalised beauty, hair, skin, makeup and wellness services',
      'Send important updates about your booking, offers you asked about, or changes to salon hours',
      'Improve our website, guest experience and salon operations',
      'Comply with legal or regulatory obligations where required',
    ],
  },
  {
    title: '5. Legal bases for processing',
    paragraphs: [
      'Where applicable under Indian data-protection and IT laws, we process your information because it is necessary to provide the services you request, because you have consented (for example by submitting a form or messaging us), or because we have a legitimate interest in running a safe, reliable salon business — without overriding your rights.',
    ],
  },
  {
    title: '6. Sharing of information',
    paragraphs: [
      'We do not sell your personal information. We may share limited details only when needed, for example with:',
    ],
    bullets: [
      'Service providers who help us host the website, send messages, or process bookings',
      'Payment or communication platforms you choose to use (such as WhatsApp)',
      'Professional advisers or authorities when required by law',
    ],
  },
  {
    title: '7. WhatsApp, phone and social media',
    paragraphs: [
      'When you message us on WhatsApp or other platforms, your conversation is also subject to that platform’s own privacy terms. Please avoid sending sensitive information you would not want stored in a messaging app.',
    ],
  },
  {
    title: '8. Cookies and website analytics',
    paragraphs: [
      'Our website may use essential cookies or similar technologies to make pages work correctly. If we use analytics tools, they help us understand how visitors use the site so we can improve it. You can control cookies through your browser settings.',
    ],
  },
  {
    title: '9. Data retention',
    paragraphs: [
      'We keep appointment and enquiry records only as long as needed for service history, guest care, business records and legal requirements. When information is no longer required, we delete or anonymise it where reasonably possible.',
    ],
  },
  {
    title: '10. Data security',
    paragraphs: [
      'We take reasonable technical and organisational steps to protect personal information against unauthorised access, loss or misuse. No method of transmission or storage is completely secure; please contact us immediately if you believe your information has been compromised.',
    ],
  },
  {
    title: '11. Your rights and choices',
    paragraphs: [
      'Subject to applicable law, you may request access to the personal information we hold about you, ask us to correct inaccurate details, or request deletion where appropriate. You may also ask us to stop marketing messages if you previously opted in.',
      `To make a request, email ${contact.email} or WhatsApp ${contact.phoneDisplay} / call ${contact.phonesDisplay}. We may need to verify your identity before responding.`,
    ],
  },
  {
    title: '12. Children’s privacy',
    paragraphs: [
      'Our services are generally intended for adults and older teens accompanied by a parent or guardian where appropriate. We do not knowingly collect personal information from young children online without guardian involvement.',
    ],
  },
  {
    title: '13. Updates to this policy',
    paragraphs: [
      `We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will change when we do. Continued use of our services after an update means you accept the revised policy.`,
    ],
  },
  {
    title: '14. Contact',
    paragraphs: [
      `${contact.businessName}`,
      contact.address.full,
      `Email: ${contact.email}`,
      `Phone / WhatsApp: ${contact.phonesDisplay}`,
    ],
  },
]

export default function Privacy() {
  return (
    <>
      <SEO
        title={pageSeo.privacy.title}
        description={pageSeo.privacy.description}
        keywords={pageSeo.privacy.keywords}
        path={pageSeo.privacy.path}
        image={pageSeo.privacy.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ])}
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        subtitle={`How ALARA collects and looks after guest information. Last updated ${lastUpdated}.`}
        backgroundImage={images.pageHeroes.privacy}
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
            <Link to="/terms" className="text-burgundy underline">
              Terms &amp; conditions
            </Link>
            {' · '}
            <Link to="/cancellation-policy" className="text-burgundy underline">
              Cancellation policy
            </Link>
            {' · '}
            <Link to="/contact" className="text-burgundy underline">
              Contact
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

import { Mail } from 'lucide-react'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { JobApplicationForm } from '@/components/forms/JobApplicationForm'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { contact } from '@/data/contact'
import { images } from '@/data/images'

const roles = [
  {
    title: 'Hair stylists',
    body: 'Cuts, colour, treatments and the patience to explain every option.',
  },
  {
    title: 'Makeup artists',
    body: 'Bridal, occasion and everyday makeup with a calm, camera-ready hand.',
  },
  {
    title: 'Beauty therapists',
    body: 'Facials, skin rituals, waxing and grooming delivered with care.',
  },
  {
    title: 'Front of house',
    body: 'The first voice a guest hears — warm, precise, and proud of ALARA.',
  },
]

export default function Careers() {
  return (
    <>
      <SEO
        title={pageSeo.careers.title}
        description={pageSeo.careers.description}
        keywords={pageSeo.careers.keywords}
        path={pageSeo.careers.path}
        image={pageSeo.careers.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ])}
      />

      <PageHero
        eyebrow="Careers"
        title="Build a craft. Belong to a salon."
        subtitle="ALARA looks for people who take pride in the guest experience — not only the finish in the mirror."
        backgroundImage={images.pageHeroes.careers}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <ButtonLink
            to="/careers#apply"
            trackName="careers_apply_anchor"
            showArrow
          >
            APPLY NOW
          </ButtonLink>
          <ButtonLink
            to={`mailto:${contact.email}?subject=ALARA%20career%20enquiry`}
            external
            variant="secondary"
          >
            EMAIL ALARA
          </ButtonLink>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="How we work"
            title="Personal care is the job description."
            subtitle="We are not listing live vacancies with salaries here. If your craft belongs in a premium parlour, introduce yourself — we will tell you honestly whether there is a seat."
          />
          <ul className="mt-16 grid gap-8 sm:grid-cols-2">
            {roles.map((role, index) => (
              <li key={role.title} className="border-t border-burgundy/15 pt-6">
                <p className="font-serif text-sm text-champagne">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-2 font-serif text-2xl text-burgundy-deep">
                  {role.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {role.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="apply" className="section-pad bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Job application"
            title="Apply in a few minutes."
            subtitle="Fill in the form — you’ll open WhatsApp with your application ready for ALARA. Portfolios and photographs are welcome in the chat."
          />
          <div className="rounded-lg border border-burgundy/10 bg-ivory p-6 sm:p-8">
            <JobApplicationForm />
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm text-ink/65">
            Prefer email? Write to{' '}
            <a
              href={`mailto:${contact.email}?subject=ALARA%20career%20enquiry`}
              className="inline-flex items-center gap-1.5 text-burgundy underline-offset-2 hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              {contact.email}
            </a>
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute left-0 bottom-0 w-52 rotate-180" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Already a guest? Send someone you trust.
          </h2>
          <p className="mt-5 text-ivory/70">
            If you know an artist who would flourish at ALARA, ask them to
            message us. We read every note.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to="/careers#apply"
              variant="gold"
              showArrow
              trackName="careers_cta_apply"
            >
              APPLY NOW
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

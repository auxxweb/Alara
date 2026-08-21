import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { images } from '@/data/images'
import { teamMembers } from '@/data/whyAlara'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

export default function Team() {
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <SEO
        title={pageSeo.team.title}
        description={pageSeo.team.description}
        keywords={pageSeo.team.keywords}
        path={pageSeo.team.path}
        image={pageSeo.team.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Artists', path: '/team' },
        ])}
      />

      <PageHero
        eyebrow="The people"
        title="Artists who take time with you."
        subtitle="Care, precision and a refined eye — from bridal mornings to everyday hair and skin rituals."
        backgroundImage={images.pageHeroes.team}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button showArrow onClick={() => openEnquiry()}>
            BOOK WITH THE TEAM
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The studio"
            title="The hands behind the experience."
            subtitle="Portraits of individual artists will appear here. Until then, this is the team as a whole — the people you will meet on MG Road."
          />
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {teamMembers.map((member) => (
              <article key={member.id} className="overflow-hidden rounded-lg bg-cream">
                <img
                  src={member.image}
                  alt={member.name}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="p-8">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                    {member.role}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-burgundy-deep">
                    {member.name}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink/70">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
            <article className="flex flex-col justify-between rounded-lg border border-burgundy/15 bg-cream p-8 md:p-12">
              <div>
                <p className="text-[11px] uppercase editorial-tracking text-champagne">
                  Join us
                </p>
                <h2 className="mt-3 font-serif text-3xl text-burgundy-deep md:text-4xl">
                  Talent belongs here too.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">
                  Stylists, makeup artists and therapists who care about the
                  guest as much as the finish — we would like to hear from you.
                </p>
              </div>
              <div className="mt-8 flex justify-center">
                <ButtonLink to="/careers" variant="secondary" showArrow>
                  VIEW CAREERS
                </ButtonLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute right-0 top-0 w-52" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Sit with us. Tell us what you want.
          </h2>
          <p className="mt-5 text-ivory/70">
            The artists will take it from there. WhatsApp ALARA to reserve a
            chair.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="team_cta_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

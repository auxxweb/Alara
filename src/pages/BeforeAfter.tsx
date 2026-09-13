import { useState } from 'react'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { BeforeAfterSlider } from '@/components/transformations/BeforeAfterSlider'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { images } from '@/data/images'
import { transformations } from '@/data/transformations'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

const filters = ['all', 'hair', 'hair-colour', 'makeup', 'skin', 'nails'] as const
type Filter = (typeof filters)[number]

const labels: Record<Filter, string> = {
  all: 'All',
  hair: 'Hair',
  'hair-colour': 'Colour',
  makeup: 'Makeup',
  skin: 'Skin',
  nails: 'Nails',
}

export default function BeforeAfter() {
  const { openEnquiry } = useEnquiry()
  const [filter, setFilter] = useState<Filter>('all')
  const list =
    filter === 'all'
      ? transformations
      : transformations.filter((t) => t.category === filter)

  return (
    <>
      <SEO
        title={pageSeo.beforeAfter.title}
        description={pageSeo.beforeAfter.description}
        keywords={pageSeo.beforeAfter.keywords}
        path={pageSeo.beforeAfter.path}
        image={pageSeo.beforeAfter.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Before & After', path: '/before-after' },
        ])}
      />

      <PageHero
        eyebrow="Transformations"
        title="Hair & beauty before and after in Kasaragod"
        subtitle="Slide to compare. Results vary by hair, skin and the treatment you choose — we guide you honestly at ALARA on MG Road."
        backgroundImage={images.pageHeroes.beforeAfter}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button showArrow onClick={() => openEnquiry()}>
            BOOK A CONSULTATION
          </Button>
          <ButtonLink to="/hair-treatments-kasaragod" variant="secondary">
            HAIR TREATMENTS
          </ButtonLink>
          <ButtonLink to="/keratin-treatment-kasaragod" variant="secondary">
            KERATIN
          </ButtonLink>
          <ButtonLink
            to={createWhatsAppLink(defaultWhatsAppMessages.general)}
            external
            variant="secondary"
          >
            WHATSAPP
          </ButtonLink>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="The gallery"
            title="Drag the handle. See the shift."
            subtitle="Representative imagery while original ALARA transformation photographs are prepared. Your result will be personal to you."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {filters.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={[
                  'rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition',
                  filter === key
                    ? 'bg-burgundy text-ivory'
                    : 'border border-burgundy/20 text-burgundy hover:border-burgundy',
                ].join(' ')}
              >
                {labels[key]}
              </button>
            ))}
          </div>
          <div className="mt-14 grid gap-12 md:grid-cols-2">
            {list.map((item) => (
              <article key={item.id}>
                <BeforeAfterSlider
                  before={item.before}
                  after={item.after}
                  altBefore={`${item.title} before`}
                  altAfter={`${item.title} after`}
                />
                <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-burgundy/60">
                  {item.service}
                </p>
                <h2 className="mt-1 font-serif text-3xl text-burgundy-deep">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-ink/70">{item.result}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute right-0 bottom-0 w-52" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Bring a photo. Leave with a plan.
          </h2>
          <p className="mt-5 text-ivory/70">
            WhatsApp ALARA with the finish you love. We will suggest the
            treatment — smoothing, colour, facial or makeup — that fits.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="ba_cta_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
            <ButtonLink to="/services" variant="ghost">
              BROWSE SERVICES
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

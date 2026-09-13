import { useState } from 'react'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { WhatsAppIcon } from '@/components/brand/WhatsAppIcon'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { images } from '@/data/images'
import { offers, offerCtaLabelForIndex } from '@/data/offers'
import {
  createWhatsAppLink,
  defaultWhatsAppMessages,
  offerWhatsAppLink,
} from '@/utils/whatsapp'

const filters = ['all', 'hair', 'skin', 'grooming', 'combo'] as const
type Filter = (typeof filters)[number]

const filterLabels: Record<Filter, string> = {
  all: 'All',
  hair: 'Hair',
  skin: 'Skin',
  grooming: 'Grooming',
  combo: 'Combo',
}

export default function Offers() {
  const [filter, setFilter] = useState<Filter>('all')
  const featured = offers.filter((o) => o.featured)
  const list =
    filter === 'all' ? offers : offers.filter((o) => o.category === filter)

  return (
    <>
      <SEO
        title={pageSeo.offers.title}
        description={pageSeo.offers.description}
        keywords={pageSeo.offers.keywords}
        path={pageSeo.offers.path}
        image={pageSeo.offers.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Offers', path: '/offers' },
        ])}
      />

      <PageHero
        eyebrow="This season"
        title="Keratin & salon offers in Kasaragod"
        subtitle="Promotional packages from ALARA when available — keratin, smoothening, hair spa, facials and more. WhatsApp to confirm a slot on MG Road."
        backgroundImage={images.pageHeroes.offers}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <ButtonLink
            to={createWhatsAppLink(defaultWhatsAppMessages.offers)}
            external
            showArrow
            trackName="offers_hero_whatsapp"
            aria-label="WhatsApp ALARA about current offers"
          >
            WHATSAPP US
          </ButtonLink>
          <ButtonLink to="/keratin-treatment-kasaragod" variant="secondary">
            KERATIN INFO
          </ButtonLink>
          <ButtonLink to="/hair-smoothening-kasaragod" variant="secondary">
            SMOOTHENING INFO
          </ButtonLink>
        </div>
      </section>

      {featured.length > 0 ? (
        <section className="section-pad bg-burgundy py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-[11px] uppercase editorial-tracking text-champagne">
              Featured
            </p>
            <div className="mt-8 grid auto-rows-fr gap-6 md:grid-cols-2">
              {featured.map((offer, index) => (
                <article
                  key={offer.id}
                  className="flex h-full flex-col overflow-hidden rounded-lg border border-champagne/40 bg-burgundy-deep"
                >
                  <div className="aspect-[3/4] shrink-0 bg-burgundy/60 sm:aspect-[4/5]">
                    <img
                      src={offer.image}
                      alt={offer.imageAlt}
                      className="h-full w-full object-contain object-center"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h2 className="font-serif text-4xl text-ivory">
                      {offer.title}
                    </h2>
                    {offer.subtitle ? (
                      <p className="mt-2 text-ivory/60">{offer.subtitle}</p>
                    ) : null}
                    <div className="mt-auto flex flex-wrap justify-center gap-3 pt-8">
                      <ButtonLink
                        to={offerWhatsAppLink(offer.title)}
                        external
                        variant="gold"
                        showArrow
                        trackName="offer_click"
                        aria-label={`WhatsApp ALARA about ${offer.title}`}
                      >
                        {offerCtaLabelForIndex(index)}
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="All offers"
            title="Hair, skin and grooming — priced for this season."
            subtitle="These are the published promotional labels. We do not list a full à-la-carte menu here — enquire for anything else."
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
                {filterLabels[key]}
              </button>
            ))}
          </div>
          <div className="mt-12 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((offer, index) => (
              <article
                key={offer.id}
                className={[
                  'flex h-full flex-col overflow-hidden rounded-lg border bg-cream',
                  offer.featured ? 'border-champagne' : 'border-burgundy/10',
                ].join(' ')}
              >
                <div className="aspect-[3/4] shrink-0 bg-burgundy/[0.04]">
                  <img
                    src={offer.image}
                    alt={offer.imageAlt}
                    className="h-full w-full object-contain object-center transition duration-500 hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                    {filterLabels[offer.category]}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl text-burgundy-deep">
                    {offer.title}
                  </h3>
                  {offer.subtitle ? (
                    <p className="mt-1 text-sm text-ink/55">{offer.subtitle}</p>
                  ) : null}
                  <div className="mt-auto flex flex-wrap justify-center gap-2 pt-8">
                    <ButtonLink
                      to={offerWhatsAppLink(offer.title)}
                      external
                      size="sm"
                      trackName="offer_click"
                      aria-label={`WhatsApp ALARA about ${offer.title}`}
                    >
                      {offerCtaLabelForIndex(index)}
                    </ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute right-0 top-0 w-52" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Want to lock a promotional slot?
          </h2>
          <p className="mt-5 text-ivory/70">
            Message ALARA with the offer name. We will confirm whether it is
            still available for your preferred date.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.offers)}
              external
              variant="gold"
              trackName="offers_cta_whatsapp"
              aria-label="Message ALARA on WhatsApp about offers"
            >
              <WhatsAppIcon className="h-6 w-auto max-w-[9rem]" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

import { useMemo, useState } from 'react'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { Lightbox } from '@/components/gallery/Lightbox'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { galleryFilters, galleryItems } from '@/data/gallery'
import { images } from '@/data/images'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

type Filter = (typeof galleryFilters)[number]

const labels: Record<Filter, string> = {
  all: 'All',
  hair: 'Hair',
  bridal: 'Bridal',
  makeup: 'Makeup',
  skin: 'Skin',
  nails: 'Nails',
  salon: 'Salon',
  transformations: 'Transformations',
}

export default function Gallery() {
  const { openEnquiry } = useEnquiry()
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState<number | null>(null)

  const items = useMemo(
    () =>
      filter === 'all'
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  )

  return (
    <>
      <SEO
        title={pageSeo.gallery.title}
        description={pageSeo.gallery.description}
        keywords={pageSeo.gallery.keywords}
        path={pageSeo.gallery.path}
        image={pageSeo.gallery.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />

      <PageHero
        eyebrow="The rooms"
        title="A calm salon, photographed as it is."
        subtitle="Interiors from ALARA on MG Road. Editorial service imagery is being replaced with original photography."
        backgroundImage={images.pageHeroes.gallery}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button showArrow onClick={() => openEnquiry()}>
            BOOK A VISIT
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Lookbook" title="Filter. Open. Linger." />
          <div className="mt-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {galleryFilters.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key)
                  setActive(null)
                }}
                className={[
                  'shrink-0 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition',
                  filter === key
                    ? 'bg-burgundy text-ivory'
                    : 'border border-burgundy/20 text-burgundy hover:border-burgundy',
                ].join(' ')}
              >
                {labels[key]}
              </button>
            ))}
          </div>
          <div className="mt-12 columns-1 gap-4 sm:columns-2 xl:columns-3">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={items}
        index={active}
        onClose={() => setActive(null)}
        onChange={setActive}
      />

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute left-0 bottom-0 w-52 rotate-180" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Come and see it in person.
          </h2>
          <p className="mt-5 text-ivory/70">
            The photographs are an invitation. The appointment is the
            experience. WhatsApp ALARA to find a time.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="gallery_cta_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

import { FloralCorner } from '@/components/brand/FloralCorner'
import { SEO } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { ButtonLink } from '@/components/ui/Button'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

export default function NotFound() {
  return (
    <>
      <SEO
        title={pageSeo.notFound.title}
        description={pageSeo.notFound.description}
        keywords={pageSeo.notFound.keywords}
        path={pageSeo.notFound.path}
        image={pageSeo.notFound.image}
        noindex
      />
      <section className="relative flex min-h-[85vh] flex-col justify-end overflow-hidden bg-burgundy-deep grain section-pad pb-20 pt-36 md:pb-28">
        <FloralCorner className="absolute right-0 top-0 w-72 md:w-96" tone="ivory" />
        <div className="relative max-w-4xl">
          <p className="text-[11px] uppercase editorial-tracking text-champagne">
            404
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[0.95] text-ivory sm:text-5xl md:text-7xl">
            THIS BEAUTY MOMENT DOESN’T EXIST.
          </h1>
          <p className="mt-6 max-w-xl text-base text-ivory/70 md:text-lg">
            The page may have moved, or the link is incomplete. Start again from
            home, browse services, or message ALARA — we will point you the
            right way.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/" variant="gold" showArrow>
              BACK TO HOME
            </ButtonLink>
            <ButtonLink to="/services" variant="ghost">
              VIEW SERVICES
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              CONTACT
            </ButtonLink>
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.general)}
              external
              variant="ghost"
              trackName="404_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

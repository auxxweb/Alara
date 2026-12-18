import { Link } from 'react-router-dom'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { breadcrumbSchema } from '@/components/seo/schema'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useEnquiry } from '@/context/EnquiryContext'
import { blogPosts } from '@/data/blog'
import { images } from '@/data/images'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function Blog() {
  const { openEnquiry } = useEnquiry()

  return (
    <>
      <SEO
        title={pageSeo.blog.title}
        description={pageSeo.blog.description}
        keywords={pageSeo.blog.keywords}
        path={pageSeo.blog.path}
        image={pageSeo.blog.image}
      />
      <StructuredData
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />

      <PageHero
        eyebrow="Journal"
        title="Quiet advice for hair, skin and wedding days."
        subtitle="Written by the ALARA team — practical, unhurried, and meant to help you choose with clarity."
        backgroundImage={images.pageHeroes.blog}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
          <Button showArrow onClick={() => openEnquiry()}>
            ENQUIRE NOW
          </Button>
        </div>
      </section>

      <section className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="All stories"
            title="Read before you book — or after, as care."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg bg-cream"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.imageAlt || post.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    width={800}
                    height={500}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                    {post.category} · {formatDate(post.date)}
                  </p>
                  <h2 className="mt-3 font-serif text-2xl leading-snug text-burgundy-deep">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                    {post.excerpt}
                  </p>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.16em] text-burgundy">
                    Read more →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute right-0 top-0 w-52" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Still choosing a treatment?
          </h2>
          <p className="mt-5 text-ivory/70">
            Send a photo on WhatsApp. We will point you to the right service —
            and the article, if it helps.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="blog_cta_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

import { Link, useParams } from 'react-router-dom'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { articleSchema, breadcrumbSchema, faqSchema } from '@/components/seo/schema'
import { Accordion } from '@/components/ui/Accordion'
import { ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { blogPosts, getPostBySlug } from '@/data/blog'
import { getServiceBySlug } from '@/data/services'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'
import NotFound from '@/pages/NotFound'

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) return <NotFound />

  const related = post.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s) => s != null)
  const morePosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)
  const schema: Record<string, unknown>[] = [
    articleSchema(post) as Record<string, unknown>,
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]) as Record<string, unknown>,
  ]
  if (post.faqs?.length) {
    schema.push(
      faqSchema(
        post.faqs.map((item) => ({ question: item.q, answer: item.a })),
      ) as Record<string, unknown>,
    )
  }

  return (
    <>
      <SEO
        title={post.seoTitle}
        description={post.seoDescription}
        keywords={`${post.title}, beauty tips Kasaragod, ALARA Beauty Parlour, best salon in Kasaragod`}
        path={`/blog/${post.slug}`}
        image={post.image}
        type="article"
      />
      <StructuredData data={schema} />

      <PageHero
        eyebrow={`${post.category} · ${formatDate(post.date)}`}
        title={post.title}
        subtitle={post.excerpt}
        backgroundImage={post.image}
      />
      <section className="section-pad bg-ivory py-8">
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          <ButtonLink
            to={createWhatsAppLink(defaultWhatsAppMessages.general)}
            external
            showArrow
            trackName="blogpost_whatsapp"
          >
            ASK ALARA ON WHATSAPP
          </ButtonLink>
        </div>
      </section>

      <article className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
            {post.author}
          </p>
          <div className="mt-10 space-y-6">
            {post.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-base leading-relaxed text-ink/80 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {post.faqs?.length ? (
            <div className="mt-16">
              <SectionHeading eyebrow="From this piece" title="Quick answers." />
              <div className="mt-8">
                <Accordion
                  items={post.faqs.map((item, i) => ({
                    id: `${post.slug}-faq-${i}`,
                    question: item.q,
                    answer: item.a,
                  }))}
                />
              </div>
            </div>
          ) : null}

          {related.length > 0 ? (
            <div className="mt-16 border-t border-burgundy/10 pt-12">
              <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                Related services
              </p>
              <ul className="mt-4 space-y-3">
                {related.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                    >
                      {service.name} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </article>

      {morePosts.length > 0 ? (
        <section className="section-pad bg-cream py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Continue" title="More from the journal." />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {morePosts.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="rounded-lg bg-ivory p-6"
                >
                  <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                    {item.category}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl text-burgundy-deep">
                    {item.title}
                  </h2>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="relative overflow-hidden bg-burgundy py-20 grain section-pad md:py-28">
        <FloralCorner className="absolute left-0 top-0 w-52" tone="gold" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">
            Ready to turn this into an appointment?
          </h2>
          <p className="mt-5 text-ivory/70">
            WhatsApp ALARA with what you read — we will help you book the
            matching service.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="blogpost_cta_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

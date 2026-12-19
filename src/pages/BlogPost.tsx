import { Link, useParams } from 'react-router-dom'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { PageHero } from '@/components/hero/PageHero'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { articleSchema, breadcrumbSchema, faqSchema } from '@/components/seo/schema'
import { Accordion } from '@/components/ui/Accordion'
import { ButtonLink } from '@/components/ui/Button'
import { RichText } from '@/components/ui/RichText'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { blogPosts, getPostBySlug, type BlogSection } from '@/data/blog'
import { getServiceBySlug } from '@/data/services'
import { contact } from '@/data/contact'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'
import NotFound from '@/pages/NotFound'

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function ArticleSection({ section }: { section: BlogSection }) {
  const sub = section.level === 3
  const Heading = sub ? 'h3' : 'h2'
  return (
    <section className={sub ? 'mt-10' : 'mt-14'}>
      <Heading
        className={
          sub
            ? 'font-serif text-2xl text-burgundy-deep md:text-3xl'
            : 'font-serif text-3xl text-burgundy-deep md:text-4xl'
        }
      >
        {section.heading}
      </Heading>
      {section.image ? (
        <img
          src={section.image.src}
          alt={section.image.alt}
          className="mt-6 aspect-[16/10] w-full rounded-lg object-cover"
          loading="lazy"
          width={800}
          height={500}
        />
      ) : null}
      {section.table ? (
        <div
          className="mt-6 overflow-x-auto rounded-lg border border-burgundy/15"
          role="region"
          aria-label={section.heading}
          tabIndex={0}
        >
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm text-ink/80 md:text-base">
            <thead className="bg-burgundy text-ivory">
              <tr>
                {section.table.head.map((cell, i) =>
                  cell ? (
                    <th key={i} scope="col" className="px-4 py-3 font-medium">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className="px-4 py-3" />
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-burgundy/10 bg-cream">
              {section.table.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th
                    scope="row"
                    className="px-4 py-3 align-top font-semibold text-burgundy-deep"
                  >
                    {label}
                  </th>
                  {cells.map((cell, i) => (
                    <td key={i} className="px-4 py-3 align-top leading-relaxed">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      <div className="mt-5 space-y-4">
        {section.paragraphs.map((p) => (
          <p
            key={p.slice(0, 40)}
            className="text-base leading-relaxed text-ink/80 md:text-lg"
          >
            <RichText text={p} />
          </p>
        ))}
      </div>
      {section.bullets?.length ? (
        <ul className="mt-5 list-disc space-y-2 pl-5 text-base text-ink/75 md:text-lg">
          {section.bullets.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      ) : null}
      {section.closing?.length ? (
        <div className="mt-5 space-y-4">
          {section.closing.map((p) => (
            <p
              key={p.slice(0, 40)}
              className="text-base leading-relaxed text-ink/80 md:text-lg"
            >
              <RichText text={p} />
            </p>
          ))}
        </div>
      ) : null}
    </section>
  )
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) return <NotFound />

  const related = post.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s) => s != null)
  const landingLinks = post.relatedLandings?.length
    ? post.relatedLandings
    : related.map((s) => ({
        label: s.name,
        href: `/services/${s.slug}`,
      }))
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

  const cta = post.cta || {
    heading: 'Ready to turn this into an appointment?',
    body: 'WhatsApp ALARA with what you read — we will help you book the matching service.',
  }

  return (
    <>
      <SEO
        title={post.seoTitle}
        description={post.seoDescription}
        keywords={
          post.keywords ||
          `${post.title}, beauty tips Kasaragod, ALARA Salon, beauty parlour Kasaragod`
        }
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
        backgroundAlt={post.imageAlt}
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
          <ButtonLink
            to={`tel:${contact.phoneTel}`}
            external
            variant="secondary"
            trackName="blogpost_call"
          >
            CALL {contact.phoneDisplay}
          </ButtonLink>
        </div>
      </section>

      <article className="section-pad bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
            <p>{post.author}</p>
            <Link to="/blog" className="text-burgundy hover:text-burgundy-deep">
              ← Back to blog
            </Link>
          </div>
          <div className="mt-10 space-y-6">
            {post.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-base leading-relaxed text-ink/80 md:text-lg"
              >
                <RichText text={paragraph} />
              </p>
            ))}
          </div>

          {post.sections?.map((section) => (
            <ArticleSection key={section.heading} section={section} />
          ))}

          {post.faqs?.length ? (
            <div className="mt-16">
              <SectionHeading
                eyebrow="From this piece"
                title={post.faqTitle || 'Quick answers.'}
              />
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

          {post.closingSection ? (
            <ArticleSection section={post.closingSection} />
          ) : null}

          {landingLinks.length > 0 ? (
            <div className="mt-16 border-t border-burgundy/10 pt-12">
              <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/50">
                Continue with ALARA
              </p>
              <ul className="mt-4 space-y-3">
                {landingLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                    >
                      {link.label} →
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
            {cta.heading}
          </h2>
          <p className="mt-5 text-ivory/70">{cta.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={createWhatsAppLink(defaultWhatsAppMessages.book)}
              external
              variant="gold"
              showArrow
              trackName="blogpost_cta_whatsapp"
            >
              WHATSAPP ALARA
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              CONTACT
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

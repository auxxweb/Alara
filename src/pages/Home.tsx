import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { SEO, StructuredData } from '@/components/seo/SEO'
import { pageSeo } from '@/data/seo'
import { localBusinessSchema, websiteSchema } from '@/components/seo/schema'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button, ButtonLink } from '@/components/ui/Button'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { HeroCarousel } from '@/components/hero/HeroCarousel'
import { BeforeAfterSlider } from '@/components/transformations/BeforeAfterSlider'
import { YoutubeEmbed } from '@/components/media/YoutubeEmbed'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { StepIntoAlara } from '@/components/animations/StepIntoAlara'
import { useEnquiry } from '@/context/EnquiryContext'
import { contact } from '@/data/contact'
import { images } from '@/data/images'
import {
  services,
  signatureExperiences,
  discoveryOptions,
} from '@/data/services'
import { commercialLandings, pathForServiceSlug } from '@/data/commercialLandings'
import { offers, offerCtaLabelForIndex } from '@/data/offers'
import { whyAlara } from '@/data/whyAlara'
import { GoogleReviewsGrid } from '@/components/reviews/GoogleReviewsGrid'
import { transformations } from '@/data/transformations'
import { homeTransformationVideo } from '@/data/videos'
import {
  createWhatsAppLink,
  defaultWhatsAppMessages,
  offerWhatsAppLink,
} from '@/utils/whatsapp'
import { trackEvent } from '@/utils/analytics'
import { useReducedMotion, useIsMobile } from '@/hooks/useMedia'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const { openEnquiry } = useEnquiry()
  const reduced = useReducedMotion()
  const isMobile = useIsMobile()

  return (
    <>
      <SEO
        title={pageSeo.home.title}
        description={pageSeo.home.description}
        keywords={pageSeo.home.keywords}
        path={pageSeo.home.path}
        image={pageSeo.home.image}
      />
      <StructuredData data={[localBusinessSchema, websiteSchema()]} />

      <LuxuryHero onBook={() => openEnquiry()} />
      <BrandIntro />
      {!reduced && !isMobile ? <AlaraExperienceScroll /> : <ExperienceFallback />}
      <ServicePanels />
      <SignatureSection />
      <DiscoverySection />
      <RecommendationJourney />
      {!reduced ? (
        <StepIntoAlara />
      ) : (
        <section className="bg-burgundy-deep py-24 section-pad text-center text-ivory">
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">
            Step into ALARA
          </p>
          <h2 className="mt-4 font-serif text-4xl md:text-6xl">
            More than a salon.
            <br />
            An experience.
          </h2>
        </section>
      )}
      <TransformationsHome
        onCta={() =>
          openEnquiry({
            service: 'Hair Treatments',
            message: 'Hi ALARA, I am ready for my transformation.',
          })
        }
      />
      <WhySection />
      <OffersHome />
      <TestimonialsHome />
      <GoogleReviewCta />
      <VisitSection />
      <FinalCta onBook={() => openEnquiry()} />
    </>
  )
}

function LuxuryHero({ onBook }: { onBook: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-reveal]',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 1, ease: 'power3.out' },
      )
    }, ref)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={ref}
      className="relative isolate flex h-[88dvh] min-h-[520px] max-h-[920px] items-center justify-center overflow-hidden sm:min-h-[580px] md:h-screen md:max-h-none grain"
    >
      <HeroCarousel />
      <div className="pointer-events-none absolute inset-0 bg-burgundy-deep/45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-burgundy-deep/70 via-burgundy-deep/55 to-burgundy-deep/80" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-burgundy-deep/50 via-transparent to-burgundy-deep/50" />
      <FloralCorner className="pointer-events-none absolute left-0 top-24 hidden h-48 w-48 sm:block md:h-64 md:w-64" tone="gold" />
      <FloralCorner
        className="pointer-events-none absolute bottom-32 right-0 hidden h-40 w-40 rotate-180 sm:block md:h-56 md:w-56"
        tone="gold"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-5 pb-28 pt-28 text-center sm:px-8 sm:pb-24 sm:pt-32 md:pb-28 md:pt-36">
        <p
          data-hero-reveal
          className="w-full text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-champagne sm:text-[11px] sm:tracking-[0.32em]"
        >
          Kasaragod · Since {contact.since}
        </p>
        <h1 data-hero-reveal className="mt-5 w-full text-center sm:mt-6">
          <span className="block font-serif text-[clamp(3.25rem,12vw,7.5rem)] font-medium leading-[0.92] tracking-[0.04em] text-ivory drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
            ALARA
          </span>
          <span className="mx-auto mt-4 block max-w-2xl text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory sm:mt-5 sm:text-sm sm:tracking-[0.22em] md:text-base md:tracking-[0.26em]">
            Beauty Parlour & Wellness Centre
          </span>
        </h1>
        <div
          data-hero-reveal
          className="mx-auto mt-5 h-px w-16 bg-champagne/80 sm:mt-6 sm:w-20"
          aria-hidden
        />
        <p
          data-hero-reveal
          className="mx-auto mt-5 w-full max-w-2xl text-center font-serif text-xl italic text-gold drop-shadow-sm sm:mt-6 sm:text-2xl md:text-3xl"
        >
          Where beauty becomes confidence.
        </p>
        <p
          data-hero-reveal
          className="mx-auto mt-5 w-full max-w-3xl text-center font-serif text-[clamp(1.25rem,3.2vw,2rem)] font-semibold leading-snug text-ivory drop-shadow-[0_2px_16px_rgba(0,0,0,0.4)] sm:mt-6"
        >
          Premium hair, skin, makeup and wellness experiences in the heart of
          Kasaragod.
        </p>
        <div
          data-hero-reveal
          className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap"
        >
          <Button
            onClick={() => {
              trackEvent('hero_cta_book')
              onBook()
            }}
            variant="ivory"
            size="lg"
            showArrow
            className="w-full max-w-xs justify-center sm:w-auto sm:max-w-none"
          >
            BOOK YOUR EXPERIENCE
          </Button>
          <ButtonLink
            to="/services"
            variant="ghost"
            size="lg"
            className="w-full max-w-xs justify-center sm:w-auto sm:max-w-none"
          >
            EXPLORE SERVICES
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function BrandIntro() {
  return (
    <section className="relative overflow-hidden bg-ivory py-16 sm:py-24 md:py-32 section-pad">
      <FloralCorner className="absolute -right-4 top-10 hidden h-56 w-56 opacity-40 lg:hidden" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <p className="text-[11px] uppercase tracking-[0.2em] text-burgundy/60">
            Since {contact.since}
          </p>
          <h2 className="heading-display mt-5 max-w-4xl text-burgundy-deep sm:mt-6">
            Your beauty.
            <br />
            Your confidence.
            <br />
            Our care.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/70 sm:mt-8 sm:text-lg">
            Since 2017, ALARA has been creating personalised beauty experiences
            designed around you.
          </p>
          <div className="mt-8 flex flex-col gap-3 border-t border-burgundy/15 pt-8 text-xs uppercase tracking-[0.14em] text-burgundy sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-8 sm:pt-10 sm:text-sm sm:tracking-[0.16em]">
            <span>{contact.since} · Since</span>
            <span className="hidden text-champagne sm:inline">*</span>
            <span>Trusted Experience</span>
            <span className="hidden text-champagne sm:inline">*</span>
            <span>Premium Beauty Care</span>
          </div>
          <div className="mt-10 flex justify-center lg:justify-start">
            <ButtonLink to="/about" variant="secondary" showArrow>
              DISCOVER ALARA
            </ButtonLink>
          </div>
        </ScrollReveal>
        <div className="flex justify-center lg:justify-end">
          <YoutubeEmbed
            youtubeId={homeTransformationVideo.youtubeId}
            title={homeTransformationVideo.title}
          />
        </div>
      </div>
    </section>
  )
}

function AlaraExperienceScroll() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = ref.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-exp-layer]',
        { y: 80, opacity: 0.2, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 40%',
            scrub: 1,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-cream py-24 md:py-32 section-pad"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-burgundy/60">
        The ALARA Experience
      </p>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
        <div data-exp-layer className="relative aspect-[4/5] overflow-hidden">
          <img
            src={images.salon.experience}
            alt="ALARA entrance with branded mural and warm lit doorway"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>
        <div className="space-y-8">
          <h2
            data-exp-layer
            className="font-serif text-4xl text-burgundy-deep md:text-5xl"
          >
            Step inside a calmer kind of beauty.
          </h2>
          <p data-exp-layer className="text-ink/70 leading-relaxed">
            From the moment you arrive on MG Road, ALARA is designed for
            composure — warm wood, quiet light, and care that feels personal.
          </p>
          <div data-exp-layer className="grid grid-cols-2 gap-4">
            <img
              src={images.salon.experienceLounge}
              alt="ALARA waiting lounge with product wall and soft lighting"
              className="aspect-square object-cover object-center"
              loading="lazy"
            />
            <img
              src={images.salon.experiencePedicure}
              alt="ALARA pedicure station with reclining chairs"
              className="aspect-square object-cover object-center"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceFallback() {
  return (
    <section className="bg-cream py-20 section-pad">
      <div className="grid gap-8 md:grid-cols-2">
        <img
          src={images.salon.experience}
          alt="ALARA entrance with branded mural and warm lit doorway"
          className="aspect-[4/5] object-cover object-center"
          loading="lazy"
        />
        <div className="flex flex-col justify-center">
          <h2 className="font-serif text-4xl text-burgundy-deep">
            The ALARA Experience
          </h2>
          <p className="mt-4 text-ink/70">
            A premium beauty destination on MG Road, Kasaragod — crafted for
            calm, confidence and lasting care.
          </p>
        </div>
      </div>
    </section>
  )
}

function ServicePanels() {
  return (
    <section className="bg-burgundy-deep py-24 md:py-32 section-pad">
      <SectionHeading
        light
        eyebrow="Beauty salon in Kasaragod"
        title="Services guests enquire about most"
        subtitle="Bridal makeup, hair treatments, nanoplastia, cut & colour, facials and more — under one roof on MG Road."
      />
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {commercialLandings.map((l) => (
          <Link
            key={l.id}
            to={l.path}
            className="rounded-md border border-ivory/25 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-champagne hover:border-champagne hover:text-gold"
          >
            {l.h1.replace(' in Kasaragod', '').replace(' & Skincare', '')}
          </Link>
        ))}
      </div>
      <div className="mt-14 space-y-4">
        {services.slice(0, 8).map((s) => (
          <article
            key={s.id}
            className="group grid grid-cols-1 items-start gap-4 border-t border-ivory/15 py-8 transition sm:gap-6 lg:grid-cols-[80px_minmax(0,1fr)_minmax(0,1.2fr)_auto] lg:items-center lg:gap-10"
          >
            <span className="font-serif text-2xl text-champagne">{s.number}</span>
            <Link to={pathForServiceSlug(s.slug)} className="overflow-hidden">
              <img
                src={s.image}
                alt={`${s.name} at ALARA Salon, Kasaragod`}
                className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105 lg:aspect-[4/3] lg:max-w-xs"
                loading="lazy"
              />
            </Link>
            <div>
              <h3 className="font-serif text-3xl text-ivory md:text-4xl">
                <Link
                  to={pathForServiceSlug(s.slug)}
                  className="hover:text-champagne transition"
                >
                  {s.name}
                </Link>
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/65">
                {s.description}
              </p>
              <a
                href={createWhatsAppLink(s.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('service_whatsapp', { service: s.slug })}
                className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-champagne hover:text-gold"
              >
                WhatsApp ALARA <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <Link
              to={pathForServiceSlug(s.slug)}
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-ivory/70 transition group-hover:text-champagne"
            >
              Explore <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <ButtonLink to="/services" variant="ghost" showArrow>
          VIEW ALL SERVICES
        </ButtonLink>
      </div>
    </section>
  )
}

function SignatureSection() {
  return (
    <section className="bg-ivory py-24 md:py-32 section-pad">
      <SectionHeading
        eyebrow="Signature"
        title="Our Signature Experiences"
        subtitle="High-touch rituals designed as complete beauty journeys."
      />
      <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {signatureExperiences.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col border border-burgundy/10 bg-cream"
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className={[
                  'aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105',
                  item.imagePosition === 'top' ? 'object-top' : 'object-center',
                ].join(' ')}
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-serif text-2xl text-burgundy-deep">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">
                {item.description}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <ButtonLink to={item.link} variant="secondary" size="sm">
                  Discover
                </ButtonLink>
                <ButtonLink
                  to={createWhatsAppLink(item.whatsappMessage)}
                  external
                  size="sm"
                  showArrow
                >
                  {item.cta}
                </ButtonLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function DiscoverySection() {
  const [active, setActive] = useState<string | null>(null)
  const selected = discoveryOptions.find((o) => o.id === active)
  const matched = services.filter((s) => selected?.services.includes(s.id))

  return (
    <section className="bg-cream py-24 section-pad">
      <SectionHeading
        align="center"
        eyebrow="Discover"
        title="What are you looking for?"
        subtitle="Choose a path — we will guide you to the right ALARA experience."
      />
      <div className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {discoveryOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setActive(opt.id)}
            className={[
              'rounded-md border px-5 py-6 text-left text-sm uppercase tracking-[0.14em] transition',
              active === opt.id
                ? 'border-burgundy bg-burgundy text-ivory'
                : 'border-burgundy/20 bg-ivory text-burgundy hover:border-burgundy/50',
            ].join(' ')}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {selected ? (
        <div className="mx-auto mt-10 max-w-3xl border border-burgundy/10 bg-ivory p-6 md:p-8">
          <p className="text-[11px] uppercase tracking-[0.16em] text-burgundy/60">
            Recommended for you
          </p>
          <ul className="mt-4 space-y-3">
            {(matched.length ? matched : services.slice(0, 2)).map((s) => (
              <li key={s.id}>
                <Link
                  to={`/services/${s.slug}`}
                  className="font-serif text-2xl text-burgundy-deep hover:text-burgundy"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-center">
            <ButtonLink
              to={
                matched[0]
                  ? `/services/${matched[0].slug}`
                  : '/services'
              }
              showArrow
            >
              EXPLORE MY OPTIONS
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </section>
  )
}

function RecommendationJourney() {
  const { openEnquiry } = useEnquiry()
  const [step, setStep] = useState(0)
  const [category, setCategory] = useState('')

  const categories = [
    'Hair',
    'Skin',
    'Bridal',
    'Makeup',
    'Nails',
    'Grooming',
  ]

  return (
    <section className="bg-ivory py-24 section-pad">
      <div className="mx-auto max-w-3xl border border-burgundy/10 bg-cream p-8 md:p-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">
          Personalised path
        </p>
        <h2 className="mt-4 font-serif text-4xl text-burgundy-deep">
          {step === 0
            ? 'What brings you to ALARA?'
            : 'What are you looking for?'}
        </h2>
        {step === 0 ? (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCategory(c)
                  setStep(1)
                }}
                className="rounded-md border border-burgundy/25 px-4 py-3 text-xs uppercase tracking-[0.14em] text-burgundy hover:bg-burgundy hover:text-ivory"
              >
                {c}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <p className="text-ink/70">
              Based on <strong>{category}</strong>, we recommend starting with a
              personal consultation so we can tailor the right service for you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                showArrow
                onClick={() =>
                  openEnquiry({
                    service: category,
                    message: `Hi ALARA, I am interested in ${category} services.`,
                  })
                }
              >
                WHATSAPP MY RECOMMENDATION
              </Button>
              <Button variant="secondary" onClick={() => setStep(0)}>
                Start over
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function TransformationsHome({ onCta }: { onCta: () => void }) {
  const featured = transformations[0]

  return (
    <section className="bg-cream py-24 md:py-32 section-pad">
      <SectionHeading
        eyebrow="Transformations"
        title="See the difference"
        subtitle="Drag to reveal the transformation — then start yours at ALARA."
      />
      <div className="mx-auto mt-12 max-w-4xl">
        <BeforeAfterSlider
          before={featured.before}
          after={featured.after}
          altBefore={`${featured.title} before`}
          altAfter={`${featured.title} after`}
        />
        <p className="mt-4 text-center text-sm text-ink/60">
          {featured.service} — {featured.result}
        </p>
      </div>
      <div className="mt-14 text-center">
        <h3 className="font-serif text-3xl text-burgundy-deep md:text-5xl">
          Ready for your transformation?
        </h3>
        <p className="mt-3 text-ink/65">Your next look starts at ALARA.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={onCta} showArrow>
            START YOUR TRANSFORMATION
          </Button>
          <ButtonLink to="/before-after" variant="secondary">
            VIEW MORE
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function WhySection() {
  return (
    <section className="bg-ivory py-24 section-pad">
      <SectionHeading eyebrow="Trust" title="Why ALARA" />
      <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {whyAlara.map((item) => (
          <div key={item.number} className="border-t border-burgundy/15 pt-6">
            <p className="font-serif text-champagne text-xl">{item.number}</p>
            <h3 className="mt-3 font-serif text-2xl text-burgundy-deep">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              {item.description}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <ButtonLink to="/why-choose-us" variant="secondary" showArrow>
          WHY CHOOSE US
        </ButtonLink>
      </div>
    </section>
  )
}

function OffersHome() {
  return (
    <section className="bg-burgundy-deep py-24 md:py-32 section-pad">
      <SectionHeading
        light
        eyebrow="Promotions"
        title="Exclusive ALARA Offers"
        subtitle="Luxury beauty experiences, thoughtfully priced."
      />
      <div className="mt-14 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {offers.slice(0, 6).map((offer, index) => (
          <article
            key={offer.id}
            className={[
              'flex h-full flex-col overflow-hidden rounded-lg border',
              offer.featured
                ? 'border-champagne bg-burgundy text-ivory'
                : 'border-ivory/15 bg-burgundy/40 text-ivory',
            ].join(' ')}
          >
            <div className="aspect-[3/4] shrink-0 bg-burgundy-deep/80">
              <img
                src={offer.image}
                alt={offer.imageAlt}
                className="h-full w-full object-contain object-center"
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-serif text-2xl">{offer.title}</h3>
                {offer.subtitle ? (
                  <p className="mt-1 text-sm text-ivory/60">{offer.subtitle}</p>
                ) : null}
              </div>
              <ButtonLink
                className="mt-6"
                to={offerWhatsAppLink(offer.title)}
                external
                variant={offer.featured ? 'gold' : 'ghost'}
                size="sm"
                trackName="offer_click"
                aria-label={`WhatsApp ALARA about ${offer.title}`}
              >
                {offerCtaLabelForIndex(index)}
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <ButtonLink to="/offers" variant="ghost" showArrow>
          VIEW ALL OFFERS
        </ButtonLink>
      </div>
    </section>
  )
}

function TestimonialsHome() {
  return (
    <section className="bg-ivory py-24 section-pad">
      <SectionHeading
        title="Beauty that clients remember."
        subtitle="Real Google reviews from guests who visited ALARA on MG Road."
      />
      <div className="mt-14">
        <GoogleReviewsGrid limit={4} showSummary />
      </div>
    </section>
  )
}

function GoogleReviewCta() {
  return (
    <section className="bg-burgundy py-20 section-pad text-center">
      <h2 className="font-serif text-4xl text-ivory md:text-5xl">
        Loved your experience?
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-ivory/70">
        Your review helps someone discover ALARA.
      </p>
      <div className="mt-8 flex justify-center">
        <ButtonLink
          to={contact.links.googleWriteReview}
          external
          variant="gold"
          showArrow
          trackName="leave_review_click"
        >
          WRITE A REVIEW
        </ButtonLink>
      </div>
    </section>
  )
}

function VisitSection() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="grid lg:grid-cols-2">
        <img
          src={images.salon.storefront}
          alt="ALARA Beauty Parlour & Wellness Centre storefront on MG Road"
          className="h-full min-h-[360px] w-full object-cover"
          loading="lazy"
        />
        <div className="flex flex-col justify-center section-pad py-16">
          <p className="text-[11px] uppercase tracking-[0.2em] text-burgundy/60">
            Visit us
          </p>
          <h2 className="mt-4 font-serif text-4xl text-burgundy-deep md:text-5xl">
            MG Road, Kasaragod
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink/70">
            {contact.address.full}
          </p>
          <p className="mt-2 text-sm text-ink/60">{contact.hours}</p>
          <p className="mt-3 text-sm text-ink/70">
            <a
              href={`tel:${contact.phoneTel}`}
              className="hover:text-burgundy"
            >
              {contact.phoneDisplay}
            </a>
            <span className="mx-2 text-ink/30" aria-hidden>
              ·
            </span>
            <a
              href={`tel:${contact.phoneTelSecondary}`}
              className="hover:text-burgundy"
            >
              {contact.phoneDisplaySecondary}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to={contact.links.googleMaps}
              external
              showArrow
              trackName="maps_click"
            >
              GET DIRECTIONS
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              CONTACT
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function FinalCta({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative overflow-hidden bg-burgundy-deep py-24 md:py-32 section-pad text-center">
      <FloralCorner
        className="absolute left-4 top-8 h-40 w-40"
        tone="gold"
      />
      <p className="text-[11px] uppercase tracking-[0.22em] text-champagne">
        {contact.tagline}
      </p>
      <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl text-ivory md:text-6xl">
        Your next beauty chapter begins here.
      </h2>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button onClick={onBook} variant="ivory" size="lg" showArrow>
          BOOK YOUR EXPERIENCE
        </Button>
        <ButtonLink
          to={createWhatsAppLink(defaultWhatsAppMessages.book)}
          external
          variant="ghost"
          size="lg"
          trackName="final_whatsapp"
        >
          WHATSAPP ALARA
        </ButtonLink>
      </div>
    </section>
  )
}

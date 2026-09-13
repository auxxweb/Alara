import { images } from '@/data/images'
import { contact } from '@/data/contact'

export type LandingFaq = { question: string; answer: string }

export type LandingSection = {
  heading: string
  body: string[]
  bullets?: string[]
}

export type CommercialLanding = {
  id: string
  path: string
  title: string
  description: string
  keywords: string
  h1: string
  eyebrow: string
  subtitle: string
  image: string
  primaryWhatsApp: string
  ctaLabel: string
  intro: string[]
  sections: LandingSection[]
  faqs: LandingFaq[]
  related: { label: string; href: string }[]
  relatedArticleSlugs?: string[]
  serviceSlug?: string
}

const brand = contact.shortName

export const commercialLandings: CommercialLanding[] = [
  {
    id: 'bridal',
    path: '/bridal-makeup-kasaragod',
    title: 'Bridal Makeup in Kasaragod | ALARA Salon',
    description:
      'Looking for bridal makeup in Kasaragod? ALARA offers HD bridal, engagement and reception makeup on MG Road. Enquire about your wedding makeup consultation.',
    keywords:
      'bridal makeup Kasaragod, bridal makeup artist Kasaragod, bridal makeup in Kasaragod, bridal makeover Kasaragod, wedding makeup Kasaragod',
    h1: 'Bridal Makeup in Kasaragod',
    eyebrow: 'Bridal at ALARA',
    subtitle:
      'HD, long-wear bridal, engagement and reception makeup — composed calmly for your day on MG Road.',
    image: images.editorial.bridal,
    primaryWhatsApp:
      'Hi ALARA, I would like to enquire about bridal makeup in Kasaragod.',
    ctaLabel: 'BOOK BRIDAL CONSULTATION',
    serviceSlug: 'bridal-makeup',
    intro: [
      `If you are searching for bridal makeup in Kasaragod, you want more than a trend look — you want a finish that feels like you, photographs well, and holds through a long celebration.`,
      `At ${brand} Beauty Parlour & Wellness Centre on MG Road, bridal makeup begins with listening: outfit, jewellery, photography style and the mood you want to carry into the ceremony.`,
    ],
    sections: [
      {
        heading: 'Bridal makeup services at ALARA',
        body: [
          'We offer bridal makeup for ceremony, engagement and reception looks, including HD and celebrity-inspired finishes discussed during consultation.',
        ],
        bullets: [
          'Bridal makeup',
          'Engagement makeup',
          'Reception makeup',
          'HD makeup',
          'Celebrity-inspired makeup',
          'Bridal consultation',
        ],
      },
      {
        heading: 'Why choose ALARA for bridal makeup',
        body: [
          'Since 2017, guests in Kasaragod have come to ALARA for personal care — not rush appointments. Bridal mornings are paced so you feel steady, not hurried.',
          'You work with artists who explain coverage, colour and longevity before brushes begin, so the look matches your skin and your day.',
        ],
      },
      {
        heading: 'Bridal makeup process',
        body: [
          'Most bridal journeys follow three calm steps. Timelines vary by wedding schedule — WhatsApp us with your date and we will suggest a practical plan.',
        ],
        bullets: [
          'Consultation — share references, outfit notes and preferred finish',
          'Trial (when time allows) — refine colour, coverage and mood',
          'Wedding day — long-wear artistry for the moments that matter',
        ],
      },
      {
        heading: 'Makeup consultation & wedding-day preparation',
        body: [
          'A consultation helps us understand lighting, jewellery scale and how much definition you prefer. Clean, gently cared-for skin supports a smoother finish — avoid trying brand-new skincare in the final days unless advised.',
          'Arrive with clean skin on the day. Bring jewellery or hair references if they affect the makeup frame. We confirm timing personally when you book.',
        ],
      },
      {
        heading: 'Hair and skin around your bridal look',
        body: [
          'Many brides also plan facials, clean-ups or hair treatments in the weeks before the wedding. ALARA can discuss facial and hair options that support your timeline — without pushing treatments you do not need.',
          'Explore our facial and hair treatment pages, or ask during your bridal enquiry what sequence makes sense for your date.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How early should I book bridal makeup in Kasaragod?',
        answer:
          'As early as you can once your wedding date is fixed — especially for peak wedding months. WhatsApp ALARA with your date and we will check bridal availability.',
      },
      {
        question: 'What does bridal makeup include?',
        answer:
          'Bridal makeup at ALARA focuses on your ceremony, engagement or reception look as discussed in consultation. Exact inclusions are confirmed when you book — we do not publish a fixed package list here.',
      },
      {
        question: 'Can I discuss my bridal makeup look before booking?',
        answer:
          'Yes. Share photos, outfit notes and the finish you love on WhatsApp or through an enquiry. A consultation helps us plan the right approach.',
      },
      {
        question: 'Does bridal makeup include hairstyling?',
        answer:
          'Bridal makeup is listed as a makeup service. If you also want hair styling or treatments, tell us when you enquire so we can guide you on what ALARA can arrange for your day.',
      },
      {
        question: 'How should I prepare my skin before bridal makeup?',
        answer:
          'Keep skincare consistent and gentle. Avoid aggressive new products close to the wedding. Facials and clean-ups can be planned earlier in your timeline — ask us what fits your skin.',
      },
    ],
    related: [
      { label: 'Hair treatments in Kasaragod', href: '/hair-treatments-kasaragod' },
      { label: 'Facial & skincare', href: '/facial-skincare-kasaragod' },
      { label: 'Salon gallery', href: '/gallery' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    relatedArticleSlugs: [
      'how-to-choose-best-bridal-makeup-artist-kasaragod',
      'bridal-beauty-preparation-kasaragod',
      'engagement-party-makeup-kasaragod',
    ],
  },
  {
    id: 'nanoplastia',
    path: '/nanoplastia-kasaragod',
    title: 'Nanoplastia in Kasaragod | ALARA Salon',
    description:
      'Curious about nanoplastia in Kasaragod? Learn what the treatment involves, who may consider it, and enquire with ALARA on MG Road for a hair consultation.',
    keywords:
      'nanoplastia Kasaragod, nanoplastia treatment Kasaragod, nanoplastia hair treatment Kasaragod, hair smoothening Kasaragod, frizz control hair treatment Kasaragod',
    h1: 'Nanoplastia in Kasaragod',
    eyebrow: 'Hair treatments',
    subtitle:
      'A restorative smoothing conversation for guests seeking softer, more manageable hair — guided in person at ALARA.',
    image: images.editorial.hair,
    primaryWhatsApp:
      'Hi ALARA, I would like to enquire about nanoplastia hair treatment in Kasaragod.',
    ctaLabel: 'ENQUIRE ABOUT NANOPLASTIA',
    serviceSlug: 'hair-treatments',
    intro: [
      'Nanoplastia is one of the advanced hair treatments guests ask about at ALARA when they want smoother feel, shine and easier manageability — especially in Kerala’s humidity.',
      'Results depend on your hair’s current condition, history of colour or chemical services, and how you care for hair afterwards. We discuss suitability honestly before recommending any path.',
    ],
    sections: [
      {
        heading: 'What is nanoplastia?',
        body: [
          'Nanoplastia is a professional salon hair treatment aimed at improving softness, shine and manageability. It is offered at ALARA as part of our hair treatment menu alongside smoothening, keratin, hair Botox, permanent blow dry and hair spa.',
          'It is not a DIY home kit. Suitability and finish should be assessed on your hair in the salon.',
        ],
      },
      {
        heading: 'Who may consider nanoplastia?',
        body: [
          'Guests often explore nanoplastia when hair feels dry, frizzy or hard to style, or when they want a restorative, smoother finish after previous chemical services.',
          'If your primary goal is a specific cut or colour change, we may suggest sequencing colour, cut and treatment differently. Bring photos of the finish you like.',
        ],
      },
      {
        heading: 'Nanoplastia treatment process at ALARA',
        body: [
          'Every hair journey starts with a conversation about your hair history and daily routine. Timing and steps are confirmed during booking — we do not publish fixed durations here because hair length and condition vary.',
        ],
        bullets: [
          'Consultation and hair assessment',
          'Treatment applied as appropriate for your hair',
          'Professional finish and aftercare guidance',
        ],
      },
      {
        heading: 'Expected finish & aftercare',
        body: [
          'Many guests look for softer movement, better shine and less daily frizz struggle. Individual results vary. We will not promise “permanent straight hair,” “100% damage-free” outcomes, or identical results for every guest.',
          'Aftercare usually includes gentler washing habits and products suited to treated hair. We share practical guidance when you book.',
        ],
      },
      {
        heading: 'Nanoplastia vs other hair treatments',
        body: [
          'ALARA also offers hair smoothening, keratin, hair Botox, permanent blow dry and hair spa. The right choice depends on your goal — softer texture, frizz control, restorative feel or everyday spa care.',
          'If you are unsure, WhatsApp a photo and describe what you want hair to feel like after the service. We will help you compare options without pressure.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is nanoplastia?',
        answer:
          'A professional salon hair treatment focused on softness, shine and manageability. At ALARA it is discussed during a hair consultation based on your hair’s condition.',
      },
      {
        question: 'Is nanoplastia suitable for every hair type?',
        answer:
          'Not always. Colour history, breakage, and scalp comfort matter. We assess suitability in person rather than recommending blindly online.',
      },
      {
        question: 'How long does a nanoplastia appointment take?',
        answer:
          'It varies with hair length and condition. We confirm timing when you enquire or book.',
      },
      {
        question: 'What aftercare is recommended?',
        answer:
          'Typically gentler washing and care suited to treated hair. Specific product and wash guidance is shared at the salon for your treatment.',
      },
      {
        question: 'How is nanoplastia different from keratin or smoothening?',
        answer:
          'All three can support smoother, more manageable hair, but they are chosen for different goals and hair conditions. ALARA helps you compare during consultation.',
      },
    ],
    related: [
      { label: 'Hair treatments in Kasaragod', href: '/hair-treatments-kasaragod' },
      { label: 'Keratin treatment', href: '/keratin-treatment-kasaragod' },
      { label: 'Hair salon services', href: '/hair-salon-kasaragod' },
      { label: 'Before & after', href: '/before-after' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    relatedArticleSlugs: [
      'nanoplastia-kasaragod-guide',
      'hair-treatments-kasaragod-guide',
      'keratin-treatment-kasaragod-guide',
    ],
  },
  {
    id: 'hair-treatments',
    path: '/hair-treatments-kasaragod',
    title: 'Hair Treatments in Kasaragod | ALARA Salon',
    description:
      'Explore hair treatments in Kasaragod at ALARA — keratin, smoothening, nanoplastia, hair spa and more. Enquire for guidance that fits your hair goals.',
    keywords:
      'hair treatment Kasaragod, keratin treatment Kasaragod, hair smoothening Kasaragod, hair spa Kasaragod, hair treatment salon Kasaragod',
    h1: 'Hair Treatments in Kasaragod',
    eyebrow: 'Hair care',
    subtitle:
      'Smoothening, keratin, nanoplastia, hair Botox, permanent blow dry and hair spa — chosen with your hair, not a one-size menu.',
    image: images.editorial.hair,
    primaryWhatsApp:
      'Hi ALARA, I would like to enquire about hair treatments in Kasaragod.',
    ctaLabel: 'BOOK HAIR CONSULTATION',
    serviceSlug: 'hair-treatments',
    intro: [
      'Hair treatments in Kasaragod are often searched by guests dealing with frizz, dryness or styling fatigue in humid weather. ALARA helps you choose a path that matches your hair’s condition and your daily routine.',
      'We do not push a single “best” treatment for everyone. Consultation comes first.',
    ],
    sections: [
      {
        heading: 'Hair treatments available at ALARA',
        body: [
          'Our hair treatment menu includes options for smoother manageability and restorative care. Current promotional pricing, when available, is listed on the Offers page.',
        ],
        bullets: [
          'Hair smoothening',
          'Keratin',
          'Hair Botox',
          'Nanoplastia',
          'Permanent blow dry',
          'Hair spa',
        ],
      },
      {
        heading: 'How to choose the right treatment',
        body: [
          'Start with your goal: less frizz, softer feel, easier styling, or a spa refresh. Share whether you colour your hair and how often you heat-style.',
          'For a deeper comparison of nanoplastia specifically, see our nanoplastia page. For cuts and colour, visit the hair salon page.',
        ],
      },
      {
        heading: 'What to expect',
        body: [
          'You can expect a calm salon environment on MG Road, clear explanation before we begin, and aftercare notes suited to the service you choose.',
          'Results vary by hair type and aftercare. We prefer honest guidance over exaggerated promises.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which hair treatment is suitable for frizzy hair?',
        answer:
          'Smoothening, keratin or nanoplastia may be discussed depending on your hair. WhatsApp ALARA with a photo for personalised guidance.',
      },
      {
        question: 'What is the difference between keratin and smoothening?',
        answer:
          'Both can improve softness and manageability; the better fit depends on your hair and the finish you want. We compare options during consultation.',
      },
      {
        question: 'How often can I get a hair spa?',
        answer:
          'Hair spa frequency depends on your hair’s needs and other chemical services. Ask us for a sensible rhythm when you visit.',
      },
      {
        question: 'Can I colour my hair after a treatment?',
        answer:
          'Sometimes yes, with timing guidance. Tell us your colour plans when you enquire so we can sequence services thoughtfully.',
      },
    ],
    related: [
      { label: 'Nanoplastia in Kasaragod', href: '/nanoplastia-kasaragod' },
      { label: 'Keratin treatment', href: '/keratin-treatment-kasaragod' },
      { label: 'Hair smoothening', href: '/hair-smoothening-kasaragod' },
      { label: 'Hair salon & colour', href: '/hair-salon-kasaragod' },
      { label: 'Current offers', href: '/offers' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    relatedArticleSlugs: [
      'hair-treatments-kasaragod-guide',
      'keratin-treatment-kasaragod-guide',
      'hair-smoothening-vs-keratin-kasaragod',
    ],
  },
  {
    id: 'hair-salon',
    path: '/hair-salon-kasaragod',
    title: 'Hair Salon in Kasaragod | ALARA Salon',
    description:
      'Looking for a hair salon in Kasaragod? ALARA offers haircuts, hair colouring, highlights and styling on MG Road. Enquire or WhatsApp to book.',
    keywords:
      'hair salon Kasaragod, hair colouring Kasaragod, hair colour salon Kasaragod, hair styling Kasaragod, ladies hair salon Kasaragod, hair highlights Kasaragod',
    h1: 'Hair Salon in Kasaragod',
    eyebrow: 'Cut & colour',
    subtitle:
      'Customised haircuts, global colour, highlights and polished styling for everyday and occasion looks.',
    image: images.editorial.hairColour,
    primaryWhatsApp:
      'Hi ALARA, I would like to enquire about haircut and hair colour in Kasaragod.',
    ctaLabel: 'BOOK HAIR SERVICE',
    serviceSlug: 'haircut-hair-colour',
    intro: [
      'A good hair salon visit in Kasaragod should leave you with a cut and colour that suits your face, lifestyle and maintenance comfort — not only a trend photo.',
      'ALARA’s haircut and colour services are personalised. Bring references; we will advise what will wear well day to day.',
    ],
    sections: [
      {
        heading: 'Haircut, colour and styling services',
        body: [
          'From classic shapes to colour refresh and highlights, we focus on precision and finish.',
        ],
        bullets: [
          'Haircut (U cut / V cut)',
          'Customised haircuts',
          'Global colour',
          'Highlights',
          'Hair colour refresh',
          'Blow dry & styling',
        ],
      },
      {
        heading: 'Ladies hair salon experience',
        body: [
          'ALARA is a premium beauty parlour and wellness centre welcoming guests for hair, skin, makeup and grooming. Expect a calm space, clear communication and unhurried care.',
        ],
      },
      {
        heading: 'Pairing colour with treatments',
        body: [
          'If you also want keratin, smoothening or nanoplastia, tell us your goals so we can sequence colour and treatment sensibly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you offer hair colouring and highlights?',
        answer:
          'Yes — global colour, highlights and colour refresh are part of ALARA’s haircut and colour menu.',
      },
      {
        question: 'Can I get a customised haircut?',
        answer:
          'Yes. We discuss face shape, hair density and how you style hair daily before cutting.',
      },
      {
        question: 'Should I book treatment and colour on the same day?',
        answer:
          'Not always. Share your plans when you enquire — we will recommend a practical sequence.',
      },
    ],
    related: [
      { label: 'Hair treatments', href: '/hair-treatments-kasaragod' },
      { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
      { label: 'Keratin treatment', href: '/keratin-treatment-kasaragod' },
      { label: 'Bridal makeup', href: '/bridal-makeup-kasaragod' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    relatedArticleSlugs: [
      'hair-colour-preparation-kasaragod',
      'hair-treatments-kasaragod-guide',
    ],
  },
  {
    id: 'facial-skincare',
    path: '/facial-skincare-kasaragod',
    title: 'Facial & Skincare in Kasaragod | ALARA Salon',
    description:
      'Book facial and skincare services in Kasaragod at ALARA — Hydra, O3, diamond, brightening and skin-focused care on MG Road. Enquire today.',
    keywords:
      'facial Kasaragod, facial salon Kasaragod, skincare Kasaragod, skin treatment Kasaragod, Hydra facial Kasaragod',
    h1: 'Facial & Skincare in Kasaragod',
    eyebrow: 'Skin & wellness',
    subtitle:
      'Facials and skin-focused care for glow, clarity and calm — guided by your skin’s needs, not a one-size ritual.',
    image: images.editorial.facial,
    primaryWhatsApp:
      'Hi ALARA, I would like to enquire about facial and skincare in Kasaragod.',
    ctaLabel: 'ENQUIRE ABOUT FACIALS',
    serviceSlug: 'facial-treatments',
    intro: [
      'Facial searches in Kasaragod often come from guests wanting fresher-looking skin, help with dullness, or a thoughtful clean-up before an event.',
      'ALARA offers advanced facial options and related skin treatments. We avoid medical claims — our focus is professional beauty and wellness care.',
    ],
    sections: [
      {
        heading: 'Facial treatments at ALARA',
        body: [
          'Facial choices are discussed based on your concerns and skin comfort.',
        ],
        bullets: [
          'Hydra facial',
          'O3 facial',
          'Diamond facial',
          'Anti-aging facial',
          'Skin brightening',
          'Clean up & D-tan',
        ],
      },
      {
        heading: 'Skin treatments',
        body: [
          'For guests seeking clearer, brighter-looking skin, ALARA also offers concern-focused skin treatments such as acne care, pigmentation care, brightening, D-tan and clean-up — always with realistic expectations.',
        ],
      },
      {
        heading: 'Bridal skin preparation',
        body: [
          'Brides often plan facials weeks before the wedding rather than in the final days. Ask us to build a simple timeline alongside bridal makeup.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which facial is right for my skin?',
        answer:
          'It depends on dryness, dullness, sensitivity and your goals. Describe your concerns on WhatsApp or during a visit — we will suggest options from our menu.',
      },
      {
        question: 'Are your facials medical treatments?',
        answer:
          'No. ALARA provides professional beauty and wellness facial and skin care services, not medical or dermatological treatment claims.',
      },
      {
        question: 'Can I book a facial before bridal makeup?',
        answer:
          'Yes — ideally earlier in your wedding timeline. We can help you plan around your bridal makeup date.',
      },
    ],
    related: [
      { label: 'Bridal makeup', href: '/bridal-makeup-kasaragod' },
      { label: 'Hair treatments', href: '/hair-treatments-kasaragod' },
      { label: 'Offers', href: '/offers' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    relatedArticleSlugs: [
      'prepare-skin-before-wedding',
      'bridal-beauty-preparation-kasaragod',
    ],
  },
  {
    id: 'keratin',
    path: '/keratin-treatment-kasaragod',
    title: 'Keratin Treatment in Kasaragod | ALARA Salon',
    description:
      'Considering keratin treatment in Kasaragod? ALARA helps you understand suitability, aftercare and how keratin compares with smoothening or nanoplastia. Enquire on MG Road.',
    keywords:
      'keratin treatment Kasaragod, keratin Kasaragod, keratin hair treatment Kasaragod, hair smoothening Kasaragod, frizz hair treatment Kasaragod',
    h1: 'Keratin Treatment in Kasaragod',
    eyebrow: 'Hair treatments',
    subtitle:
      'A professional keratin conversation for guests seeking softer, more manageable hair — assessed in person at ALARA.',
    image: images.editorial.hair,
    primaryWhatsApp:
      'Hi ALARA, I would like to enquire about keratin treatment in Kasaragod.',
    ctaLabel: 'ENQUIRE ABOUT KERATIN',
    serviceSlug: 'hair-treatments',
    relatedArticleSlugs: [
      'keratin-treatment-kasaragod-guide',
      'hair-smoothening-vs-keratin-kasaragod',
      'hair-treatments-kasaragod-guide',
    ],
    intro: [
      'Keratin treatment is one of the most requested hair services when guests in Kasaragod want smoother feel and easier daily styling — especially with humidity.',
      'At ALARA, keratin is never a default recommendation. We look at your hair history, colour, and how you style hair before suggesting keratin, smoothening, nanoplastia or spa care.',
    ],
    sections: [
      {
        heading: 'What keratin treatment is',
        body: [
          'Keratin is a professional salon treatment aimed at improving softness and manageability. It sits on ALARA’s hair treatment menu alongside smoothening, nanoplastia, hair Botox, permanent blow dry and hair spa.',
          'Results and longevity vary by hair type, aftercare and previous chemical services. We do not promise identical outcomes for every guest.',
        ],
      },
      {
        heading: 'Who may consider keratin',
        body: [
          'Guests often explore keratin when hair feels frizzy, dry or time-consuming to style. If your main goal is a dramatic colour change or a restorative nanoplastia conversation, we may sequence services differently.',
        ],
      },
      {
        heading: 'Keratin vs smoothening vs nanoplastia',
        body: [
          'These treatments can overlap in “smoother hair” goals but are chosen for different hair conditions and finishes. ALARA compares options during consultation — see our dedicated smoothening and nanoplastia pages for deeper reading.',
        ],
      },
      {
        heading: 'Aftercare',
        body: [
          'Aftercare typically includes gentler washing habits and products suited to treated hair. Specific guidance is shared when you book, based on the service performed.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does keratin treatment last?',
        answer:
          'It varies with hair type, wash routine and aftercare. We give a realistic range for your hair during consultation rather than a one-size promise.',
      },
      {
        question: 'Is keratin safe for coloured hair?',
        answer:
          'Often it can be discussed, with careful sequencing. Tell us your colour history when you enquire.',
      },
      {
        question: 'Should I choose keratin or nanoplastia?',
        answer:
          'It depends on your hair and goals. WhatsApp ALARA with a photo and we will help you compare without pressure.',
      },
      {
        question: 'Do you offer keratin offers in Kasaragod?',
        answer:
          'When promotional pricing is available, it appears on our Offers page. Enquire to confirm current availability.',
      },
    ],
    related: [
      { label: 'Hair smoothening', href: '/hair-smoothening-kasaragod' },
      { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
      { label: 'Hair treatments', href: '/hair-treatments-kasaragod' },
      { label: 'Current offers', href: '/offers' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
  },
  {
    id: 'smoothening',
    path: '/hair-smoothening-kasaragod',
    title: 'Hair Smoothening in Kasaragod | ALARA Salon',
    description:
      'Explore hair smoothening in Kasaragod at ALARA — what it involves, who it may suit, and how it compares with keratin. Enquire for a hair consultation on MG Road.',
    keywords:
      'hair smoothening Kasaragod, hair smoothing Kasaragod, smoothening treatment Kasaragod, keratin treatment Kasaragod, frizz control Kasaragod',
    h1: 'Hair Smoothening in Kasaragod',
    eyebrow: 'Hair treatments',
    subtitle:
      'Professional smoothening for guests seeking easier manageability — guided honestly for Kerala weather and your routine.',
    image: images.editorial.hair,
    primaryWhatsApp:
      'Hi ALARA, I would like to enquire about hair smoothening in Kasaragod.',
    ctaLabel: 'ENQUIRE ABOUT SMOOTHENING',
    serviceSlug: 'hair-treatments',
    relatedArticleSlugs: [
      'hair-smoothening-vs-keratin-kasaragod',
      'hair-treatments-kasaragod-guide',
      'keratin-treatment-kasaragod-guide',
    ],
    intro: [
      'Hair smoothening is a frequent search for guests dealing with frizz and styling time in Kasaragod’s climate. ALARA offers smoothening as part of a broader hair treatment menu — chosen only when it fits your hair.',
    ],
    sections: [
      {
        heading: 'What hair smoothening involves',
        body: [
          'Smoothening is a professional salon service aimed at improving softness and day-to-day manageability. Suitability depends on hair condition and history.',
          'We explain the process and aftercare before you book, and we avoid exaggerated “permanent straight” claims.',
        ],
      },
      {
        heading: 'Smoothening vs keratin',
        body: [
          'Both can support smoother, more manageable hair. The better fit depends on your hair and the finish you want. Read our comparison article or ask during consultation.',
        ],
      },
      {
        heading: 'Pairing with cut or colour',
        body: [
          'A cut can change how a treatment wears. Colour and smoothening may need sequencing. Share your full plan when you enquire.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is hair smoothening the same as keratin?',
        answer:
          'No. They can serve similar goals but are selected differently. ALARA helps you compare for your hair.',
      },
      {
        question: 'Will smoothening make my hair bone-straight forever?',
        answer:
          'We do not promise permanent straight hair for every guest. Finish and longevity vary — we discuss realistic expectations in person.',
      },
      {
        question: 'Can I smoothen hair before a wedding?',
        answer:
          'Often yes, with timing guidance. Tell us your wedding date so we can plan treatment and bridal prep thoughtfully.',
      },
    ],
    related: [
      { label: 'Keratin treatment', href: '/keratin-treatment-kasaragod' },
      { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
      { label: 'Hair treatments', href: '/hair-treatments-kasaragod' },
      { label: 'Bridal makeup', href: '/bridal-makeup-kasaragod' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
  },
]

export const getLandingByPath = (path: string) =>
  commercialLandings.find((l) => l.path === path)

export const getLandingById = (id: string) =>
  commercialLandings.find((l) => l.id === id)

/** Map legacy /services/{slug} category pages to Month 1 commercial landings */
export const serviceLandingPath: Record<string, string> = {
  'bridal-makeup': '/bridal-makeup-kasaragod',
  'hair-treatments': '/hair-treatments-kasaragod',
  'haircut-hair-colour': '/hair-salon-kasaragod',
  'facial-treatments': '/facial-skincare-kasaragod',
  'skin-treatments': '/facial-skincare-kasaragod',
}

export function pathForServiceSlug(slug: string) {
  return serviceLandingPath[slug] || `/services/${slug}`
}

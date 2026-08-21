import { images } from './images'

export type ServiceCategory = {
  id: string
  slug: string
  number: string
  name: string
  shortName: string
  description: string
  cta: string
  whatsappMessage: string
  image: string
  benefits: string[]
  services: string[]
  whoFor: string
  seoTitle: string
  seoDescription: string
}

export const services: ServiceCategory[] = [
  {
    id: 'bridal',
    slug: 'bridal-makeup',
    number: '01',
    name: 'Bridal Makeup',
    shortName: 'Bridal',
    description:
      'Look stunning on your special day with professional bridal makeup from ALARA. HD makeup, celebrity-inspired makeup and engagement makeup tailored for flawless bridal elegance.',
    cta: 'ENQUIRE ABOUT BRIDAL MAKEUP',
    whatsappMessage: 'Hi ALARA, I would like to enquire about Bridal Makeup.',
    image: images.editorial.bridal,
    benefits: [
      'Personalised bridal consultation',
      'HD & long-wear makeup techniques',
      'Engagement, reception & ceremony looks',
      'Calm, premium bridal experience',
    ],
    services: [
      'Bridal Makeup',
      'Engagement Makeup',
      'Reception Makeup',
      'HD Makeup',
      'Celebrity-inspired Makeup',
      'Bridal Consultation',
    ],
    whoFor:
      'Brides and wedding parties seeking a refined, camera-ready look for their special occasions in Kasaragod and surrounding areas.',
    seoTitle: 'Bridal Makeup in Kasaragod | ALARA Beauty Parlour',
    seoDescription:
      'Professional bridal makeup in Kasaragod. HD makeup, engagement and reception looks at ALARA Beauty Parlour & Wellness Centre on MG Road.',
  },
  {
    id: 'hair-treatments',
    slug: 'hair-treatments',
    number: '02',
    name: 'Hair Treatments',
    shortName: 'Hair Treatments',
    description:
      'Transform your hair with smoothing, keratin, Botox, nanoplastia and professional styling services designed for smooth, healthy and beautiful hair.',
    cta: 'BOOK HAIR TREATMENT',
    whatsappMessage: 'Hi ALARA, I would like to enquire about hair treatments.',
    image: images.editorial.hair,
    benefits: [
      'Professional hair transformation',
      'Smooth, manageable results',
      'Personalised treatment guidance',
      'Premium salon environment',
    ],
    services: [
      'Hair Smoothening',
      'Keratin',
      'Hair Botox',
      'Nanoplastia',
      'Permanent Blow Dry',
      'Hair Spa',
    ],
    whoFor:
      'Anyone seeking smoother, healthier hair — from everyday care to advanced transformation treatments.',
    seoTitle: 'Hair Treatments in Kasaragod | Keratin, Smoothing & More',
    seoDescription:
      'Keratin, hair smoothening, Botox and nanoplastia in Kasaragod at ALARA. Book your hair transformation today.',
  },
  {
    id: 'haircut-colour',
    slug: 'haircut-hair-colour',
    number: '03',
    name: 'Haircut & Hair Colour',
    shortName: 'Haircut & Colour',
    description:
      'Refresh your look with stylish haircuts and modern hair colouring including highlights, global colour and customised haircuts.',
    cta: 'BOOK HAIR SERVICE',
    whatsappMessage:
      'Hi ALARA, I would like to enquire about haircut and hair colour services.',
    image: images.editorial.hairColour,
    benefits: [
      'Customised cuts for your face & lifestyle',
      'Modern colour techniques',
      'Highlights & global colour',
      'Expert finish & styling',
    ],
    services: [
      'Haircut (U Cut / V Cut)',
      'Customised Haircuts',
      'Global Colour',
      'Highlights',
      'Hair Colour Refresh',
      'Blow Dry & Styling',
    ],
    whoFor:
      'Guests looking for a fresh cut, colour transformation or a polished everyday style.',
    seoTitle: 'Haircut & Hair Colour Salon in Kasaragod | ALARA',
    seoDescription:
      'Stylish haircuts, highlights and hair colouring at ALARA Beauty Parlour on MG Road, Kasaragod.',
  },
  {
    id: 'facial',
    slug: 'facial-treatments',
    number: '04',
    name: 'Facial & Skin Treatments',
    shortName: 'Facials',
    description:
      'Revitalize your skin with advanced facial treatments including Hydra facial, O3 facial, diamond facial, anti-aging facial and skin brightening treatments.',
    cta: 'EXPLORE FACIALS',
    whatsappMessage: 'Hi ALARA, I would like to enquire about facial treatments.',
    image: images.editorial.facial,
    benefits: [
      'Advanced facial rituals',
      'Brightening & anti-aging care',
      'Skin-focused personalisation',
      'Relaxing wellness experience',
    ],
    services: [
      'Hydra Facial',
      'O3 Facial',
      'Diamond Facial',
      'Anti-Aging Facial',
      'Skin Brightening',
      'Clean Up & D-Tan',
    ],
    whoFor:
      'Anyone seeking healthier, glowing skin — from deep cleansing to specialised facial care.',
    seoTitle: 'Facial Treatments in Kasaragod | ALARA Skin Care',
    seoDescription:
      'Hydra facial, O3, diamond and anti-aging facials in Kasaragod at ALARA Beauty Parlour & Wellness Centre.',
  },
  {
    id: 'nails',
    slug: 'nails',
    number: '05',
    name: 'Nail Art & Extensions',
    shortName: 'Nails',
    description:
      'Enhance your look with stylish nail art and professional nail extension services.',
    cta: 'EXPLORE NAILS',
    whatsappMessage: 'Hi ALARA, I would like to enquire about nail services.',
    image: images.editorial.nails,
    benefits: [
      'Creative nail art',
      'Professional extensions',
      'Clean, precise application',
      'Occasion-ready finishes',
    ],
    services: ['Nail Art', 'Nail Extensions', 'Gel Finishes', 'Nail Care'],
    whoFor:
      'Guests who want polished, stylish nails for everyday wear or special occasions.',
    seoTitle: 'Nail Art & Extensions in Kasaragod | ALARA',
    seoDescription:
      'Professional nail art and nail extensions at ALARA Beauty Parlour, MG Road, Kasaragod.',
  },
  {
    id: 'waxing',
    slug: 'waxing',
    number: '06',
    name: 'Waxing & Grooming',
    shortName: 'Waxing',
    description:
      'Enjoy smooth and flawless skin with professional waxing and grooming services.',
    cta: 'BOOK WAXING',
    whatsappMessage: 'Hi ALARA, I would like to enquire about waxing services.',
    image: images.editorial.waxing,
    benefits: [
      'Professional waxing techniques',
      'Smooth, clean results',
      'Full arm & leg options',
      'Comfort-focused care',
    ],
    services: [
      'Full Arm Waxing',
      'Full Leg Waxing',
      'Face Waxing',
      'Body Grooming',
    ],
    whoFor: 'Anyone seeking smooth, well-groomed skin with professional care.',
    seoTitle: 'Waxing & Grooming in Kasaragod | ALARA',
    seoDescription:
      'Professional waxing and grooming services at ALARA Beauty Parlour & Wellness Centre, Kasaragod.',
  },
  {
    id: 'manicure-pedicure',
    slug: 'manicure-pedicure',
    number: '07',
    name: 'Manicure & Pedicure',
    shortName: 'Mani / Pedi',
    description:
      'Pamper your hands and feet with relaxing manicure, pedicure and spa care.',
    cta: 'BOOK MANICURE / PEDICURE',
    whatsappMessage:
      'Hi ALARA, I would like to enquire about manicure and pedicure.',
    image: images.editorial.manicure,
    benefits: [
      'Relaxing spa pedicure experience',
      'Classic & spa manicure',
      'Clean, premium stations',
      'Self-care that feels luxurious',
    ],
    services: [
      'Spa Manicure',
      'Spa Pedicure',
      'Classic Manicure',
      'Classic Pedicure',
    ],
    whoFor:
      'Guests looking for hand and foot pampering — everyday care or a spa ritual.',
    seoTitle: 'Manicure & Pedicure in Kasaragod | ALARA Spa Care',
    seoDescription:
      'Spa manicure and pedicure at ALARA Beauty Parlour & Wellness Centre on MG Road, Kasaragod.',
  },
  {
    id: 'skin',
    slug: 'skin-treatments',
    number: '08',
    name: 'Skin & Beauty Treatments',
    shortName: 'Skin Care',
    description:
      'Improve your skin health with specialised treatments for acne, pigmentation and other skin concerns.',
    cta: 'ENQUIRE ABOUT SKIN CARE',
    whatsappMessage: 'Hi ALARA, I would like to enquire about skin treatments.',
    image: images.editorial.skin,
    benefits: [
      'Concern-focused skin care',
      'Brightening & clarifying rituals',
      'Personalised recommendations',
      'Professional wellness setting',
    ],
    services: [
      'Acne Care Treatments',
      'Pigmentation Care',
      'Skin Brightening',
      'D-Tan Treatments',
      'Clean Up',
    ],
    whoFor:
      'Anyone seeking clearer, brighter, healthier-looking skin with professional guidance.',
    seoTitle: 'Skin Treatments in Kasaragod | ALARA Wellness',
    seoDescription:
      'Skin treatments for glow, clarity and care at ALARA Beauty Parlour & Wellness Centre, Kasaragod.',
  },
  {
    id: 'microblading',
    slug: 'microblading-piercing',
    number: '09',
    name: 'Microblading & Piercing',
    shortName: 'Microblading',
    description:
      'Enhance your facial beauty with professional microblading, eyebrow shading and ear or nose piercing.',
    cta: 'ENQUIRE NOW',
    whatsappMessage:
      'Hi ALARA, I would like to enquire about microblading and piercing.',
    image: images.editorial.microblading,
    benefits: [
      'Defined, natural-looking brows',
      'Professional piercing care',
      'Detail-focused artistry',
      'Hygienic, calm environment',
    ],
    services: [
      'Microblading',
      'Eyebrow Shading',
      'Ear Piercing',
      'Nose Piercing',
    ],
    whoFor:
      'Guests seeking refined brow definition or professional piercing services.',
    seoTitle: 'Microblading & Piercing in Kasaragod | ALARA',
    seoDescription:
      'Professional microblading, eyebrow shading and piercing at ALARA Beauty Parlour, Kasaragod.',
  },
]

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug)

export const signatureExperiences = [
  {
    id: 'hair-transformation',
    title: 'Signature Hair Transformation',
    description:
      'Advanced smoothing, keratin and restorative rituals crafted for lasting softness and shine.',
    image: images.editorial.hairGloss,
    imagePosition: 'center' as const,
    cta: 'BOOK HAIR TRANSFORMATION',
    whatsappMessage:
      'Hi ALARA, I would like to enquire about a Signature Hair Transformation.',
    link: '/services/hair-treatments',
  },
  {
    id: 'bridal-signature',
    title: 'Bridal Signature Experience',
    description:
      'A composed bridal journey — consultation to final look — designed around your day.',
    image: images.editorial.bridal,
    imagePosition: 'center' as const,
    cta: 'BOOK BRIDAL CONSULTATION',
    whatsappMessage: 'Hi ALARA, I would like to enquire about bridal makeup.',
    link: '/services/bridal-makeup',
  },
  {
    id: 'facial-ritual',
    title: 'Luxury Facial Ritual',
    description:
      'Advanced facials that restore glow, calm the skin and leave you feeling renewed.',
    image: images.editorial.facial,
    imagePosition: 'center' as const,
    cta: 'EXPLORE FACIALS',
    whatsappMessage: 'Hi ALARA, I would like to enquire about facial treatments.',
    link: '/services/facial-treatments',
  },
  {
    id: 'colour-transformation',
    title: 'Hair Colour Transformation',
    description:
      'Thoughtful colour work — highlights, global colour and customised finishes.',
    image: images.editorial.hairColour,
    imagePosition: 'center' as const,
    cta: 'BOOK COLOUR SERVICE',
    whatsappMessage:
      'Hi ALARA, I would like to enquire about hair colour services.',
    link: '/services/haircut-hair-colour',
  },
  {
    id: 'complete-makeover',
    title: 'Complete Makeover',
    description:
      'Hair, skin and makeup composed together for a full, confidence-led refresh.',
    image: images.editorial.completeMakeover,
    /** Keep head / maang tikka in frame — photo is tight at the top */
    imagePosition: 'top' as const,
    cta: 'START YOUR MAKEOVER',
    whatsappMessage: 'Hi ALARA, I would like to enquire about a complete makeover.',
    link: '/services',
  },
]

export const discoveryOptions = [
  {
    id: 'hair',
    label: 'I WANT BETTER HAIR',
    services: ['hair-treatments', 'haircut-colour'],
  },
  {
    id: 'skin',
    label: 'I WANT GLOWING SKIN',
    services: ['facial', 'skin'],
  },
  {
    id: 'bridal',
    label: "I'M GETTING MARRIED",
    services: ['bridal'],
  },
  {
    id: 'look',
    label: 'I WANT A NEW LOOK',
    services: ['haircut-colour', 'bridal', 'facial'],
  },
  {
    id: 'selfcare',
    label: 'I WANT SELF-CARE',
    services: ['manicure-pedicure', 'facial', 'waxing'],
  },
  {
    id: 'nails',
    label: 'I WANT BEAUTIFUL NAILS',
    services: ['nails', 'manicure-pedicure'],
  },
]

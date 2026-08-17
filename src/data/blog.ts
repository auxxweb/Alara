export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  author: string
  image: string
  seoTitle: string
  seoDescription: string
  relatedServiceSlugs: string[]
  body: string[]
  faqs?: { q: string; a: string }[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'best-hair-treatments-kasaragod',
    title: 'Best Hair Treatments for Smooth Hair in Kasaragod',
    excerpt:
      'A practical guide to choosing smoothing, keratin and restorative hair treatments at a premium salon in Kasaragod.',
    category: 'Hair',
    date: '2026-03-01',
    author: 'ALARA Team',
    image:
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Best Hair Treatments in Kasaragod for Smooth Hair | ALARA',
    seoDescription:
      'Explore keratin, smoothening and hair treatments in Kasaragod. Learn how ALARA helps you choose the right transformation.',
    relatedServiceSlugs: ['hair-treatments'],
    body: [
      'Smooth, healthy-looking hair starts with understanding your hair type and lifestyle. At ALARA in Kasaragod, we guide guests through options like smoothening, keratin, Botox and nanoplastia based on what you want to achieve.',
      'If your hair feels frizzy in Kerala’s humidity, a professional smoothing or keratin ritual can help improve manageability. If you want deeper restoration and shine, Botox or nanoplastia may be discussed during consultation.',
      'The most important step is a conversation. Bring photos of the finish you love, share how you style your hair daily, and we will recommend a path that feels right for you.',
      'Book a hair consultation on WhatsApp or visit ALARA on MG Road to begin your transformation.',
    ],
    faqs: [
      {
        q: 'Which treatment is best for frizzy hair?',
        a: 'It depends on your hair condition. WhatsApp ALARA with a photo for personalised guidance.',
      },
    ],
  },
  {
    slug: 'choose-right-hair-treatment',
    title: 'How to Choose the Right Hair Treatment',
    excerpt:
      'Keratin, smoothening, Botox or nanoplastia — a clear way to decide what fits your goals.',
    category: 'Hair Care',
    date: '2026-03-08',
    author: 'ALARA Team',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'How to Choose the Right Hair Treatment | ALARA Kasaragod',
    seoDescription:
      'Compare keratin, hair smoothening, Botox and nanoplastia. Expert guidance from ALARA Beauty Parlour, Kasaragod.',
    relatedServiceSlugs: ['hair-treatments'],
    body: [
      'Choosing a hair treatment is easier when you start with your goal: softer texture, less frizz, longer-lasting smoothness, or a deeper restorative finish.',
      'Smoothening and keratin are popular for guests seeking manageability. Botox and nanoplastia are often explored when hair needs more intensive care and shine.',
      'At ALARA, we never push a one-size treatment. We look at your hair’s current condition, your schedule and the maintenance you are comfortable with.',
      'Ready to decide? Message us on WhatsApp and share what you want your hair to feel like after the service.',
    ],
  },
  {
    slug: 'bridal-makeup-preparation-guide',
    title: 'Bridal Makeup Preparation Guide',
    excerpt:
      'How to prepare your skin, schedule trials and arrive calm for your bridal makeup day.',
    category: 'Bridal',
    date: '2026-03-15',
    author: 'ALARA Team',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Bridal Makeup Preparation Guide | ALARA Kasaragod',
    seoDescription:
      'Prepare for bridal makeup with ALARA’s guide — trials, skincare timing and wedding-day confidence in Kasaragod.',
    relatedServiceSlugs: ['bridal-makeup'],
    body: [
      'A beautiful bridal look begins weeks before the wedding. Start with a consultation so we understand your outfit, jewellery, photography style and preferred finish.',
      'Schedule a trial when possible. It helps refine colour, coverage and the overall mood of your makeup before the big day.',
      'Keep your skincare consistent and gentle. Avoid trying new products close to the wedding unless recommended by your beauty professional.',
      'On the day, arrive with clean skin and a calm mind — ALARA will take care of the rest.',
    ],
  },
  {
    slug: 'keratin-vs-hair-smoothing',
    title: 'Keratin vs Hair Smoothing: What Should You Choose?',
    excerpt:
      'A side-by-side view of two of ALARA’s most requested hair transformations.',
    category: 'Hair',
    date: '2026-03-22',
    author: 'ALARA Team',
    image:
      'https://images.unsplash.com/photo-1522336284037-91f7da073525?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Keratin vs Hair Smoothing in Kasaragod | ALARA',
    seoDescription:
      'Compare keratin and hair smoothening treatments. Find the right option at ALARA Beauty Parlour, Kasaragod.',
    relatedServiceSlugs: ['hair-treatments'],
    body: [
      'Keratin and hair smoothening are both designed to improve softness and reduce frizz — but the right choice depends on your hair and expectations.',
      'During consultation at ALARA, we discuss how your hair behaves in humidity, how often you style it, and the finish you prefer.',
      'Current promotional pricing may apply — check our Offers page or WhatsApp ALARA for details.',
      'Still unsure? Send us a photo and we will help you choose with clarity.',
    ],
  },
  {
    slug: 'prepare-skin-before-wedding',
    title: 'How to Prepare Your Skin Before Your Wedding',
    excerpt:
      'Simple, sensible steps to support a calm, glowing bridal complexion.',
    category: 'Skincare',
    date: '2026-04-01',
    author: 'ALARA Team',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Prepare Your Skin Before Your Wedding | ALARA',
    seoDescription:
      'Bridal skincare preparation tips from ALARA Beauty Parlour & Wellness Centre in Kasaragod.',
    relatedServiceSlugs: ['facial-treatments', 'bridal-makeup'],
    body: [
      'Glowing bridal makeup sits best on skin that has been cared for consistently. Begin facial and clean-up rituals early rather than rushing in the final week.',
      'ALARA can help you plan facials, brightening care and D-tan services around your wedding timeline.',
      'Hydration, rest and gentle routines matter as much as treatments. Avoid aggressive experiments close to the ceremony.',
      'Book a bridal skin consultation to build a simple plan that feels manageable.',
    ],
  },
  {
    slug: 'facial-treatments-skin-types',
    title: 'Best Facial Treatments for Different Skin Types',
    excerpt:
      'How ALARA approaches facials for dryness, dullness, sensitivity and everyday glow.',
    category: 'Skin',
    date: '2026-04-08',
    author: 'ALARA Team',
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Facial Treatments for Your Skin Type | ALARA Kasaragod',
    seoDescription:
      'Discover facial options at ALARA in Kasaragod — Hydra, O3, diamond and brightening facials guided by your skin needs.',
    relatedServiceSlugs: ['facial-treatments', 'skin-treatments'],
    body: [
      'Not every facial suits every skin. Dryness, dullness, congestion and early signs of ageing each call for a different approach.',
      'At ALARA, we discuss your concerns first — then recommend options such as Hydra facial, O3 facial, diamond facial or brightening rituals.',
      'Consistency often matters more than intensity. A thoughtfully timed facial can support clearer, fresher-looking skin.',
      'Enquire on WhatsApp to find a facial that matches your skin today.',
    ],
  },
]

export const getPostBySlug = (slug: string) =>
  blogPosts.find((p) => p.slug === slug)

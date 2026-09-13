export type BlogSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  dateModified?: string
  author: string
  image: string
  seoTitle: string
  seoDescription: string
  relatedServiceSlugs: string[]
  /** Preferred commercial landing links for Month 1 SEO */
  relatedLandings?: { label: string; href: string }[]
  body: string[]
  sections?: BlogSection[]
  faqs?: { q: string; a: string }[]
  cta?: { heading: string; body: string }
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'keratin-treatment-kasaragod-guide',
    title: 'Keratin Treatment in Kasaragod: What to Know Before You Book',
    excerpt:
      'A calm guide to keratin treatment in Kasaragod — suitability, aftercare and how ALARA helps you decide.',
    category: 'Hair',
    date: '2026-09-14',
    dateModified: '2026-09-14',
    author: 'ALARA Team',
    image: '/images/services/hair-treatments.jpg',
    seoTitle: 'Keratin Treatment in Kasaragod Guide | ALARA Salon',
    seoDescription:
      'Learn what keratin treatment involves, who may consider it, and questions to ask. Enquire with ALARA in Kasaragod.',
    relatedServiceSlugs: ['hair-treatments'],
    relatedLandings: [
      { label: 'Keratin treatment in Kasaragod', href: '/keratin-treatment-kasaragod' },
      { label: 'Hair smoothening', href: '/hair-smoothening-kasaragod' },
      { label: 'Hair treatments', href: '/hair-treatments-kasaragod' },
    ],
    body: [
      'Keratin treatment is often searched by guests who want softer, more manageable hair in Kasaragod’s humidity — without guessing from social media alone.',
    ],
    sections: [
      {
        heading: 'What keratin treatment is',
        paragraphs: [
          'Keratin is a professional salon treatment on ALARA’s hair menu. It is discussed after looking at your hair’s condition, colour history and daily routine.',
        ],
      },
      {
        heading: 'Questions to ask before you book',
        paragraphs: [],
        bullets: [
          'Is keratin suitable for my hair right now?',
          'How should I prepare before the appointment?',
          'What aftercare will I need?',
          'How does keratin compare with smoothening or nanoplastia for my goal?',
        ],
      },
      {
        heading: 'Aftercare expectations',
        paragraphs: [
          'Aftercare usually means gentler washing and products suited to treated hair. Longevity varies — ALARA prefers honest ranges over fixed promises.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is keratin the same as nanoplastia?',
        a: 'No. Both can support manageability, but they are chosen differently. Ask ALARA to compare for your hair.',
      },
    ],
    cta: {
      heading: 'Curious about keratin?',
      body: 'Read ALARA’s keratin page or WhatsApp a photo of your hair to discuss suitability.',
    },
  },
  {
    slug: 'hair-smoothening-vs-keratin-kasaragod',
    title: 'Hair Smoothening vs Keratin in Kasaragod: How to Choose',
    excerpt:
      'A clear comparison of hair smoothening and keratin for guests in Kasaragod — goals, finish and consultation tips.',
    category: 'Hair Care',
    date: '2026-09-14',
    dateModified: '2026-09-14',
    author: 'ALARA Team',
    image: '/images/services/hair-treatments.jpg',
    seoTitle: 'Hair Smoothening vs Keratin in Kasaragod | ALARA',
    seoDescription:
      'Compare hair smoothening and keratin treatment in Kasaragod. Learn how ALARA helps you choose based on your hair and routine.',
    relatedServiceSlugs: ['hair-treatments'],
    relatedLandings: [
      { label: 'Hair smoothening', href: '/hair-smoothening-kasaragod' },
      { label: 'Keratin treatment', href: '/keratin-treatment-kasaragod' },
      { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
    ],
    body: [
      'Smoothening and keratin are two of the most compared hair treatments in Kasaragod. The better choice depends on your hair — not the trend of the week.',
    ],
    sections: [
      {
        heading: 'Start with your goal',
        paragraphs: [
          'Are you aiming for easier daily styling, softer feel, or a conversation about restorative options like nanoplastia? Name the goal first, then choose the service.',
        ],
      },
      {
        heading: 'What ALARA considers',
        paragraphs: [
          'Hair history, colour, breakage, wash frequency and humidity habits all matter. Bring photos of finishes you like and dislike.',
        ],
      },
      {
        heading: 'When nanoplastia enters the conversation',
        paragraphs: [
          'If hair needs a more restorative discussion, nanoplastia may be compared alongside smoothening and keratin. See our nanoplastia guide for details.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I decide from photos alone?',
        a: 'Photos help, but suitability should be confirmed in consultation. WhatsApp ALARA to start the conversation.',
      },
    ],
    cta: {
      heading: 'Still unsure which treatment fits?',
      body: 'Message ALARA with your goal and a hair photo — we will help you compare smoothening, keratin and related options.',
    },
  },
  {
    slug: 'hair-colour-preparation-kasaragod',
    title: 'How to Prepare for Hair Colouring in Kasaragod',
    excerpt:
      'Practical prep tips before hair colour, highlights or a colour refresh at a Kasaragod salon — plus when to sequence treatments.',
    category: 'Hair',
    date: '2026-09-14',
    dateModified: '2026-09-14',
    author: 'ALARA Team',
    image: '/images/services/hair-colour.jpg',
    seoTitle: 'Prepare for Hair Colouring in Kasaragod | ALARA Salon',
    seoDescription:
      'Get ready for hair colour or highlights in Kasaragod. Learn what to share with your salon and how ALARA sequences colour with treatments.',
    relatedServiceSlugs: ['haircut-hair-colour'],
    relatedLandings: [
      { label: 'Hair salon in Kasaragod', href: '/hair-salon-kasaragod' },
      { label: 'Hair treatments', href: '/hair-treatments-kasaragod' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    body: [
      'Hair colouring in Kasaragod works best when your salon understands your history, maintenance comfort and the finish you want in natural light — not only indoors.',
    ],
    sections: [
      {
        heading: 'What to share before colouring',
        paragraphs: [],
        bullets: [
          'Previous colour or highlights',
          'Any recent treatments (keratin, smoothening, nanoplastia)',
          'How often you wash and heat-style',
          'Reference photos of colour depth and placement',
        ],
      },
      {
        heading: 'Sequencing colour and treatments',
        paragraphs: [
          'Colour and smoothing treatments may need thoughtful order and timing. Tell ALARA your full plan so we do not stack services blindly on one day.',
        ],
      },
      {
        heading: 'Aftercare basics',
        paragraphs: [
          'Expect guidance on washing cadence and colour-care habits. Exact product advice depends on the service performed.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you offer highlights and global colour?',
        a: 'Yes — highlights, global colour and colour refresh are part of ALARA’s haircut and colour menu.',
      },
    ],
    cta: {
      heading: 'Ready for a colour consultation?',
      body: 'Explore ALARA’s hair salon services in Kasaragod or WhatsApp us with your reference photos.',
    },
  },
  {
    slug: 'engagement-party-makeup-kasaragod',
    title: 'Engagement & Occasion Makeup in Kasaragod: How to Plan Your Look',
    excerpt:
      'Planning engagement or reception makeup in Kasaragod? Learn what to prepare, how it differs from bridal ceremony looks, and how to enquire at ALARA.',
    category: 'Makeup',
    date: '2026-09-14',
    dateModified: '2026-09-14',
    author: 'ALARA Team',
    image: '/images/services/bridal-makeup.jpg',
    seoTitle: 'Engagement & Occasion Makeup in Kasaragod | ALARA',
    seoDescription:
      'Plan engagement or reception makeup in Kasaragod with ALARA — consultation tips, timing and how occasion looks differ from ceremony bridal makeup.',
    relatedServiceSlugs: ['bridal-makeup'],
    relatedLandings: [
      { label: 'Bridal makeup in Kasaragod', href: '/bridal-makeup-kasaragod' },
      { label: 'Facial & skincare', href: '/facial-skincare-kasaragod' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    body: [
      'Engagement and reception looks often need a different energy than ceremony bridal makeup — sometimes softer, sometimes more celebratory — while still photographing well.',
    ],
    sections: [
      {
        heading: 'What ALARA offers for occasion makeup',
        paragraphs: [
          'ALARA’s bridal menu includes engagement and reception makeup alongside ceremony looks, HD and celebrity-inspired finishes discussed in consultation. We do not invent separate “party packages” online — we plan the look with you.',
        ],
      },
      {
        heading: 'How to prepare',
        paragraphs: [
          'Share outfit colour, jewellery scale, event timing and photos of finishes you love. Clean, gently cared-for skin helps the makeup sit better.',
        ],
      },
      {
        heading: 'Booking tip',
        paragraphs: [
          'If you need both engagement and wedding-day makeup, tell us both dates early so availability can be checked together.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is engagement makeup the same as bridal makeup?',
        a: 'It is related, but the finish and timing can differ. Describe your event and we will plan accordingly.',
      },
    ],
    cta: {
      heading: 'Planning engagement or reception makeup?',
      body: 'Explore bridal makeup at ALARA in Kasaragod and WhatsApp your event date to check availability.',
    },
  },
  {
    slug: 'how-to-choose-best-bridal-makeup-artist-kasaragod',
    title: 'How to Choose the Best Bridal Makeup Artist in Kasaragod',
    excerpt:
      'A practical checklist for brides comparing bridal makeup artists in Kasaragod — portfolio, trial, skin prep and wedding-day planning.',
    category: 'Bridal',
    date: '2026-09-14',
    dateModified: '2026-09-14',
    author: 'ALARA Team',
    image: '/images/services/bridal-makeup.jpg',
    seoTitle: 'How to Choose a Bridal Makeup Artist in Kasaragod | ALARA',
    seoDescription:
      'Choosing bridal makeup in Kasaragod? Learn what to ask about portfolio, trials, skin prep and timing — then enquire with ALARA on MG Road.',
    relatedServiceSlugs: ['bridal-makeup'],
    relatedLandings: [
      { label: 'Bridal makeup in Kasaragod', href: '/bridal-makeup-kasaragod' },
      { label: 'Facial & skincare', href: '/facial-skincare-kasaragod' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    body: [
      'Finding bridal makeup in Kasaragod is easier when you know what “good” looks like for your wedding — not only what looks good on someone else’s feed.',
    ],
    sections: [
      {
        heading: 'What to look for in a bridal makeup artist',
        paragraphs: [
          'Start with communication. A bridal makeup artist should ask about your outfit, jewellery, photography and how defined you want the look to feel in person versus on camera.',
          'Portfolio matters, but so does variety. Look for finishes close to your skin tone and style — not only heavily filtered images.',
        ],
      },
      {
        heading: 'Portfolio, makeup style and longevity',
        paragraphs: [
          'Ask how the artist approaches HD or long-wear techniques for Kerala weather and long celebration days. Clarity about products and finish is a good sign.',
          'If you prefer soft glam versus fuller glam, say so early. The best bridal makeup feels intentional, not accidental.',
        ],
      },
      {
        heading: 'Trial and consultation',
        paragraphs: [
          'When time allows, a trial helps refine colour, coverage and mood before the wedding morning. Bring references and notes from your photographer if you have them.',
          'At ALARA, bridal journeys typically begin with consultation — listening first so the look feels like you.',
        ],
      },
      {
        heading: 'Skin preparation and hair',
        paragraphs: [
          'Gentle, consistent skincare usually supports a smoother makeup finish. Avoid aggressive new products in the final days unless advised.',
          'If you also want hair styling or treatments, mention that when you enquire so the salon can guide what can be arranged for your day.',
        ],
      },
      {
        heading: 'Questions to ask before booking',
        paragraphs: ['Use this short list in WhatsApp or during a visit:'],
        bullets: [
          'Are you available on my wedding date and for which events?',
          'Can we do a consultation or trial?',
          'How should I prepare my skin?',
          'What should I bring on the day?',
          'How do we confirm timing and arrival?',
        ],
      },
      {
        heading: 'Plan your bridal enquiry with ALARA',
        paragraphs: [
          'ALARA Beauty Parlour & Wellness Centre on MG Road offers bridal, engagement and reception makeup with a calm, premium approach. Explore bridal makeup in Kasaragod and message us with your date.',
        ],
      },
    ],
    faqs: [
      {
        q: 'When should I book bridal makeup in Kasaragod?',
        a: 'As soon as your date is fixed — especially for busy wedding months. WhatsApp ALARA to check availability.',
      },
      {
        q: 'Do I need a bridal makeup trial?',
        a: 'A trial helps when time allows. If your schedule is tight, a detailed consultation with clear references still helps a lot.',
      },
    ],
    cta: {
      heading: 'Planning your bridal look?',
      body: 'Explore ALARA’s bridal makeup services in Kasaragod and enquire about your wedding makeup consultation.',
    },
  },
  {
    slug: 'nanoplastia-kasaragod-guide',
    title: 'Nanoplastia in Kasaragod: What You Should Know Before Your Hair Treatment',
    excerpt:
      'A clear, pressure-free guide to nanoplastia hair treatment in Kasaragod — process, suitability, aftercare and questions to ask.',
    category: 'Hair',
    date: '2026-09-14',
    dateModified: '2026-09-14',
    author: 'ALARA Team',
    image: '/images/services/hair-treatments.jpg',
    seoTitle: 'Nanoplastia in Kasaragod Guide | ALARA Salon',
    seoDescription:
      'Learn what nanoplastia involves, who may consider it, and how to prepare. Enquire with ALARA in Kasaragod for a hair consultation.',
    relatedServiceSlugs: ['hair-treatments'],
    relatedLandings: [
      { label: 'Nanoplastia in Kasaragod', href: '/nanoplastia-kasaragod' },
      { label: 'Hair treatments', href: '/hair-treatments-kasaragod' },
      { label: 'Contact ALARA', href: '/contact' },
    ],
    body: [
      'Nanoplastia is one of the hair treatments guests ask about when they want softer, more manageable hair — especially with Kerala’s humidity.',
    ],
    sections: [
      {
        heading: 'What nanoplastia is (in plain language)',
        paragraphs: [
          'Nanoplastia is a professional salon treatment aimed at improving softness, shine and manageability. It is not a home kit, and it is not identical for every hair type.',
          'At ALARA it sits alongside smoothening, keratin, hair Botox, permanent blow dry and hair spa — chosen after conversation, not by default.',
        ],
      },
      {
        heading: 'What the process involves',
        paragraphs: [
          'Expect consultation and hair assessment first. Treatment steps and timing depend on hair length and condition, so we confirm details when you enquire.',
        ],
      },
      {
        heading: 'Who may consider it',
        paragraphs: [
          'Guests often explore nanoplastia for frizz, dryness or hard-to-style hair. Colour history and breakage matter — suitability should be checked in person.',
        ],
      },
      {
        heading: 'Aftercare and realistic expectations',
        paragraphs: [
          'Aftercare usually means gentler washing habits and products suited to treated hair. Results vary. Avoid promises like “permanent straight hair” or “guaranteed identical results.”',
        ],
      },
      {
        heading: 'Questions to ask your salon',
        paragraphs: [],
        bullets: [
          'Is nanoplastia suitable for my hair history?',
          'How should I prepare before the appointment?',
          'What aftercare do you recommend?',
          'How does this compare with keratin or smoothening for my goal?',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is nanoplastia the same as keratin?',
        a: 'No. Both can support manageability, but they are chosen for different goals and hair conditions. ALARA helps you compare during consultation.',
      },
      {
        q: 'Can I colour my hair around nanoplastia?',
        a: 'Sometimes, with careful sequencing. Tell us your colour plans when you enquire.',
      },
    ],
    cta: {
      heading: 'Thinking about nanoplastia?',
      body: 'Read ALARA’s nanoplastia page or WhatsApp us with a photo of your hair to discuss suitability.',
    },
  },
  {
    slug: 'hair-treatments-kasaragod-guide',
    title: 'Hair Treatments in Kasaragod: How to Choose the Right Treatment for Your Hair',
    excerpt:
      'Compare keratin, smoothening, nanoplastia, hair spa and more — a calm guide for guests choosing hair treatments in Kasaragod.',
    category: 'Hair Care',
    date: '2026-09-14',
    dateModified: '2026-09-14',
    author: 'ALARA Team',
    image: '/images/services/hair-treatments.jpg',
    seoTitle: 'Hair Treatments in Kasaragod — How to Choose | ALARA',
    seoDescription:
      'Not sure between keratin, smoothening, nanoplastia or hair spa? Learn how ALARA helps guests in Kasaragod choose the right hair treatment.',
    relatedServiceSlugs: ['hair-treatments', 'haircut-hair-colour'],
    relatedLandings: [
      { label: 'Hair treatments in Kasaragod', href: '/hair-treatments-kasaragod' },
      { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
      { label: 'Hair salon services', href: '/hair-salon-kasaragod' },
    ],
    body: [
      'Choosing a hair treatment is simpler when you start with your goal — less frizz, softer feel, easier styling, or a restorative spa refresh.',
    ],
    sections: [
      {
        heading: 'Match the treatment to your goal',
        paragraphs: [
          'Smoothening and keratin are often discussed for manageability. Nanoplastia and hair Botox are frequently explored when hair needs a more restorative conversation. Hair spa supports refresh and softness without always being a transformation treatment.',
        ],
      },
      {
        heading: 'Treatments offered at ALARA',
        paragraphs: ['Our hair treatment menu includes:'],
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
        heading: 'Humidity, colour and daily routine',
        paragraphs: [
          'Kerala weather and heat styling change how hair behaves. Share how you wash and style hair daily, and whether you colour regularly, so recommendations stay realistic.',
        ],
      },
      {
        heading: 'When to combine with cut or colour',
        paragraphs: [
          'A fresh cut can change how a treatment wears. Colour and treatment may need sequencing. Ask ALARA to plan the order rather than booking everything blindly on one day.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which treatment is best for frizzy hair?',
        a: 'It depends on your hair’s condition. WhatsApp ALARA with a photo for personalised guidance.',
      },
      {
        q: 'How often should I get a hair spa?',
        a: 'Frequency depends on your hair and other services. Ask for a sensible rhythm during your visit.',
      },
    ],
    cta: {
      heading: 'Ready to choose a hair treatment?',
      body: 'Explore hair treatments at ALARA in Kasaragod, or message us to compare options for your hair.',
    },
  },
  {
    slug: 'bridal-beauty-preparation-kasaragod',
    title: 'Bridal Beauty Preparation Checklist for Brides in Kasaragod',
    excerpt:
      'A practical bridal beauty timeline for Kasaragod weddings — skin, hair, trials, makeup planning and wedding-day essentials.',
    category: 'Bridal',
    date: '2026-09-14',
    dateModified: '2026-09-14',
    author: 'ALARA Team',
    image: '/images/services/bridal-makeup.jpg',
    seoTitle: 'Bridal Beauty Preparation Checklist | Kasaragod | ALARA',
    seoDescription:
      'Prepare for bridal makeup in Kasaragod with a simple checklist — weeks-before care, trials, hair, skin and wedding-day timing with ALARA.',
    relatedServiceSlugs: ['bridal-makeup', 'facial-treatments'],
    relatedLandings: [
      { label: 'Bridal makeup in Kasaragod', href: '/bridal-makeup-kasaragod' },
      { label: 'Facial & skincare', href: '/facial-skincare-kasaragod' },
      { label: 'Hair treatments', href: '/hair-treatments-kasaragod' },
    ],
    body: [
      'Bridal beauty feels calmer when you spread decisions across weeks — not the morning of the wedding.',
    ],
    sections: [
      {
        heading: 'Weeks before the wedding',
        paragraphs: [
          'Lock your makeup artist date early. Gather outfit and jewellery notes. Begin gentle skincare consistency rather than sudden product changes.',
        ],
        bullets: [
          'Confirm bridal makeup availability',
          'Share references and event list (engagement, ceremony, reception)',
          'Plan facials or clean-ups earlier in the timeline if needed',
        ],
      },
      {
        heading: 'Hair preparation',
        paragraphs: [
          'If you want a treatment such as spa care, smoothening or nanoplastia, ask when it should sit relative to colour and the wedding week. Avoid experimental chemical services too close to the day unless advised.',
        ],
      },
      {
        heading: 'Trial, consultation and makeup planning',
        paragraphs: [
          'Use consultation to decide coverage, colour story and how bold you want features to read in photos. A trial, when possible, removes wedding-morning surprises.',
        ],
      },
      {
        heading: 'Wedding-day preparation',
        paragraphs: [
          'Arrive with clean skin. Bring jewellery that frames the face if it affects makeup. Confirm call time the day before. Keep emergency essentials simple: blotting papers, lip product, and a small mirror.',
        ],
      },
      {
        heading: 'Booking timeline with ALARA',
        paragraphs: [
          'WhatsApp ALARA with your wedding date and the looks you need. We will help you plan bridal makeup — and, if you wish, skin or hair support around it — from our salon on MG Road, Kasaragod.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How far in advance should I book bridal makeup?',
        a: 'As early as you can after fixing the date. Peak seasons fill faster.',
      },
      {
        q: 'Should I get a facial the week of the wedding?',
        a: 'Often it is wiser earlier. Ask ALARA what fits your skin so you avoid last-minute irritation.',
      },
    ],
    cta: {
      heading: 'Ready to plan bridal beauty?',
      body: 'Explore bridal makeup at ALARA in Kasaragod and send your wedding date on WhatsApp.',
    },
  },
  // --- Earlier supporting posts (kept) ---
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
    relatedLandings: [
      { label: 'Hair treatments in Kasaragod', href: '/hair-treatments-kasaragod' },
      { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
    ],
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
    relatedLandings: [
      { label: 'Hair treatments guide', href: '/hair-treatments-kasaragod' },
    ],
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
    relatedLandings: [
      { label: 'Bridal makeup in Kasaragod', href: '/bridal-makeup-kasaragod' },
      {
        label: 'Bridal beauty checklist',
        href: '/blog/bridal-beauty-preparation-kasaragod',
      },
    ],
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
    relatedLandings: [
      { label: 'Hair treatments in Kasaragod', href: '/hair-treatments-kasaragod' },
    ],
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
    relatedLandings: [
      { label: 'Facial & skincare', href: '/facial-skincare-kasaragod' },
      { label: 'Bridal makeup', href: '/bridal-makeup-kasaragod' },
    ],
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
    relatedLandings: [
      { label: 'Facial & skincare in Kasaragod', href: '/facial-skincare-kasaragod' },
    ],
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

/** Month 1 featured articles (for homepage / blog highlights) */
export const month1ArticleSlugs = [
  'how-to-choose-best-bridal-makeup-artist-kasaragod',
  'nanoplastia-kasaragod-guide',
  'hair-treatments-kasaragod-guide',
  'bridal-beauty-preparation-kasaragod',
] as const

export const month2ArticleSlugs = [
  'keratin-treatment-kasaragod-guide',
  'hair-smoothening-vs-keratin-kasaragod',
  'hair-colour-preparation-kasaragod',
  'engagement-party-makeup-kasaragod',
] as const

export type Offer = {
  id: string
  title: string
  subtitle?: string
  priceLabel: string
  priceNote?: string
  category: 'hair' | 'skin' | 'grooming' | 'combo'
  featured?: boolean
  image: string
  imageAlt: string
  whatsappMessage: string
}

/** Promotional offers from ALARA creatives — update this array to change site offers. */
export const offers: Offer[] = [
  {
    id: 'smoothing',
    title: 'Hair Smoothening',
    subtitle: 'Any Length',
    priceLabel: '₹4,999',
    category: 'hair',
    image:
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Smooth, glossy long hair after a salon smoothening treatment',
    whatsappMessage:
      'Hi ALARA, I am interested in the Hair Smoothening offer (Any Length – ₹4,999).',
  },
  {
    id: 'blow-dry',
    title: 'Permanent Blow Dry',
    subtitle: 'Any Length',
    priceLabel: '₹5,999',
    category: 'hair',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Salon blow-dry and styling for sleek, voluminous hair',
    whatsappMessage:
      'Hi ALARA, I am interested in the Permanent Blow Dry offer (Any Length – ₹5,999).',
  },
  {
    id: 'keratin',
    title: 'Keratin',
    subtitle: 'Any Length',
    priceLabel: '₹5,999',
    category: 'hair',
    image:
      'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Glossy straightened hair after a keratin salon treatment',
    whatsappMessage:
      'Hi ALARA, I am interested in the Keratin offer (Any Length – ₹5,999).',
  },
  {
    id: 'botox',
    title: 'Botox',
    subtitle: 'Any Length',
    priceLabel: '₹6,999',
    category: 'hair',
    image:
      'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Healthy, shiny hair after a hair botox treatment',
    whatsappMessage:
      'Hi ALARA, I am interested in the Hair Botox offer (Any Length – ₹6,999).',
  },
  {
    id: 'nanoplastia',
    title: 'Nanoplastia',
    subtitle: 'Any Length',
    priceLabel: '₹7,999',
    category: 'hair',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Premium hair treatment finish for nanoplastia-style smooth hair',
    whatsappMessage:
      'Hi ALARA, I am interested in the Nanoplastia offer (Any Length – ₹7,999).',
  },
  {
    id: 'keratin-first5',
    title: 'Keratin',
    subtitle: 'First 5 Bookings',
    priceLabel: '₹4,999',
    category: 'hair',
    featured: true,
    priceNote: 'Limited slots',
    image:
      'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Luxury keratin hair treatment with smooth, camera-ready finish',
    whatsappMessage:
      'Hi ALARA, I am interested in the Keratin First 5 Bookings offer (₹4,999).',
  },
  {
    id: 'spa-cut',
    title: 'Hair Spa + Hair Cut',
    subtitle: 'U Cut / V Cut',
    priceLabel: '₹999',
    category: 'combo',
    image:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Hair spa wash and cut at a salon chair',
    whatsappMessage:
      'Hi ALARA, I am interested in the Hair Spa + Hair Cut offer (₹999).',
  },
  {
    id: 'all-haircut',
    title: 'All Hair Cut',
    priceLabel: 'FLAT 20%',
    category: 'hair',
    image:
      'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Fresh women’s haircut and styling in a salon',
    whatsappMessage: 'Hi ALARA, I would like to know about the All Hair Cut Flat 20% offer.',
  },
  {
    id: 'cleanup-dtan',
    title: 'Clean Up + D-Tan',
    priceLabel: '₹499',
    category: 'skin',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Facial clean-up and skin care treatment',
    whatsappMessage:
      'Hi ALARA, I am interested in the Clean Up + D-Tan offer (₹499).',
  },
  {
    id: 'facial-dtan',
    title: 'All Facial + Free D-Tan',
    priceLabel: 'FLAT 20%',
    category: 'skin',
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Relaxing facial treatment with glowing skin finish',
    whatsappMessage:
      'Hi ALARA, I would like to know about the All Facial + Free D-Tan Flat 20% offer.',
  },
  {
    id: 'spa-mani-pedi',
    title: 'Spa Pedicure + Manicure',
    priceLabel: 'FLAT 25%',
    category: 'grooming',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Spa manicure and pedicure nail care',
    whatsappMessage:
      'Hi ALARA, I would like to know about the Spa Pedicure + Manicure Flat 25% offer.',
  },
  {
    id: 'arm-leg-wax',
    title: 'Full Arm & Leg Waxing',
    priceLabel: '₹1,200',
    category: 'grooming',
    image:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Professional salon waxing and grooming care',
    whatsappMessage:
      'Hi ALARA, I am interested in the Full Arm & Leg Waxing offer (₹1,200).',
  },
]

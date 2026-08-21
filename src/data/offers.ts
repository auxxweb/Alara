import { withBase } from '@/utils/base'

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

const offerImg = (file: string) => withBase(`/images/offers/${file}`)

/** Rotating WhatsApp CTA copy for offer cards */
export const offerCtaLabels = [
  'WhatsApp Now',
  'Existing Offers',
  'Offers Waiting For You',
] as const

export function offerCtaLabelForIndex(index: number): string {
  return offerCtaLabels[index % offerCtaLabels.length]
}

/** Promotional offers from ALARA creatives — update this array to change site offers. */
export const offers: Offer[] = [
  {
    id: 'smoothing',
    title: 'Hair Smoothening',
    subtitle: 'Any Length',
    priceLabel: '₹4,999',
    category: 'hair',
    image: offerImg('hair-smoothening.jpg'),
    imageAlt: 'Woman with long, glossy, silky-straight hair after smoothening',
    whatsappMessage:
      'Hi ALARA, I am interested in the Hair Smoothening offer (Any Length – ₹4,999).',
  },
  {
    id: 'blow-dry',
    title: 'Permanent Blow Dry',
    subtitle: 'Any Length',
    priceLabel: '₹5,999',
    category: 'hair',
    image: offerImg('permanent-blow-dry.jpg'),
    imageAlt: 'Client receiving a professional salon blow-dry with shiny flowing hair',
    whatsappMessage:
      'Hi ALARA, I am interested in the Permanent Blow Dry offer (Any Length – ₹5,999).',
  },
  {
    id: 'keratin',
    title: 'Keratin',
    subtitle: 'Any Length',
    priceLabel: '₹5,999',
    category: 'hair',
    image: offerImg('keratin.jpg'),
    imageAlt: 'Long, smooth, camera-ready straight hair after a keratin treatment',
    whatsappMessage:
      'Hi ALARA, I am interested in the Keratin offer (Any Length – ₹5,999).',
  },
  {
    id: 'botox',
    title: 'Botox',
    subtitle: 'Any Length',
    priceLabel: '₹6,999',
    category: 'hair',
    image: offerImg('hair-botox.jpg'),
    imageAlt: 'Close-up of healthy, shiny hair after a hair botox treatment',
    whatsappMessage:
      'Hi ALARA, I am interested in the Hair Botox offer (Any Length – ₹6,999).',
  },
  {
    id: 'nanoplastia',
    title: 'Nanoplastia',
    subtitle: 'Any Length',
    priceLabel: '₹7,999',
    category: 'hair',
    image: offerImg('nanoplastia.jpg'),
    imageAlt: 'Elegant long straight hair with a premium nanoplastia-style finish',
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
    image: offerImg('keratin-featured.jpg'),
    imageAlt: 'Professional flat iron used for keratin smooth finishing in salon',
    whatsappMessage:
      'Hi ALARA, I am interested in the Keratin First 5 Bookings offer (₹4,999).',
  },
  {
    id: 'spa-cut',
    title: 'Hair Spa + Hair Cut',
    subtitle: 'U Cut / V Cut',
    priceLabel: '₹999',
    category: 'combo',
    image: offerImg('hair-spa-cut.jpg'),
    imageAlt: 'Relaxing hair wash and spa rinse at a salon shampoo station',
    whatsappMessage:
      'Hi ALARA, I am interested in the Hair Spa + Hair Cut offer (₹999).',
  },
  {
    id: 'all-haircut',
    title: 'All Hair Cut',
    priceLabel: 'FLAT 20%',
    category: 'hair',
    image: offerImg('haircut.jpg'),
    imageAlt: 'Professional hair-cutting shears ready for a precision salon haircut',
    whatsappMessage: 'Hi ALARA, I would like to know about the All Hair Cut Flat 20% offer.',
  },
  {
    id: 'cleanup-dtan',
    title: 'Clean Up + D-Tan',
    priceLabel: '₹499',
    category: 'skin',
    image: offerImg('cleanup-dtan.jpg'),
    imageAlt: 'Facial clean-up with a detoxifying mask and D-Tan treatment',
    whatsappMessage:
      'Hi ALARA, I am interested in the Clean Up + D-Tan offer (₹499).',
  },
  {
    id: 'facial-dtan',
    title: 'All Facial + Free D-Tan',
    priceLabel: 'FLAT 20%',
    category: 'skin',
    image: offerImg('facial.jpg'),
    imageAlt: 'Luxurious facial mask treatment for glowing skin with free D-Tan',
    whatsappMessage:
      'Hi ALARA, I would like to know about the All Facial + Free D-Tan Flat 20% offer.',
  },
  {
    id: 'spa-mani-pedi',
    title: 'Spa Pedicure + Manicure',
    priceLabel: 'FLAT 25%',
    category: 'grooming',
    image: offerImg('mani-pedi.jpg'),
    imageAlt: 'Spa manicure in progress with polished nails and professional care',
    whatsappMessage:
      'Hi ALARA, I would like to know about the Spa Pedicure + Manicure Flat 25% offer.',
  },
  {
    id: 'arm-leg-wax',
    title: 'Full Arm & Leg Waxing',
    priceLabel: '₹1,200',
    category: 'grooming',
    image: offerImg('waxing.jpg'),
    imageAlt: 'Smooth, hair-free legs after professional full arm and leg waxing',
    whatsappMessage:
      'Hi ALARA, I am interested in the Full Arm & Leg Waxing offer (₹1,200).',
  },
]

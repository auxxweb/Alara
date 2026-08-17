/**
 * PLACEHOLDER — Replace with real Google / client reviews.
 * Do not treat these as verified customer quotes until replaced.
 */
export type Testimonial = {
  id: string
  name: string
  rating: number
  review: string
  service?: string
  isPlaceholder: true
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Client Review',
    rating: 5,
    review:
      'A calm, premium experience from the moment you walk in. The team takes time to understand what you want.',
    service: 'Hair Treatment',
    isPlaceholder: true,
  },
  {
    id: '2',
    name: 'Client Review',
    rating: 5,
    review:
      'Felt looked after throughout my bridal trial and final look. Soft, elegant makeup that lasted all day.',
    service: 'Bridal Makeup',
    isPlaceholder: true,
  },
  {
    id: '3',
    name: 'Client Review',
    rating: 5,
    review:
      'Clean space, thoughtful service and beautiful results. ALARA has become my go-to in Kasaragod.',
    service: 'Facial',
    isPlaceholder: true,
  },
  {
    id: '4',
    name: 'Client Review',
    rating: 5,
    review:
      'Professional hair colour and finish. They explained options clearly and delivered exactly what I hoped for.',
    service: 'Hair Colour',
    isPlaceholder: true,
  },
]

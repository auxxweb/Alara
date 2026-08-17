import { images } from './images'

export type Transformation = {
  id: string
  category: 'hair' | 'hair-colour' | 'makeup' | 'skin' | 'nails'
  title: string
  service: string
  result: string
  before: string
  after: string
}

// TODO: Replace temporary before/after imagery with ALARA original transformation photos
export const transformations: Transformation[] = [
  {
    id: 't1',
    category: 'hair',
    title: 'Hair Transformation',
    service: 'Professional Hair Treatment',
    result: 'Smoother, more manageable hair with lasting shine.',
    before:
      'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80',
    after:
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 't2',
    category: 'hair-colour',
    title: 'Colour Refresh',
    service: 'Hair Colour',
    result: 'A richer, more dimensional finish tailored to you.',
    before:
      'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=900&q=80',
    after:
      'https://images.unsplash.com/photo-1522336284037-91f7da073525?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 't3',
    category: 'makeup',
    title: 'Bridal Glow',
    service: 'Bridal Makeup',
    result: 'Camera-ready elegance for your most important day.',
    before:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80',
    after: images.editorial.bridal,
  },
  {
    id: 't4',
    category: 'skin',
    title: 'Skin Brightening',
    service: 'Facial Treatment',
    result: 'Fresher, more radiant-looking skin after care.',
    before:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    after: images.editorial.facial,
  },
  {
    id: 't5',
    category: 'nails',
    title: 'Nail Art Finish',
    service: 'Nail Extensions & Art',
    result: 'Polished, occasion-ready nails with refined detail.',
    before:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80',
    after: images.editorial.nails,
  },
]

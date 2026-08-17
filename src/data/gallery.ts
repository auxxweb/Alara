import { images } from './images'

export type GalleryItem = {
  id: string
  src: string
  alt: string
  category: 'hair' | 'bridal' | 'makeup' | 'skin' | 'nails' | 'salon' | 'transformations'
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'g0',
    src: images.salon.storefront,
    alt: 'ALARA Beauty Parlour & Wellness Centre storefront',
    category: 'salon',
  },
  {
    id: 'g1',
    src: images.salon.reception,
    alt: 'ALARA reception and waiting area',
    category: 'salon',
  },
  {
    id: 'g2',
    src: images.salon.brandedWall,
    alt: 'ALARA branded wood feature wall',
    category: 'salon',
  },
  {
    id: 'g3',
    src: images.salon.washStation,
    alt: 'ALARA hair washing station',
    category: 'salon',
  },
  {
    id: 'g4',
    src: images.salon.waiting,
    alt: 'ALARA waiting lounge with product display',
    category: 'salon',
  },
  {
    id: 'g5',
    src: images.salon.pedicure,
    alt: 'ALARA pedicure and spa station',
    category: 'salon',
  },
  {
    id: 'g6',
    src: images.salon.entrance,
    alt: 'ALARA Beauty Parlour entrance',
    category: 'salon',
  },
  {
    id: 'g7',
    src: images.salon.hallway,
    alt: 'ALARA salon hallway',
    category: 'salon',
  },
  {
    id: 'g8',
    src: images.salon.productWall,
    alt: 'ALARA product display shelving',
    category: 'salon',
  },
  {
    id: 'g9',
    src: images.salon.shelving,
    alt: 'ALARA illuminated product shelves',
    category: 'salon',
  },
  {
    id: 'g10',
    src: images.salon.waitingCorner,
    alt: 'ALARA lounge corner',
    category: 'salon',
  },
  {
    id: 'g11',
    src: images.salon.waitingAlt,
    alt: 'ALARA waiting area with coffee table',
    category: 'salon',
  },
  // TODO: Replace temporary editorial gallery images with ALARA originals
  {
    id: 'g12',
    src: images.editorial.bridal,
    alt: 'Bridal beauty inspiration',
    category: 'bridal',
  },
  {
    id: 'g13',
    src: images.editorial.hair,
    alt: 'Hair styling inspiration',
    category: 'hair',
  },
  {
    id: 'g14',
    src: images.editorial.makeup,
    alt: 'Makeup artistry inspiration',
    category: 'makeup',
  },
  {
    id: 'g15',
    src: images.editorial.facial,
    alt: 'Skincare and facial care',
    category: 'skin',
  },
  {
    id: 'g16',
    src: images.editorial.nails,
    alt: 'Nail art inspiration',
    category: 'nails',
  },
  {
    id: 'g17',
    src: images.editorial.hairGloss,
    alt: 'Hair transformation inspiration',
    category: 'transformations',
  },
  {
    id: 'g18',
    src: images.editorial.hairColour,
    alt: 'Hair colour inspiration',
    category: 'hair',
  },
]

export const galleryFilters = [
  'all',
  'hair',
  'bridal',
  'makeup',
  'skin',
  'nails',
  'salon',
  'transformations',
] as const

export type NavItem = {
  label: string
  href: string
  children?: { label: string; href: string }[]
}

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Bridal Makeup', href: '/bridal-makeup-kasaragod' },
      { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
      { label: 'Keratin', href: '/keratin-treatment-kasaragod' },
      { label: 'Hair Smoothening', href: '/hair-smoothening-kasaragod' },
      { label: 'Hair Treatments', href: '/hair-treatments-kasaragod' },
      { label: 'Hair Salon', href: '/hair-salon-kasaragod' },
      { label: 'Facial & Skincare', href: '/facial-skincare-kasaragod' },
      { label: 'Nails', href: '/services/nails' },
      { label: 'Waxing', href: '/services/waxing' },
      { label: 'All services', href: '/services' },
    ],
  },
  { label: 'Bridal', href: '/bridal-makeup-kasaragod' },
  { label: 'Hair', href: '/hair-treatments-kasaragod' },
  { label: 'Offers', href: '/offers' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
]

export const moreNav: NavItem[] = [
  { label: 'Hair Treatments', href: '/hair-treatments-kasaragod' },
  { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
  { label: 'Transformations', href: '/before-after' },
  { label: 'Why Choose Us', href: '/why-choose-us' },
  { label: 'Our Artists', href: '/team' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

export const footerExplore = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Why Choose Us', href: '/why-choose-us' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
]

export const footerServices = [
  { label: 'Bridal Makeup', href: '/bridal-makeup-kasaragod' },
  { label: 'Nanoplastia', href: '/nanoplastia-kasaragod' },
  { label: 'Keratin', href: '/keratin-treatment-kasaragod' },
  { label: 'Hair Smoothening', href: '/hair-smoothening-kasaragod' },
  { label: 'Hair Treatments', href: '/hair-treatments-kasaragod' },
  { label: 'Facial & Skincare', href: '/facial-skincare-kasaragod' },
  { label: 'All services', href: '/services' },
]

export const footerDiscover = [
  { label: 'Offers', href: '/offers' },
  { label: 'Before & After', href: '/before-after' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

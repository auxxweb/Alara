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
      { label: 'Bridal Makeup', href: '/services/bridal-makeup' },
      { label: 'Hair Treatments', href: '/services/hair-treatments' },
      { label: 'Haircut & Colour', href: '/services/haircut-hair-colour' },
      { label: 'Facial Treatments', href: '/services/facial-treatments' },
      { label: 'Nails', href: '/services/nails' },
      { label: 'Waxing', href: '/services/waxing' },
      { label: 'Manicure & Pedicure', href: '/services/manicure-pedicure' },
      { label: 'Skin Treatments', href: '/services/skin-treatments' },
      { label: 'Microblading & Piercing', href: '/services/microblading-piercing' },
    ],
  },
  { label: 'Offers', href: '/offers' },
  { label: 'Transformations', href: '/before-after' },
  { label: 'Gallery', href: '/gallery' },
]

export const moreNav: NavItem[] = [
  { label: 'Why Choose Us', href: '/why-choose-us' },
  { label: 'Our Artists', href: '/team' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Blog', href: '/blog' },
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
  { label: 'Bridal Makeup', href: '/services/bridal-makeup' },
  { label: 'Hair', href: '/services/hair-treatments' },
  { label: 'Skin', href: '/services/facial-treatments' },
  { label: 'Nails', href: '/services/nails' },
  { label: 'Waxing', href: '/services/waxing' },
  { label: 'Grooming', href: '/services/manicure-pedicure' },
]

export const footerDiscover = [
  { label: 'Offers', href: '/offers' },
  { label: 'Before & After', href: '/before-after' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

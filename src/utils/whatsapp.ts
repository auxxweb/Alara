import { contact } from '@/data/contact'

export function createWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${contact.whatsappNumber}?text=${encoded}`
}

/** Prefilled WhatsApp copy for an offer / service card. */
export function offerWhatsAppMessage(serviceName: string): string {
  return `I would like to know more about the offers for "${serviceName}".`
}

export function offerWhatsAppLink(serviceName: string): string {
  return createWhatsAppLink(offerWhatsAppMessage(serviceName))
}

export const defaultWhatsAppMessages = {
  book: 'Hi ALARA, I would like to book an appointment.',
  general: 'Hi ALARA, I would like to know more about your services.',
  offers: 'Hi ALARA, I would like to know about your current offers.',
  bridal: 'Hi ALARA, I would like to enquire about bridal makeup.',
  careers: 'Hi ALARA, I would like to enquire about career opportunities.',
  brochure: 'Hi ALARA, I would like to receive your brochure details.',
} as const

export function buildEnquiryWhatsAppMessage(data: {
  name: string
  phone: string
  service?: string
  date?: string
  time?: string
  message?: string
}): string {
  const lines = [
    'Hi ALARA, I would like to book an appointment.',
    data.name ? `Name: ${data.name}` : '',
    data.phone ? `Phone: ${data.phone}` : '',
    data.service ? `Service: ${data.service}` : '',
    data.date ? `Preferred date: ${data.date}` : '',
    data.time ? `Preferred time: ${data.time}` : '',
    data.message ? `Message: ${data.message}` : '',
  ].filter(Boolean)
  return lines.join('\n')
}

export function buildContactWhatsAppMessage(data: {
  name: string
  phone: string
  email?: string
  service?: string
  message?: string
}): string {
  const lines = [
    'Hi ALARA, I am writing from the contact form on your website.',
    data.name ? `Name: ${data.name}` : '',
    data.phone ? `Phone: ${data.phone}` : '',
    data.email ? `Email: ${data.email}` : '',
    data.service ? `Topic: ${data.service}` : '',
    data.message ? `Message: ${data.message}` : '',
  ].filter(Boolean)
  return lines.join('\n')
}

export function buildCareersWhatsAppMessage(data: {
  name: string
  phone: string
  email?: string
  role?: string
  experience?: string
  message?: string
}): string {
  const lines = [
    'Hi ALARA, I would like to apply for a role at ALARA Beauty Parlour.',
    data.name ? `Name: ${data.name}` : '',
    data.phone ? `Phone: ${data.phone}` : '',
    data.email ? `Email: ${data.email}` : '',
    data.role ? `Role: ${data.role}` : '',
    data.experience ? `Experience: ${data.experience}` : '',
    data.message ? `About me: ${data.message}` : '',
  ].filter(Boolean)
  return lines.join('\n')
}

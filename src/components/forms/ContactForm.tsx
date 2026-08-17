import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { FormField } from '@/components/ui/FormField'
import { WhatsAppIcon } from '@/components/brand/WhatsAppIcon'
import { services } from '@/data/services'
import { trackEvent } from '@/utils/analytics'
import {
  buildContactWhatsAppMessage,
  createWhatsAppLink,
} from '@/utils/whatsapp'

export function ContactForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = buildContactWhatsAppMessage({
      name,
      phone,
      email,
      service,
      message,
    })
    trackEvent('contact_form_whatsapp', { service: service || 'general' })
    window.open(createWhatsAppLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
      <FormField label="Name" htmlFor="contact-name">
        <input
          id="contact-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="field"
          placeholder="Your name"
          autoComplete="name"
        />
      </FormField>
      <FormField label="Phone" htmlFor="contact-phone">
        <input
          id="contact-phone"
          required
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="field"
          placeholder="Your phone number"
          autoComplete="tel"
        />
      </FormField>
      <FormField label="Email" htmlFor="contact-email" optional>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field"
          placeholder="you@email.com"
          autoComplete="email"
        />
      </FormField>
      <FormField label="Service / topic" htmlFor="contact-service">
        <select
          id="contact-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="field"
        >
          <option value="">Select a topic</option>
          {services.map((s) => (
            <option key={s.id} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Current Offer">Current Offer</option>
          <option value="Directions / visit">Directions / visit</option>
          <option value="General Enquiry">General Enquiry</option>
        </select>
      </FormField>
      <FormField label="Message" htmlFor="contact-message">
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="field resize-y"
          placeholder="How can we help?"
        />
      </FormField>
      <Button
        type="submit"
        className="w-full sm:w-auto"
        trackName="contact_form_submit"
        aria-label="Send message on WhatsApp"
      >
        <WhatsAppIcon className="h-6 w-auto max-w-[9rem]" />
      </Button>
    </form>
  )
}

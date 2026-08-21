import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Phone } from 'lucide-react'
import { services } from '@/data/services'
import { contact } from '@/data/contact'
import { useEnquiry } from '@/context/EnquiryContext'
import { Modal } from '@/components/ui/Modal'
import { Button, ButtonLink } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/brand/WhatsAppIcon'
import {
  buildEnquiryWhatsAppMessage,
  createWhatsAppLink,
} from '@/utils/whatsapp'
import { trackEvent } from '@/utils/analytics'

export function EnquiryModal() {
  const { isOpen, closeEnquiry, defaults } = useEnquiry()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!isOpen) return
    setService(defaults.service ?? '')
    setMessage(defaults.message ?? '')
    trackEvent('booking_modal_opened', { service: defaults.service ?? 'general' })
  }, [isOpen, defaults.service, defaults.message])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = buildEnquiryWhatsAppMessage({
      name,
      phone,
      service: service || defaults.service,
      date,
      time,
      message: message || defaults.message,
    })
    trackEvent('booking_modal_completed', { service: service || 'general' })
    window.open(createWhatsAppLink(text), '_blank', 'noopener,noreferrer')
    closeEnquiry()
  }

  return (
    <Modal open={isOpen} onClose={closeEnquiry} title="Book Your Experience">
      <p className="mb-5 text-sm text-ink/65">
        Share a few details and continue on WhatsApp — we will confirm your
        appointment personally.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Name" htmlFor="enq-name">
          <input
            id="enq-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field"
            placeholder="Your name"
            autoComplete="name"
          />
        </Field>
        <Field label="Phone" htmlFor="enq-phone">
          <input
            id="enq-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field"
            placeholder="Your phone number"
            autoComplete="tel"
          />
        </Field>
        <Field label="Service" htmlFor="enq-service">
          <select
            id="enq-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="field"
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Current Offer">Current Offer</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Preferred Date" htmlFor="enq-date">
            <input
              id="enq-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="field"
            />
          </Field>
          <Field label="Preferred Time" htmlFor="enq-time">
            <input
              id="enq-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="field"
            />
          </Field>
        </div>
        <Field label="Message" htmlFor="enq-message">
          <textarea
            id="enq-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="field resize-y"
            placeholder="Anything we should know?"
          />
        </Field>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button
            type="submit"
            className="flex-1"
            trackName="whatsapp_from_modal"
            aria-label="Continue on WhatsApp"
          >
            <WhatsAppIcon className="h-6 w-auto max-w-[9rem]" />
          </Button>
          <ButtonLink
            to={`tel:${contact.phoneTel}`}
            variant="secondary"
            className="flex-1"
            trackName="call_from_modal"
            external
          >
            <Phone className="h-4 w-4" />
            {contact.phoneDisplay}
          </ButtonLink>
          <ButtonLink
            to={`tel:${contact.phoneTelSecondary}`}
            variant="secondary"
            className="flex-1"
            trackName="call_from_modal_secondary"
            external
          >
            <Phone className="h-4 w-4" />
            {contact.phoneDisplaySecondary}
          </ButtonLink>
        </div>
      </form>
    </Modal>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: ReactNode
}) {
  return (
    <label className="block" htmlFor={htmlFor}>
      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-burgundy/70">
        {label}
      </span>
      {children}
    </label>
  )
}

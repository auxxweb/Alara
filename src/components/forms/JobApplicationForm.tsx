import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { FormField } from '@/components/ui/FormField'
import { WhatsAppIcon } from '@/components/brand/WhatsAppIcon'
import { trackEvent } from '@/utils/analytics'
import {
  buildCareersWhatsAppMessage,
  createWhatsAppLink,
} from '@/utils/whatsapp'

const ROLE_OPTIONS = [
  'Hair stylist',
  'Makeup artist',
  'Beauty therapist',
  'Front of house',
  'Other / open to roles',
]

export function JobApplicationForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [experience, setExperience] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const text = buildCareersWhatsAppMessage({
      name,
      phone,
      email,
      role,
      experience,
      message,
    })
    trackEvent('careers_form_whatsapp', { role: role || 'general' })
    window.open(createWhatsAppLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Full name" htmlFor="job-name">
        <input
          id="job-name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="field"
          placeholder="Your name"
          autoComplete="name"
        />
      </FormField>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Phone" htmlFor="job-phone">
          <input
            id="job-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field"
            placeholder="Your phone number"
            autoComplete="tel"
          />
        </FormField>
        <FormField label="Email" htmlFor="job-email" optional>
          <input
            id="job-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field"
            placeholder="you@email.com"
            autoComplete="email"
          />
        </FormField>
      </div>
      <FormField label="Role of interest" htmlFor="job-role">
        <select
          id="job-role"
          required
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="field"
        >
          <option value="">Select a role</option>
          {ROLE_OPTIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label="Experience" htmlFor="job-experience">
        <input
          id="job-experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="field"
          placeholder="e.g. 3 years bridal makeup"
        />
      </FormField>
      <FormField label="About you" htmlFor="job-message">
        <textarea
          id="job-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="field resize-y"
          placeholder="Tell us about your craft, availability, and anything else we should know."
        />
      </FormField>
      <Button
        type="submit"
        className="w-full sm:w-auto"
        trackName="careers_form_submit"
        aria-label="Submit application on WhatsApp"
      >
        <WhatsAppIcon className="h-6 w-auto max-w-[9rem]" />
      </Button>
    </form>
  )
}

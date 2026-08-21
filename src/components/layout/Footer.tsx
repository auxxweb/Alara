import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { contact } from '@/data/contact'
import { images } from '@/data/images'
import {
  footerDiscover,
  footerExplore,
  footerServices,
} from '@/data/navigation'
import { FloralCorner } from '@/components/brand/FloralCorner'
import { createWhatsAppLink, defaultWhatsAppMessages } from '@/utils/whatsapp'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-burgundy-deep text-ivory pb-[calc(5.75rem+env(safe-area-inset-bottom))] lg:pb-0">
      <FloralCorner
        tone="ivory"
        className="absolute -left-6 -top-8 h-44 w-44 rotate-180 opacity-20"
      />
      <FloralCorner
        tone="gold"
        className="absolute -bottom-4 -right-4 h-40 w-40 opacity-25"
      />

      <div className="relative section-pad pt-16 pb-12 md:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <div className="sm:col-span-2 xl:col-span-1">
            <Link
              to="/"
              className="inline-flex rounded-md bg-cream/95 px-4 py-3"
              aria-label="ALARA home"
            >
              <img
                src={images.logoFull}
                alt="ALARA Beauty Parlour & Wellness Centre — Hair Skin Makeup"
                className="h-16 w-auto md:h-[4.5rem]"
                width={200}
                height={80}
              />
            </Link>
            <p className="mt-5 text-sm text-ivory/70">{contact.tagline}</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/55">
              {contact.localSeoBlurb} Visit us on MG Road — open {contact.hoursShort}.
            </p>
          </div>

          <FooterCol title="Explore" links={footerExplore} />
          <FooterCol title="Services" links={footerServices} />
          <FooterCol title="Discover" links={footerDiscover} />

          <div>
            <h2 className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li>
                <a
                  href={`tel:${contact.phoneTel}`}
                  className="inline-flex items-start gap-2.5 hover:text-ivory"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phoneTelSecondary}`}
                  className="inline-flex items-start gap-2.5 hover:text-ivory"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden />
                  {contact.phoneDisplaySecondary}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-start gap-2.5 break-all hover:text-ivory"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden />
                  {contact.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden />
                <a
                  href={contact.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}
                  <br />
                  {contact.address.line3}
                  <br />
                  {contact.address.line4}
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne" aria-hidden />
                {contact.hours}
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne">
              Social
            </h2>
            <ul className="flex flex-col gap-2.5">
              <SocialChip href={contact.links.instagram} label="Instagram">
                <InstagramMark />
              </SocialChip>
              <SocialChip href={contact.links.facebook} label="Facebook">
                <FacebookMark />
              </SocialChip>
              <SocialChip
                href={createWhatsAppLink(defaultWhatsAppMessages.general)}
                label="WhatsApp"
              >
                <WhatsAppMark />
              </SocialChip>
              <SocialChip href={contact.links.googleBusiness} label="Google">
                <MapPin className="h-4 w-4" />
              </SocialChip>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-ivory/10">
        <div className="section-pad flex flex-col gap-3 py-5 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {contact.shortName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link to="/privacy-policy" className="hover:text-ivory">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-ivory">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/cancellation-policy" className="hover:text-ivory">
                Cancellation
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <div>
      <h2 className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne">
        {title}
      </h2>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              to={link.href}
              className="text-sm text-ivory/70 transition hover:text-ivory"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialChip({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: ReactNode
}) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="inline-flex items-center gap-2 text-sm text-ivory/70 transition hover:text-ivory"
      >
        {children}
        {label}
      </a>
    </li>
  )
}

function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4z" />
      <path d="M17.5 6.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z" />
      <path d="M12 2.5c-2.6 0-2.9 0-3.9.1-1.3.1-2.5.4-3.4 1.2-.9.9-1.2 2-1.2 3.4-.1 1-.1 1.3-.1 3.9s0 2.9.1 3.9c.1 1.3.4 2.5 1.2 3.4.9.9 2 1.2 3.4 1.2 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c1.3-.1 2.5-.4 3.4-1.2.9-.9 1.2-2 1.2-3.4.1-1 .1-1.3.1-3.9s0-2.9-.1-3.9c-.1-1.3-.4-2.5-1.2-3.4-.9-.9-2-1.2-3.4-1.2-1-.1-1.3-.1-3.9-.1zm0 1.8c2.5 0 2.8 0 3.8.1 1 .1 1.5.2 1.9.4.5.2.8.4 1.2.8.4.4.6.7.8 1.2.2.4.4.9.4 1.9.1 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 1-.2 1.5-.4 1.9-.2.5-.4.8-.8 1.2-.4.4-.7.6-1.2.8-.4.2-.9.4-1.9.4-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-1-.1-1.5-.2-1.9-.4-.5-.2-.8-.4-1.2-.8-.4-.4-.6-.7-.8-1.2-.2-.4-.4-.9-.4-1.9-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8c.1-1 .2-1.5.4-1.9.2-.5.4-.8.8-1.2.4-.4.7-.6 1.2-.8.4-.2.9-.4 1.9-.4 1-.1 1.3-.1 3.8-.1z" />
    </svg>
  )
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
    </svg>
  )
}

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01zM12.04 20.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22z" />
    </svg>
  )
}

export type FAQItem = {
  id: string
  question: string
  answer: string
  category: 'appointments' | 'services' | 'location' | 'policies'
}

export const faqs: FAQItem[] = [
  {
    id: 'f1',
    category: 'appointments',
    question: 'How do I book an appointment at ALARA?',
    answer:
      'The easiest way is to WhatsApp or call us. Share the service you need and your preferred date — our team will confirm your appointment.',
  },
  {
    id: 'f2',
    category: 'appointments',
    question: 'Do you accept walk-ins?',
    answer:
      'Walk-ins are welcome when availability allows. For bridal, advanced hair treatments and busy days, we recommend booking ahead.',
  },
  {
    id: 'f3',
    category: 'appointments',
    question: 'What are your business hours?',
    answer:
      'ALARA is open 7 days a week, from 10:00 AM to 6:30 PM.',
  },
  {
    id: 'f4',
    category: 'services',
    question: 'What services does ALARA offer?',
    answer:
      'We offer bridal makeup, hair treatments, haircut and colour, facials, skin care, nails, waxing, manicure and pedicure, microblading and piercing — beauty and wellness under one roof.',
  },
  {
    id: 'f5',
    category: 'services',
    question: 'How far in advance should I book bridal makeup?',
    answer:
      'We recommend enquiring early for bridal bookings so we can plan your consultation, trial and wedding-day schedule comfortably.',
  },
  {
    id: 'f6',
    category: 'services',
    question: 'Which hair treatment is right for me?',
    answer:
      'It depends on your hair type and goals. WhatsApp us with a photo or visit for a consultation — we will guide you between smoothing, keratin, Botox, nanoplastia and other options.',
  },
  {
    id: 'f7',
    category: 'services',
    question: 'Do you have current offers?',
    answer:
      'Yes. Visit our Offers page or WhatsApp ALARA for the latest promotional packages on hair, skin and grooming services.',
  },
  {
    id: 'f8',
    category: 'policies',
    question: 'How do I cancel or reschedule?',
    answer:
      'Please message or call us as early as possible if you need to cancel or reschedule. See our Cancellation / Appointment Policy for full details.',
  },
  {
    id: 'f9',
    category: 'location',
    question: 'Where is ALARA located?',
    answer:
      'Mariyam Trade Centre, 2nd Floor, Opposite Head Post Office, MG Road, Kasaragod, Kerala – 671121.',
  },
  {
    id: 'f10',
    category: 'location',
    question: 'How can I get directions?',
    answer:
      'Use our Google Maps link from the Contact page, or search ALARA Beauty Parlour & Wellness Centre on Google Maps.',
  },
]

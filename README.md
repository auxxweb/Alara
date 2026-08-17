# ALARA Beauty Parlour & Wellness Centre

Premium luxury website for ALARA — beauty, salon, grooming and wellness on MG Road, Kasaragod.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router
- GSAP ScrollTrigger + Lenis
- Framer Motion (scroll reveal)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content updates

Edit data files in `src/data/`:

- `offers.ts` — promotional offers
- `services.ts` — service categories
- `testimonials.ts` — replace placeholders with real reviews
- `transformations.ts` — before/after imagery
- `gallery.ts` — gallery items
- `blog.ts` — articles
- `faq.ts` — FAQs
- `contact.ts` — business details
- `images.ts` — image registry

## Assets

- Brand & salon photos: `public/images/`
- Brochure PDF (when ready): `public/brochure/alara-brochure.pdf`

## Environment

Copy `.env.example` to `.env` for optional site URL and analytics IDs. Never commit secrets.

# Apex Real Estate

Premium real estate website + mini listing platform built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, shadcn-style UI, Zustand, and React Hook Form + Zod.

## Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- React Hook Form + Zod
- shadcn-style Radix UI components (dialog, dropdown, tabs, accordion, sheet, select, slider)
- Zustand (favorites + compare)
- Embla Carousel
- Sonner toasts

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Key Routes

- `/` Home
- `/properties` Listings with advanced filters + grid/map toggle
- `/properties/[slug]` Property details page
- `/agents` Team
- `/sell` Seller funnel (multi-step)
- `/sell/success` Seller confirmation
- `/inquiry` Buyer funnel (multi-step + reference + API save)
- `/contact` Contact + map
- `/blog` Resources
- `/blog/[slug]` Single article
- `/favorites` Saved listings
- `/neighborhoods` Area guides
- `/api/inquiries` Mock API endpoint

## Edit Content

All editable mock content is in `/data`:

- `data/properties.ts` (16 listings)
- `data/agents.ts`
- `data/testimonials.ts`
- `data/neighborhoods.ts`
- `data/blog.ts`
- `data/faqs.ts`

## Replace Images

- Update image URLs in `/data` files.
- This project is configured for `images.unsplash.com` and `images.pexels.com` in `next.config.mjs`.

## Replace Map + Contact

- Contact map iframe: `app/contact/page.tsx`
- Property map iframe: `app/properties/[slug]/page.tsx`
- Brand phone/email/address/hours: `lib/theme.ts`

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Framework preset: `Next.js`.
4. Deploy.

No extra environment variables are required for demo mode.

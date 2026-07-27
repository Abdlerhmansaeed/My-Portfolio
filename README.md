# Sitch Portfolio — Flutter Developer

Modern portfolio built with Next.js (App Router) and Tailwind CSS to showcase Flutter work, skills, and services.

## Tech Stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion, Swiper
- React Hook Form + Zod
- next-themes for dark/light
- react-typed for hero text

## Getting Started
```bash
npm install
npm run dev
# visit http://localhost:3000
```

## Contact Form
- Uses Formspree. Set `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local` to your form ID. Without it, the form simulates success for demo purposes.

## Customization
- Content: edit `src/data/content.ts` (hero, stats, skills, projects, services, experience, testimonials, blog, contact info).
- Styling: tweak tokens and effects in `src/app/globals.css`.
- Metadata: update `src/app/layout.tsx` (title, description, social preview image URL).

## Scripts
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm start` — run built app
- `npm run lint` — lint codebase

## Deployment
- Works on any Node host. For Vercel, connect the repo and deploy; add `NEXT_PUBLIC_FORMSPREE_ID` to project env settings.

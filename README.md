# Abdelrhman Saeed Ali — portfolio

A monochrome, case-study portfolio for a Flutter engineer. Built with Next.js 16
(App Router), React 19, TypeScript and Tailwind CSS v4.

The homepage is a release record: nine projects, each opening a case study with
context, scope, what shipped and real screenshots.

## Stack

- Next.js 16 (App Router, static generation) + React 19 + TypeScript
- Tailwind CSS v4 with semantic light/dark tokens in `src/app/globals.css`
- `next/font` (Archivo + Geist Mono)
- React Hook Form + Zod for the contact form
- `next-themes` for the light/dark toggle
- `lucide-react` for icons

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Environment

Create `.env.local`:

```bash
# Used for canonical URLs, sitemap, robots and Open Graph metadata.
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Optional. When set, the contact form posts to Formspree.
NEXT_PUBLIC_FORMSPREE_ID=your-form-id
```

Without `NEXT_PUBLIC_FORMSPREE_ID`, the contact form opens the visitor's email
app with the message prefilled. It never reports a message as sent unless it was
actually sent.

## Structure

```
src/app/
  page.tsx                 homepage
  work/[slug]/page.tsx     statically generated case studies
  opengraph-image.tsx      generated social preview
  sitemap.ts, robots.ts
src/components/
  site-header, mobile-nav, theme-toggle
  hero, release-board, featured-case-studies
  capabilities, experience-log, testimonials, contact
  project-plate, cell-text, site-footer
src/data/
  content.ts               projects, services, experience, testimonials
  images.ts                screenshot manifest with intrinsic dimensions
```

## Editing content

- All copy and project data live in `src/data/content.ts`.
- Screenshot paths and dimensions live in `src/data/images.ts`. Dimensions are
  required so mixed landscape and portrait images render without cropping.
- Theme tokens live in `src/app/globals.css` under `:root` (dark) and `.light`.
- Metadata, JSON-LD and the site URL live in `src/app/layout.tsx`.

## Scripts

```bash
npm run dev
npm run build
npm start
npm run lint
```

## Deployment

Any Node host works. On Vercel, connect the repository, add
`NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_FORMSPREE_ID`), then deploy.

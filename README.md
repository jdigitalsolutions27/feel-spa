# Feel at Home Spa Tacloban Website

Premium, high-converting, mobile-first Next.js website for a local massage and wellness spa in Tacloban City.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- No paid libraries

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Build For Production

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, click `Add New Project` and import the repository.
3. Framework preset: `Next.js` (auto-detected).
4. Click `Deploy`.
5. After deployment, update `siteUrl` in `data/siteContent.ts`.

## Content Editing Guide (Owner-Friendly)

Main content source:

- `data/siteContent.ts`

This single file contains:

- Business name, phone, address, links
- Hero text and CTA text
- Services, durations, best-for, pricing placeholders
- Testimonials and FAQs
- About page story/values
- Gallery list and captions
- Booking form options and success message
- Promo banner and lead popup copy

Look for lines with:

```ts
// EDIT THIS:
```

## Replace Images

All placeholder images are in:

- `public/images`

Replace with real photos using the same filenames for instant updates:

- `hero-spa-placeholder.svg`
- `about-story-placeholder.svg`
- `og-cover-placeholder.svg`
- `gallery-01-placeholder.svg` to `gallery-08-placeholder.svg`

You can also switch from `.svg` to `.jpg` or `.png`, but update paths in `data/siteContent.ts` if filenames change.

## Pages Included

- `/` Home
- `/services`
- `/book-appointment`
- `/about`
- `/gallery`
- `/contact`

## Conversion Features Included

- Sticky navigation with `Book Now` button
- Hero with 3 core CTAs
- Trust bar
- Services grid with icons
- Booking steps and benefit sections
- Promo banner (editable)
- Testimonials slider
- FAQ section
- Transparent pricing section
- Booking form + success modal + quick contact shortcuts
- Mobile floating action button (Messenger, Call, Book)
- Lead capture popup (shows once via `localStorage`)
- LocalBusiness schema + OpenGraph metadata

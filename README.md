# Toufik Saghir — Site vitrine

Static French brochure site for Toufik Saghir, impression & communication visuelle. Built with Astro, TypeScript, self-hosted fonts, and no client-side framework.

## Stack

- Astro 7.x with static output
- TypeScript strict mode
- `@astrojs/sitemap`
- Fontsource Fraunces and DM Sans
- Sharp only for regenerating the Open Graph image

## Requirements

- Node.js >= 22.23.4 (tested with 24.11.0)
- npm

## Getting started

```bash
npm install
copy .env.example .env
npm run dev
```

On macOS or Linux, use `cp .env.example .env` instead of `copy`.

Set `SITE_URL` in `.env` to the production origin, without a trailing slash:

```env
SITE_URL=https://toufiksaghir.ma
```

`SITE_URL` is used for canonical URLs, Open Graph and Twitter metadata, JSON-LD, the sitemap, and `robots.txt`. The default `https://example.com` is a placeholder and must be replaced before a production build. Host build environments can also provide `SITE_URL` directly.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the built site locally |
| `npm run check` | Run Astro's TypeScript and template diagnostics |
| `npm run og` | Regenerate `public/og-image.png` with Sharp |

## Project structure

```text
src/
  components/       UI components, form, header, footer, cards
  data/             Business facts, services, process, gallery entries
  layouts/          Base layout with metadata, fonts, JSON-LD
  lib/              Quote message builders and SEO helpers
  pages/            Home, services, realisations, contact, 404, robots
  styles/           Design tokens and global styles
public/
  illustrations/    Labeled SVG mockups for the current gallery
  favicon.svg
  og-image.png
scripts/
  generate-og.mjs   Open Graph image generator
```

## Editing content

- Business facts: `src/data/site.ts`
- Services: `src/data/services.ts`
- Process steps: `src/data/process.ts`
- Gallery entries: `src/data/realisations.ts`
- Page copy: `src/pages/*.astro`
- Form behaviour: `src/lib/quote.ts` and `src/components/QuoteForm.astro`
- Metadata and JSON-LD: `src/layouts/BaseLayout.astro` and `src/lib/seo.ts`

Only include confirmed facts. The current content intentionally omits address, opening hours, prices, testimonials, client names, statistics, guarantees, and claims about completed projects.

## Replacing the gallery illustrations

The gallery currently uses labeled SVG mockups in `public/illustrations/`, and each entry in `src/data/realisations.ts` has `isIllustration: true`. To use real photos:

1. Add images under `public/realisations/` (recommended 4:3, around 1200x900, WebP or JPEG).
2. Update `image`, `alt`, and `caption` in `src/data/realisations.ts`.
3. Set `isIllustration: false` so the illustration badge disappears.

Keep captions factual and do not imply a project was completed unless it was.

## Quote form

The form is client-side only. It validates required fields, builds a prefilled WhatsApp message, and offers an email alternative via `mailto:`. No data is stored, sent to a server, or tracked; there are no analytics or cookies. If a backend is added later, update the privacy note in `src/pages/contact.astro` and the form copy in `src/components/QuoteForm.astro`.

## Build and preview

```bash
npm run build
npm run preview
```

The static output is written to `dist/`. Run `npm run check` after content or code changes.

## Deployment

Deploy the contents of `dist/` to any static host, such as Netlify, Vercel, Cloudflare Pages, GitHub Pages, or cPanel.

Before building for production:

1. Set `SITE_URL` to the real domain in the host environment or in `.env`.
2. Build with `npm run build`.
3. Publish the contents of `dist/`.
4. Ensure the host serves `404.html` for unknown paths.

The site uses trailing slashes (`/services/`), so keep directory-style URLs.

## Accessibility and SEO

- Skip link, visible keyboard focus styles, and reduced-motion support.
- Verified with axe-core against WCAG 2.1 A/AA on all pages at desktop and mobile widths.
- Per-page French metadata, canonical URLs, Open Graph and Twitter tags, JSON-LD, sitemap, and robots.
- `404.html` is excluded from the sitemap.

## Before launch

- [ ] Replace `SITE_URL=https://example.com` with the real domain.
- [ ] Confirm the business name spelling, phone, WhatsApp, and email.
- [ ] Add real project photos and set `isIllustration: false`.
- [ ] Add the logo if available; the current mark is typographic.
- [ ] Add address, hours, or service area only if confirmed.
- [ ] Link the Google Business Profile if one exists.

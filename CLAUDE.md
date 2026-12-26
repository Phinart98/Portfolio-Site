# CLAUDE.md - Portfolio Site Development Guide

## Commands
- **Install**: `npm install`
- **Dev**: `npm run dev` (dev server on localhost:4321)
- **Build**: `npm run build` (static site into `dist/`)
- **Preview**: `npm run preview` (serve `dist/`)

## Architecture
- **Tech Stack**: Astro 5 (static output), TypeScript, Tailwind CSS 4 via `@tailwindcss/vite`, Astro content collections for markdown
- **Hosting**: Vercel. DNS is on Cloudflare (email routing for hello@), with the Vercel records kept as DNS only. `vercel.json` sets `cleanUrls` and `trailingSlash: false`, and Astro builds with `build.format: 'file'`, so URLs match the old Nuxt site exactly. Never change these without checking that every live URL still resolves.
- **Key Directories**:
  - `src/pages/` (routes), `src/layouts/` (`Base.astro`), `src/components/` (Astro components)
  - `src/content/blog/` and `src/content/talks/` (markdown, schema in `src/content.config.ts`)
  - `src/data/` (home page copy, highlights, certifications, site settings)
  - `src/utils/` (reading time remark plugin, date formatting, post helpers)
  - `public/` (blog images, favicon, OG image, and copies of talk photos kept so old image links work)
- **Slugs**: files are named `N.slug.md`. `generateId` drops the number and lowercases, matching the old Nuxt Content paths.

## Code Style
- **Components**: `.astro` files with scoped `<style>`, PascalCase names. Client scripts only where needed (theme toggle, menu, reading settings, photo viewer), and the page must work without them.
- **Styling**: design tokens as CSS variables in `src/styles/global.css` (warm paper with a marigold band in light, warm charcoal in dark), plus shared classes (`.wrap`, `.rows`, `.list`, `.tap`, `.disclosure`, `.band-pills`, `.prose`). Every list on the site is a `.rows` list rendered by `components/Rows.astro` from `Row` data (`src/data/rows.ts`). Reuse them before writing new styles.
- **Home page**: the note, then "What brings you here?" in the marigold band. With JS nothing is chosen when the page opens, so the visitor picks, and then one choice shows at a time. A link to `/#talks` opens on that choice. Without JS every section shows. The choices are listed in `src/data/desk.ts`, so a new one (books, podcasts...) is one entry with its own `rows`.
- **Switchers and bands**: `src/scripts/switcher.ts` runs every pill switcher (home and /projects): a sliding dark pill, then the old part fades out and the new one rises in, instant under reduced motion. On phones the row scrolls sideways, with a round arrow at each edge while there are more choices that way. Every inner page opens with `components/PageBand.astro` (dark serif h1 on marigold). Shared styles: `.band`, `.band-pill`, `.choices` in `global.css`.
- **Type**: Young Serif (one weight, 400) for headings and the name; Atkinson Hyperlegible Next for everything else. The reading settings offer the device font instead.
- **Design rules**: no gradients, no left-accent cards, no card grids with shadows. Solid fills, strong contrast, and both themes.
- **Accessibility**: text at least 16px, contrast at least 4.5:1, one `<h1>` per page, visible focus, 44px touch targets, and `prefers-reduced-motion` respected.
- **Dark Mode**: `data-theme` on `<html>`, set before paint from localStorage or the system preference.

## Writing Style
- **No em dashes**: Never use em dashes in content or descriptions. Use colons, periods, or commas instead.
- **Leave published posts alone**: these rules are for copy written for the site. Never change the wording of Philip's posts or talks unless he asks.
- Plain, human English. Avoid semicolons, comma-tail run-on sentences and strings of short sentences.
- Don't describe Philip by location.

## Git Conventions
- **Commit format**: Use a heading line followed by sub bullet points for details
- **No Co-Authored-By**: Do not include Co-Authored-By lines in commit messages

# CarSpec Library

A car maintenance specs library for owners in the USA, UK and Europe. A visitor
arrives with one exact question ("2019 Toyota Camry oil capacity") and the page
gives the exact answer in the first screen, with its source and last-checked date.

Built with Next.js (App Router, TypeScript), Tailwind CSS v4, GSAP and Lucide
icons. Fully static export — no server, no database, no paid services.

## Run it

```bash
npm install
npm run dev        # local development
npm run build      # static export into out/
```

## Deploy to GitHub Pages (preview)

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the
static export with `NEXT_PUBLIC_BASE_PATH=/carspec-library` and deploys
`out/` to GitHub Pages. In the repo settings, set Pages source to
"GitHub Actions". The preview build also sets `NEXT_PUBLIC_NOINDEX=1` so
sample-data pages stay out of search engines; remove that line in the
workflow for the real launch.

## Deploy to Cloudflare Pages (free, final domain)

1. Push this folder to a Git repository, or upload the `out/` folder directly.
2. In Cloudflare Pages, create a project. Build command: `npm run build`.
   Build output directory: `out`.
3. Add your domain. Then update `SITE_URL` in `src/data/cars.ts` to the real
   domain (it is currently a placeholder) and rebuild, so canonical URLs,
   Open Graph tags and the sitemap point at the right place.

## How to add a car or a spec

All data lives in `src/data/cars.ts`. Adding a car never requires touching
layout code — pages, sitemap, search index and reverse lookups are generated
from the data.

1. **Make** (if new): add an entry to `makes`.
2. **Model** (if new): add an entry to `models` with generation, body type,
   image path, alt text and rival model ids.
3. **Year**: add an entry to `vehicles` with one object per engine. Each
   engine has a full `specs` set; every spec is a record:
   `{ value, source, lastChecked, status, note? }`.
4. **Status rules — never invent specs:**
   - `verified`: checked against the named source (usually the owner's
     manual). Shows a Verified badge with source and date.
   - `dummy`: sample layout data. Shown with a "Sample data" label on every
     page. Use the `dv()` helper in the data file to create dummy records.
   - `unverified`: not checked yet. Shown as "Not verified yet". Use the
     `u()` helper. This is the correct state for a figure you do not have.

Guides live in `src/data/guides.ts`. Design tokens live in one place,
`src/app/globals.css` (`@theme`); the full design system is documented in
`design-system/MASTER.md`.

## How to replace dummy images with real photos

Every model has an `image` path (for example `/images/toyota-camry.jpg`) and
`imageIsDummy: true`. While `imageIsDummy` is true, the site renders a clearly
labelled SVG silhouette panel at a fixed 16:9 aspect ratio.

To use a real licensed photo:

1. Put the photo at `public/images/toyota-camry.jpg` (16:9 crop works best).
2. Set `imageIsDummy: false` for that model in `src/data/cars.ts`.
3. Rebuild. The photo appears everywhere the dummy panel was, with no layout
   change, because the aspect ratio is fixed.

Only use photos you have the licence for. Do not download manufacturer or
press photos without checking rights.

## What is real, what is still dummy

- **Verified:** 2019 Toyota Camry oil type/capacity (both engines), tire sizes,
  tire pressure, wiper sizes and lug nut torque — exactly as supplied from the
  Toyota Owner's Manual, `lastChecked: 2026-12-31`.
- **Not verified yet:** 2019 Camry battery, bulbs, filters, coolant and
  transmission fluid. These show "Not verified yet" until checked.
- **Sample data:** every other car and year (F-150, RAV4, Civic, CR-V,
  Silverado, Accord, Altima, Elantra, Wrangler, Ram 1500, Camry 2018/2020).
  Values are realistic placeholders for layout, labelled "Sample data"
  everywhere, and must be replaced with manual figures before launch.
- **Dummy images:** all car images are labelled silhouette panels until real
  licensed photos are added (see above).
- **Working name:** "CarSpec Library" and the placeholder domain in
  `SITE_URL` are to be replaced when the real name/domain are final.
- **Deliberately absent:** no affiliate or buy links, no calculator, no fake
  ratings/testimonials/counts. The layout can accept one small buy button
  later if the owner decides; none is present now.

## Project structure

```
src/data/cars.ts        makes, models, vehicles, specs (the database)
src/data/guides.ts      guide articles
src/lib/specs.ts        spec definitions, answer lines, explanations, FAQs,
                        reverse-lookup derivation
src/lib/search.ts       search index built from the data
src/components/         header/footer/bottom nav, finder, search, tabs, FAQ,
                        answer-box and dummy-image components
src/app/                routes (see below), globals.css theme tokens
design-system/MASTER.md design system: palette, type, motion, checklist
screenshots/            verified desktop/mobile screenshots
```

Routes: `/`, `/make/[make]/`, `/[make]/[model]/`, `/[make]/[model]/[year]/`,
`/[make]/[model]/[year]/[spec]/` (8 specs), `/specs/[spec]/` hubs,
`/wiper-size/[size]/` and `/battery-size/[size]/` reverse lookups,
`/guides/` + articles, `/about/`, `/how-we-verify/`, `/contact/`,
`/privacy-policy/`, `/disclaimer/`, `/search/`, custom 404, generated
`sitemap.xml` and `robots.txt`.

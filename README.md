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
preview pages stay out of search engines; remove that line in the
workflow for the real launch.

## Deploy to Cloudflare Pages (free, final domain)

1. Push this folder to a Git repository, or upload the `out/` folder directly.
2. In Cloudflare Pages, create a project. Build command: `npm run build`.
   Build output directory: `out`.
3. Add your domain. Then update `SITE_URL` in `src/data/cars.ts` to the real
   domain (it is currently a placeholder) and rebuild, so canonical URLs,
   Open Graph tags and the sitemap point at the right place.

## Data: original, verified, no sample data

All spec data lives in `src/data/extract/<model>.json`, extracted from owner
manuals and official maker sources on 2026-12-31. Every value carries
`{ value, source, sourceUrl, lastChecked }`. A `null` means the figure is not
stated in the manual/official data checked; the site shows "Not verified yet"
and never guesses. There is no sample/dummy data anywhere in the library.

Coverage (2026-12-31): 10 models, 71 model-years, 202 engine entries,
2,721 verified spec fields, 1,117 not-verified fields (mostly things manuals
never print: battery group, wiper length, filter part numbers).

- Toyota Camry 2018-2024, RAV4 2019-2025, Corolla 2019-2025, Tacoma 2016-2024
- Honda Civic 2016-2025, CR-V 2017-2025
- Ford F-150 2018-2024, Chevrolet Silverado 1500 2019-2024,
  Ram 1500 2019-2024, Chevrolet Equinox 2018-2024

## How to add a car or a spec

1. Extract verified figures from the owner's manual / official maker data
   into `src/data/extract/<model>.json` (same shape as the existing files;
   `null` for anything not stated — never invent a spec).
2. Register the model in `models` and the extract in `extracts` in
   `src/data/cars.ts`, with a real freely-licensed photo (see below).
3. Rebuild. Pages, sitemap, search and reverse lookups are generated.

Guides live in `src/data/guides.ts`. Design tokens live in one place,
`src/app/globals.css` (`@theme`); the full design system is documented in
`design-system/MASTER.md`.

## Photos

Every model photo is a real, freely-licensed Wikimedia Commons photograph of
the correct model/generation, cropped to 16:9 at 1280x720 in
`public/images/`. All are CC BY-SA: attribution (author + licence, linked) is
shown on the model page and a short credit on every image. Full licence log:
`docs/photo-credits.md`. Never replace them with AI-generated or copyrighted
press/manufacturer images.

## Still pending (owner decisions)

- **Working name/domain:** "CarSpec Library" and the placeholder `SITE_URL`
  are replaced when the real name/domain are final. The GitHub Pages preview
  stays `noindex` until then.
- **Deliberately absent:** no affiliate or buy links, no calculator, no fake
  ratings/testimonials/counts.

## Project structure

```
src/data/cars.ts        makes, models, extract loader
src/data/extract/*.json verified spec data per model (the database)
src/data/guides.ts      guide articles
src/lib/specs.ts        spec definitions, answer lines, explanations, FAQs,
                        reverse-lookup derivation
src/lib/search.ts       search index built from the data
src/components/         header/footer/bottom nav, finder, search, tabs, FAQ,
                        answer-box and photo components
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

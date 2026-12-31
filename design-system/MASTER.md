# CarSpec Library — Design System (MASTER)

Generated before building, per the design-system-generator skill. Every page obeys this file; page overrides would live in `design-system/pages/`.

## Design plan

- **Subject / audience / job:** US/UK/EU car owners arriving from Google with one exact question ("2019 Toyota Camry oil capacity"). The page must answer in the first screen, with source and date, in under 10 seconds.
- **Layout concept:** Search-first library. The finder (Year/Make/Model + free-text search) is the hero, set on a soft surface panel with a thin amber rule and a large spec-table motif at the side on desktop. Everything below is quiet, editorial, and table-led so the answer and the car image stand out.
- **Signature element:** The answer box — bordered panel at the top of every spec page, exact answer in large tabular numbers, verified/sample badge, source + last-checked date. This is what the site is known for.
- **Design dials (1–10):** variance 4 (balanced, editorial asymmetry in hero and section headers, not chaotic), motion 4 (one hero timeline + once-only scroll reveals + tab/accordion micro-motion), density 4 (spacious marketing spacing, tables stay readable).

## Tokens (defined once in `src/app/globals.css` @theme)

| Token | Value | Use |
|---|---|---|
| background | #FFFFFF | page |
| surface | #F4F7FA | panels, hero, table headers |
| ink | #14202B | text |
| muted | #5A6B7A | secondary text (4.5:1+ on white) |
| primary | #0B5FA5 | buttons, links, header accents |
| primary-dark | #084A82 | hover/active |
| accent | #F59E0B | verified badge, small highlights only — never a wash |
| border | #DCE5EC | hairlines, card borders |
| success | #15803D | verified status text |
| error | #B91C1C | report/error states |

Light mode only. No purple, no gradient wash over images, no glassmorphism, no emoji icons (Lucide, one stroke style).

## Typography

- Public Sans (Google Fonts, `font-display: swap`, weights 400/500/600/700/800).
- Scale: 12 / 14 / 16 / 18 / 20 / 24 / 32 / 40 / 56. Body minimum 16px on mobile, line-height 1.5–1.75, headings 600–800 weight, tight tracking on display sizes.
- Tabular numbers (`font-variant-numeric: tabular-nums`) in every spec table and answer box.
- Line length under ~72 characters for prose.

## Spacing / shape

- 4pt system: 4/8/12/16/24/32/48/64/96. Container max 1200px. No horizontal scroll at any width; tables scroll inside their own wrapper only.
- Radius 6/10/16 by component size. One soft elevation for cards; not every element is an identical rounded card — answer box and finder carry the strongest border, list rows are flat with hairlines.

## Motion

- Hero: one GSAP timeline on load (headline, sub, finder, chips), under 1.2s, transform/opacity only, input never blocked.
- Scroll reveals: fade/slide 16–24px, ScrollTrigger `once: true`, small stagger in grids. Content visible without JS (initial state set by GSAP, not CSS).
- Engine tabs: sliding indicator, values cross-fade. Cards: image zoom 1.03 + border shift 200–300ms. Buttons: press scale 0.97. FAQ: smooth height accordion. Focus rings 2–4px visible.
- `prefers-reduced-motion`: skip non-essential animation, final states immediately.

## Anti-patterns (never)

- Affiliate/buy links, "check price" buttons, calculators, fake proof (counts, ratings, testimonials, logos).
- Invented specs: dummy data is labelled "Sample data", unknown is "Not verified yet", verified shows source + date.
- AI-template tells: purple-blue gradient hero, generic 3-card icon row as the whole page, glass blobs, emoji icons, one-word coloured headline accents, ALL-CAPS eyebrow over every heading, numbered markers where there is no sequence.

## Pre-delivery checklist

- [ ] Contrast ≥4.5:1 body text; focus visible; labels on all inputs; skip-to-content link.
- [ ] 375px: no horizontal scroll, body 16px+, touch targets 44px+, bottom nav with safe-area padding.
- [ ] Finder dependent dropdowns, search suggestions, engine tabs, FAQ, bottom nav all work by keyboard.
- [ ] Dummy images labelled, dummy data labelled, no buy links, no calculator (grep-verified).
- [ ] Sitemap generated from data; no dead links (crawl exported HTML); JSON-LD on spec/guide/home pages.
- [ ] Build passes, static export produced, screenshots checked at 1440px and 375px.

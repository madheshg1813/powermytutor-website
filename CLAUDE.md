# Rules for this website

Read `README.md` first for how the site is organised. These rules apply to every page, including new ones.

## SEO: every page must have all of this

`npm run build` runs `scripts/check-seo.mjs` after building. If a page breaks a rule the build fails, and Cloudflare
keeps the old site online instead of publishing. Fix the page; do not weaken or skip the check.

- **Head tags** come from `src/layouts/Layout.astro`. Give it a unique `title` (60 characters at most) and a unique
  `description` (120 to 160). Canonical, robots and sharing tags follow from those.
- **Schema** comes from `pageGraph()` in `src/lib/schema.ts`: Organization, WebSite, WebPage, BreadcrumbList and FAQPage.
  Pass `about` or add a node for what the page is:

  | Page | Also needs |
  |---|---|
  | Home, `/pricing` | SoftwareApplication with offers |
  | `/features/*`, and pages for a type of customer | Service: `about: service(name, description)` |
  | `/guides/*` | Article (the `Guide.astro` frame adds it) |
  | A page that lists other pages | CollectionPage with an ItemList: pass `list` |
  | A page built around a video | VideoObject |

  For a new type of page, add its required schema to `NEEDS` in `scripts/check-seo.mjs`.
- **Only mark up what is true and visible on the page.** Never invent ratings, reviews, prices or facts.
- **Ten FAQs**, in `src/lib/faqs.ts`, not used on any other page. Add them to `docs/faq-index.md`.
- **Headings:** one H1. H1s and H2s are unique across the site, and no level is skipped.
- **At least three links** to other pages in the body, and alt text on every image (`alt=""` if decorative).
- **`/sitemap.xml`** lists every file in `src/pages` by itself. **`/robots.txt`** names the sitemap.
- **`/llms.txt`** lists features, guides and customer pages from their data files. Add any other page in `src/lib/llms.ts`.

## Prices

Dollar prices are in `plans` and rupee prices in `inRupees`, both in `src/lib/content.ts`. Every dollar amount written on
the site needs a rupee line there. The app must charge the same amounts.

## Design

- White background, rectangular buttons, orange (`--color-cta`) for main buttons only, Lucide icons.
- Links to a section use `data-jump`, never a `#` in the address.
- Phones: centred headings, small buttons with two in one row, card rows with the class `swipe` (they scroll by themselves).
- Check every change at 390, 768 and 1440 pixels wide.

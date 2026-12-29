# Power My Tutor — website

The marketing site for **www.powermytutor.com** (powermytutor.com redirects there, by a Redirect Rule in Cloudflare). It is a separate project and repo from the app
(`power-my-tutor`, served at app.powermytutor.com). Every sign-up and log-in button links to the app.

## Run

```bash
npm install
npm run dev        # http://localhost:3300
npm run typecheck
npm run build      # static files in dist/
npm run preview    # serves dist/ on http://localhost:3310
```

Stack: Astro 7 (static output), TypeScript, Tailwind CSS 4, Lucide icons. Fonts are Sora (headings)
and Inter (body), the same as the app, and are served from this site. `dist/` can go on any static host; on Cloudflare Workers, `wrangler.jsonc` publishes it (build `npm run build`, deploy `npx wrangler deploy`).

## Where things are

| Path | What |
|---|---|
| `src/lib/site.ts` | Name, domain, app/sign-up/log-in links, page title and description, nav |
| `src/lib/content.ts` | Most words on the home page: comparison, day, tools, plans, FAQs |
| `src/components/` | One file per home page section, with its headline |
| `src/layouts/Layout.astro` | Head tags for every page: title, canonical, share tags, JSON-LD |
| `src/styles/global.css` | Brand colours, buttons and shared styles |
| `src/assets/product/` | Real app screenshots; Astro makes the sizes |
| `src/pages/` | Home, 404, `sitemap.xml`, `robots.txt`, `llms.txt` (also `llm.txt`) |

Section order: hero → why choose us → how it works → the day (interactive) → tools → laptop and
phone → pricing → FAQ → closing.

## Rules to keep

- `CLAUDE.md` lists what every page needs. The build checks it and fails if something is missing.
- `--color-cta` (orange) is for main buttons only. Accents are green.
- Prices and limits: `plans` in `src/lib/content.ts` mirrors `power-my-tutor/src/lib/plans.ts` (and Dodo Payments).
- Only list features that are live in the app.
- Set `PUBLIC_NOINDEX=true` for preview or staging builds so search engines skip them.
- `/signup` and `/login` redirect to the app: `public/_redirects` on Cloudflare Pages or Netlify, and small redirect pages elsewhere.
- `@astrojs/language-server` is pinned in `package.json` because 2.17.5 crashes `npm run typecheck` here. Try removing the pin on the next upgrade.

## Screenshots

`src/assets/product/*.webp` are real captures of the app with its fictional sample center, "Apex Science
Institute", from a private local copy with a throwaway database: no customer data. The WhatsApp message
is a recreation with the exact text the app pre-fills for that sample student.

- `hero-dashboard`: whole window at 1440 × 900, 2x. `hero-phone`, `results-phone`: 390 × 844, 3x.
- `att-list`, `att-parents`, `fees-stats`, `fees-overdue`: single cards captured at a 1060 px wide window, 2x.
- `marks-sheet`: main area at 1440 × 900, 2x, cropped left of the Remarks column.
- `report-card`: the top of the printed report card page.

## Pages

Home, `/demo`, `/features`, eight pages under `/features/`, `/sports-and-arts-academies`, `/home-tutors`, `/coaching-institutes`, `/schools`, `/guides` and three guides, `/templates`, `/pricing` and the 404. Guides and audience pages are listed in `src/lib/guides.ts`. To add a feature page, add it to `src/lib/features.ts` (menu, footer, home cards and llms.txt follow), its ten questions to `src/lib/faqs.ts`, and the page to `src/pages/features/`. The working demos are in `src/components/demos/`.

App screens in `src/assets/product` come from the app's fictional sample center. Phone numbers, emails and the invoice QR code are masked; keep it that way when you replace one.

Videos in `public/media` are silent recordings of the app with the same sample center. `Clip.astro` plays a short one while it is on screen; `Tour.astro` plays the full tour, whose chapter times are in `src/lib/guides.ts`. The home page film is `Explainer.astro`; it was drawn in code, and `film/README.md` says how to change it. The downloads in `public/templates` are plain CSV files with formulas.

Version two screens (`win-belts`, `win-academy`, `win-teachers`, `ph-teacher`, `ph-family`, `ph-belts`) come from the app's sample karate and football academies, with phone numbers and emails masked.

## Prices in India

Visitors with an Indian IP address see rupees; everyone else sees dollars. The amounts are in `inRupees` in
`src/lib/content.ts`. The country comes from Cloudflare (`/cdn-cgi/trace`), so the
domain must stay proxied through Cloudflare. On `npm run dev` you see the prices as a visitor in India would.

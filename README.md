# Thomas Penacho — Florence, Oregon

One static site for two local businesses:

- **OG Productions** — custom stickers, decals, and merch
- **Florence E-Bike Repair** — diagnostics, tune-ups, flats, and electrical/battery service

The site is a Vite + React + TypeScript app. It builds to `dist/` and deploys as a Render static site.

## Routes

Hash routing keeps direct links and refreshes working on Render:

- `/#/` — “What brings you in today?” chooser
- `/#/merch` — OG Productions home
- `/#/merch/catalog` — catalog, mockups, Dec 20 pricing, and quote estimator
- `/#/merch/about` and `/#/merch/contact`
- `/#/ebike` — Florence E-Bike Repair home
- `/#/ebike/services` — rate card and labor estimator
- `/#/ebike/about` and `/#/ebike/contact`

## Update prices

OG Productions customer prices live in `src/data/catalog.ts`. E-bike starting labor lives in `src/ebike/data/services.ts`. Business contact details for the repair shop live in `src/ebike/data/business.ts`.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run test:prices
npm run test:estimates
npm run build
npm run preview
```

## Deploy on Render

`render.yaml` defines a static site:

- Build: `npm ci && npm run build`
- Publish directory: `dist`

Unknown paths still rewrite to `index.html`. Hash routes such as `/#/merch` and `/#/ebike` never depend on that rewrite, so a refresh cannot 404.

## Search engine pages (added Dec 24, 2026)

`scripts/seo-pages.mjs` runs at the end of `npm run build` and writes a static HTML file for each route with its own title, description, canonical URL, Open Graph and Twitter tags, JSON-LD, and noscript links:

- `/merch/`, `/merch/catalog/`, `/merch/about/`, `/merch/contact/`
- `/ebike/`, `/ebike/services/`, `/ebike/about/`, `/ebike/contact/`
- `/shops/` — links to the Redbubble, TeePublic, Gumroad, and Payhip shops
- `/robots.txt` and `/sitemap.xml`

`src/lib/cleanPaths.ts` maps a clean path with no hash onto the matching hash route, so old `/#/...` links keep working. Page titles and descriptions for these files live in `scripts/seo-pages.mjs`; shop URLs live in `src/data/shops.ts`.

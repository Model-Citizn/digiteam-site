# digiteam.com.au

Astro rebuild of the Digiteam site (static HTML, SEO/AEO-ready). Same approach as `exlcloud-site`.

| To change… | Edit |
|---|---|
| Prices, links, workers, audiences, FAQs, legal name/ABN | `src/lib/site.js` (one place, used everywhere incl. JSON-LD and llms.txt) |
| Articles / comparison pages | `src/content/articles/*.md`, `src/content/compare/*.md` |
| Page layouts | `src/pages/**` · shared pieces in `src/components/` · styles in `src/styles/global.css` |
| Social card | `node scripts/make-og.cjs` → `public/og.png` |
| Any absolute URL (canonical, JSON-LD, llms.txt) | build it with `abs()` from `src/lib/site.js`, so it matches the served `/page/` form |
| Analytics (GA4 ID, Search Console HTML tag) and the conversion events | `ANALYTICS` in `src/lib/site.js` · events in `src/components/Analytics.astro`. Production builds only; empty ID = no tag |
| Sitemap dates | articles/compare use their front-matter `date`/`updated`; other pages use `SITE.updated` — bump it when core copy changes |

```bash
npm ci && npm run dev    # http://localhost:4321
npm run check && npm run build
```

Live since 27 Nov 2026: deploys build for production by default (indexable). For a noindex staging build, set repo variable `SITE_ENV=staging`.
Case studies marked `draft: true` in `src/pages/case-studies.astro` are hidden from the production build.

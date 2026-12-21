# ACTION-PLAN — Ayush Kumar Shinde Portfolio (SEO / AEO / GEO / AIO)

**Updated:** 2026-12-21
**Target Domain:** https://ayush-sites.vercel.app

## Completed in Codebase (P0 & P1)

- [x] **P0 — Fix `robots.txt` shadowing & domain mismatch:** Deleted stale `public/robots.txt`; updated [robots.ts](src/app/robots.ts) with `ayush-sites.vercel.app` sitemap/host and explicit AI crawler allow rules (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, etc.).
- [x] **P0 — Fix missing OG image & Person schema image 404s:** Added [opengraph-image.tsx](src/app/opengraph-image.tsx) (1200×630); updated [seo.ts](src/lib/seo.ts) to use `/opengraph-image` and existing `/images/avatar/suit-studio-portrait.jpg`.
- [x] **P0 — Fix stale domain in project OG cards:** Updated [projects/[slug]/opengraph-image.tsx](src/app/projects/[slug]/opengraph-image.tsx) to read `new URL(personalInfo.siteUrl).host`.
- [x] **P0 — Remove conflicting manifest:** Deleted stale `public/manifest.json`; updated [manifest.ts](src/app/manifest.ts) and pointed metadata to `/manifest.webmanifest`.
- [x] **P1 — Add `llms.txt` & `llms-full.txt`:** Created [llms.txt](public/llms.txt) and [llms-full.txt](public/llms-full.txt) with `text/plain; charset=utf-8` headers in [next.config.ts](next.config.ts) and [vercel.json](vercel.json), plus `<link rel="alternate" type="text/plain" href="/llms.txt">`.
- [x] **P1 — Upgrade JSON-LD structured data:** Enriched `Person`, added `WebSite`, `ProfilePage`, `BreadcrumbList`, and `SoftwareSourceCode` (JSON-LD only; no `FAQPage`/`HowTo`).
- [x] **P1 — Expand sitemap:** Added `/resume` and project image URLs to [sitemap.ts](src/app/sitemap.ts).
- [x] **P1 — Add AEO direct answers & breadcrumbs:** Created [QuickAnswers.tsx](src/components/seo/QuickAnswers.tsx) on the homepage and accessible breadcrumb nav on `/projects/[slug]`.
- [x] **P1 — Add full metadata on `/resume`:** Upgraded [resume/page.tsx](src/app/resume/page.tsx) to use `generatePortfolioMetadata` + `BreadcrumbList`.

## Post-Deploy Follow-Ups (Manual / External)

1. **P1 — Verify Live URLs in Production:** After pushing and deploying to Vercel, confirm HTTP `200` on `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/opengraph-image`, and `/manifest.webmanifest`.
2. **P1 — Google Search Console:** Submit `https://ayush-sites.vercel.app/sitemap.xml` and request indexing for `/`, `/resume`, and top project case studies.
3. **P2 — Schema & Social Validation:** Test `https://ayush-sites.vercel.app` in Google Rich Results Test, Schema.org Validator, LinkedIn Post Inspector, and X Card Validator.
4. **P2 — Core Web Vitals (Mobile):** Run PageSpeed Insights on mobile and verify `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`. Consider converting heavy PNG screenshots in `public/images/projects/` to WebP/AVIF or using `next/image` with explicit dimensions for further payload savings.
5. **P2 — Backlinks & Entity Authority (Off-Page GEO):** Ensure GitHub profile bio, LinkedIn website field, and live project footers all link cleanly back to `https://ayush-sites.vercel.app`.
6. **P3 — Keep `NEXT_PUBLIC_SITE_URL` Consistent:** Set `NEXT_PUBLIC_SITE_URL=https://ayush-sites.vercel.app` in Vercel environment variables.

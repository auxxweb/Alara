# ALARA Salon Technical SEO Audit

## Website

https://alarasalon.com

## Audit date

2026-09-13

## Technology detected

- **React 19 + Vite 8 + TypeScript + Tailwind CSS v4**
- **Client-side SPA** with React Router (eager route imports)
- **Hosting:** GitHub Pages + custom domain `alarasalon.com` (apex preferred; `www` redirects)
- **Central SEO config:** `src/data/seo.ts` + per-service / per-post SEO fields
- **Build SEO pipeline:** `scripts/seo-artifacts.mjs` (sitemap, robots, per-route HTML shells)

## Overall status

**Technically strong foundation after this pass.** The critical GitHub Pages issue (deep routes returning **HTTP 404** while serving the SPA shell) is addressed in the build by generating physical `dist/{route}/index.html` shells with unique meta tags so important URLs can return **200** after deploy. Sitemap now includes all service and blog URLs. LocalBusiness / Service / FAQ / Breadcrumb / WebSite schemas are in place using verified NAP and real Google review aggregates only.

This does **not** guarantee rankings. Ranking still depends on GBP, reviews, links, competition and relevance.

---

### 1. Critical Issues

| Issue | Status | Action Taken |
| ----- | ------ | ------------ |
| Deep routes returned HTTP 404 on GitHub Pages (soft-404 risk) | Fixed (build) | Prerender HTML shells per crawlable route so URLs resolve as real files |
| Sitemap missing service + blog URLs | Fixed | Dynamic sitemap generation: 31 canonical URLs |
| Duplicate bridal URLs (`/bridal` + `/services/bridal-makeup`) | Fixed | Canonical + client redirect to `/services/bridal-makeup`; `/bridal` excluded from sitemap |
| Important FAQ answers used HTML `hidden` when collapsed | Fixed | Answers remain in DOM for crawlability |
| Service pages lacked Service + FAQ schema | Fixed | Added `serviceSchema` + `faqSchema` where FAQs are visible |
| Homepage lacked static crawlable NAP fallback | Fixed | `noscript` NAP + homepage JSON-LD in built `index.html` |

---

### 2. Crawlability

| Check | Status | Details |
| ----- | ------ | ------- |
| robots.txt | Pass | Allows `/`, points to sitemap |
| sitemap.xml | Pass | 31 HTTPS apex URLs only |
| Important URLs | Pass (post-deploy) | Physical shells under `dist/` |
| Blocked CSS/JS | Pass | Nothing blocked |
| noindex on commercial pages | Pass | Only NotFound uses noindex |
| Orphan risk | Improved | Footer + nav link services, blog, contact |

---

### 3. Indexability

| Check | Status | Details |
| ----- | ------ | ------- |
| Commercial pages indexable | Pass | `index, follow` via SEO component + static shells |
| Canonicals | Pass | Self-referencing HTTPS apex; bridal → service URL |
| www vs non-www | Pass | Prefer `https://alarasalon.com` (`VITE_SITE_URL`) |
| Trailing slash | Consistent | Apex `/`; paths without trailing slash in sitemap |
| Soft 404 for real pages | Mitigated | Route folders; unknown paths still use `404.html` |

---

### 4. Metadata

| Page | Title | Meta | H1 | Canonical |
| ---- | ----- | ---- | -- | --------- |
| `/` | Best Beauty Parlour & Salon in Kasaragod \| ALARA | Unique local pitch | Hero brand H1 | `https://alarasalon.com/` |
| `/about` | About ALARA \| … Since 2017 | Unique | PageHero | self |
| `/services` | Beauty Services in Kasaragod \| … | Unique | PageHero | self |
| `/services/{slug}` | Service-specific `seoTitle` | Service-specific | Service name | self |
| `/services/bridal-makeup` | Bridal Makeup in Kasaragod \| ALARA… | Unique | Bridal hero | self |
| `/offers` … `/contact` | From `pageSeo` | Unique per route | PageHero | self |
| `/blog/{slug}` | Post `seoTitle` | Post `seoDescription` | Post title | self |
| Legal pages | Policy titles | Unique | PageHero | self |
| Unknown | Page Not Found | noindex | NotFound H1 | `/404` path meta |

---

### 5. Sitemap

**Status:** Pass — `https://alarasalon.com/sitemap.xml`  
Includes homepage, marketing pages, 9 services, 6 blog posts, FAQ, contact, legal. Excludes `/bridal` (non-canonical) and 404.

---

### 6. Robots.txt

**Status:** Pass

```text
User-agent: *
Allow: /

Sitemap: https://alarasalon.com/sitemap.xml
```

---

### 7. Structured Data

| Schema | Where |
| ------ | ----- |
| `BeautySalon` + `LocalBusiness` | Homepage (client + build JSON-LD); includes address, phone, hours, sameAs; `aggregateRating` only from synced Google reviews |
| `WebSite` | Homepage |
| `Service` | Bridal + each service detail |
| `FAQPage` | FAQ page; bridal; service details; blog posts with FAQs |
| `BreadcrumbList` | Multi-level pages |
| `Article` | Blog posts |

No invented awards, fake reviews, or fabricated social profiles.

---

### 8. Performance

| Item | Notes |
| ---- | ----- |
| Images | Prior compression retained; lazy loading + dimensions on key listing images |
| YouTube | Lazy iframe on intersect (existing) |
| JS | SPA still JS-dependent for full UI; shells + noscript improve first HTML |
| Fonts | Google Fonts preconnect retained |
| Remaining | Full SSR/SSG would further help CWV/HTML completeness; not required for this hosting path |

---

### 9. Mobile SEO

**Status:** Pass (existing responsive layout preserved). Floating call/WhatsApp CTAs retained. Forms and enquiry modal unchanged.

---

### 10. Internal Linking

**Status:** Improved — nav service children, footer services, related services on detail pages, footer Contact link added, blog ↔ related services (existing).

---

### 11. URL Architecture

**Status:** Pass — readable hyphenated paths. Bridal consolidated to `/services/bridal-makeup`.

---

### 12. Images

**Status:** Improved descriptive ALTs on services/blog cards and related service tiles. Decorative PageHero backgrounds remain empty ALT (aria-hidden). OG image: footer-style brand thumbnail.

---

### 13. Security

**Status:** Pass — HTTPS apex in SEO config; no localhost/staging URLs in sitemap/canonical/schema.

---

### 14. Conversion Tracking Readiness

**Status:** Ready, IDs optional  
- `trackEvent` on CTAs / WhatsApp / forms (existing)  
- `initAnalytics()` loads GA4 / Meta Pixel **only** when `VITE_GA_MEASUREMENT_ID` / `VITE_META_PIXEL_ID` are set  
- No fabricated measurement IDs

---

### 15. Remaining Manual Tasks

1. **Deploy** this build to GitHub Pages so live deep URLs return 200.
2. **Google Search Console:** verify property, submit sitemap, inspect sample URLs.
3. **Google Business Profile:** align NAP with site; categories; photos; posts.
4. Set **`VITE_GA_MEASUREMENT_ID`** (and optional Meta pixel) in production env / CI secrets.
5. Monitor indexing of `/services/*` and `/blog/*` after deploy.
6. Optionally move off GitHub Pages to a host with native SPA 200 fallbacks if prerender ever drifts.
7. Re-sync Google reviews periodically (`npm run sync:reviews`) so schema ratings stay accurate.
8. Request indexing for key commercial URLs after deploy (GSC URL Inspection).

---

## Public routes discovered (indexable)

**31 sitemap URLs** + legacy `/bridal` redirect shell + catch-all NotFound.

---

## Quality gate (post-implementation)

- [x] Codebase audited  
- [x] Public routes identified  
- [x] Robots + sitemap + canonicals  
- [x] Titles / descriptions unique per important page  
- [x] LocalBusiness schema without fake data  
- [x] Production build successful (`npm run build:site`)  
- [x] Local static validation: important shells return **200**; unknown path returns **404**; sitemap has 31 URLs; `/bridal` canonicalizes to `/services/bridal-makeup`  
- [x] Reports created  
- [x] Live re-check (2026-09-13): deep routes return **200** after GitHub Pages trailing-slash redirect (`/about` → `/about/`); sitemap live with **31** URLs and service pages; unique About title + canonical present

# ALARA Salon SEO Changelog

Meaningful technical SEO changes for https://alarasalon.com.

---

### 2026-09-13 — GitHub Pages crawlability (prerender shells)

**File:** `scripts/seo-artifacts.mjs` (created), `vite.config.ts`  
**Change:** After Vite build, generate physical HTML shells for every crawlable route with unique title, description, canonical, Open Graph and Twitter tags; write `404.html` SPA fallback; sync `robots.txt`.  
**Reason:** GitHub Pages returned HTTP 404 for deep SPA paths (`/about`, `/services`, etc.), which blocks reliable indexing even when the SPA HTML body was present.  
**SEO Impact:** Important URLs can return **200** with correct head tags after deploy.

---

### 2026-09-13 — Full XML sitemap

**File:** `scripts/seo-artifacts.mjs`, `public/sitemap.xml`  
**Change:** Sitemap now includes homepage, marketing pages, all 9 `/services/{slug}` URLs and all 6 `/blog/{slug}` posts (31 URLs). Excludes non-canonical `/bridal`.  
**Reason:** Previous sitemap omitted commercial service and blog detail URLs.  
**SEO Impact:** Clear crawl discovery of money pages and content pages.

---

### 2026-09-13 — Bridal URL consolidation

**Files:** `src/main.tsx`, `src/data/seo.ts`, `src/pages/Bridal.tsx`, `scripts/seo-artifacts.mjs`  
**Change:** Canonical bridal URL is `/services/bridal-makeup`. `/bridal` client-redirects via `<Navigate replace />`; static shell uses canonical + meta refresh to the service URL; removed `/bridal` from sitemap.  
**Reason:** Duplicate content risk between `/bridal` and `/services/bridal-makeup` (same Bridal component).  
**SEO Impact:** Single preferred URL for bridal intent.

---

### 2026-09-13 — Structured data expansion

**Files:** `src/components/seo/schema.ts`, `src/pages/Home.tsx`, `src/pages/Bridal.tsx`, `src/pages/ServiceDetail.tsx`, `scripts/seo-artifacts.mjs`  
**Change:** Added `serviceSchema`, `websiteSchema`; bridal + service pages emit Service + FAQ + Breadcrumb; homepage emits LocalBusiness + WebSite; build injects homepage BeautySalon JSON-LD (ratings only from `googleReviews.json`).  
**Reason:** Help Google understand entity, services and visible FAQs without spam schemas.  
**SEO Impact:** Richer entity/service understanding; eligible FAQ markup only where Q&A exist on-page.

---

### 2026-09-13 — FAQ content crawlability

**File:** `src/components/ui/Accordion.tsx`  
**Change:** Collapsed answers no longer use the HTML `hidden` attribute; answers remain in the DOM.  
**Reason:** Improve chance that FAQ text is available to crawlers while keeping accordion UX.  
**SEO Impact:** Better alignment with visible FAQ structured data.

---

### 2026-09-13 — Static HTML / social / noscript

**File:** `index.html`  
**Change:** Added homepage canonical; noscript block with NAP, phone, email, WhatsApp and key links.  
**Reason:** Provide crawlable business signals when JS is limited.  
**SEO Impact:** Stronger homepage fallback for local SEO.

---

### 2026-09-13 — Image ALT + internal linking

**Files:** `src/pages/Services.tsx`, `src/pages/Blog.tsx`, `src/pages/ServiceDetail.tsx`, `src/data/navigation.ts`  
**Change:** Descriptive ALTs on service/blog cards; lazy + width/height on key images; footer Discover adds Contact.  
**Reason:** Image accessibility/SEO and stronger path to conversion page.  
**SEO Impact:** Clearer image context; fewer orphan conversion paths.

---

### 2026-09-13 — Analytics bootstrap (config-gated)

**Files:** `src/utils/analytics.ts`, `src/App.tsx`, `.env.example`  
**Change:** `initAnalytics()` loads GA4 / Meta Pixel only when env IDs are present; preserves existing `trackEvent` hooks.  
**Reason:** Conversion measurement readiness without inventing tracking IDs.  
**SEO Impact:** Indirect — enables measuring organic → call/WhatsApp/form once IDs are configured.

---

### 2026-09-13 — Bridal H1 + 404 conversion links

**Files:** `src/pages/Bridal.tsx`, `src/pages/NotFound.tsx`  
**Change:** Bridal PageHero H1 set to “Bridal Makeup in Kasaragod”; 404 page adds Contact CTA alongside Home/Services/WhatsApp.  
**Reason:** Clearer search-intent H1; stronger recovery paths from missing URLs.  
**SEO Impact:** Better bridal page relevance signal; improved soft-404 UX.

---

### 2026-09-13 — Local validation evidence

**Change:** Built `dist` and served statically. Confirmed 200 for `/`, `/about`, `/services/hair-treatments`, blog post, `/bridal`; 404 for unknown path; sitemap 31 URLs without `/bridal`.  
**Reason:** Prove prerender + status-code fix before production deploy.  
**SEO Impact:** Confidence that GitHub Pages file layout will index correctly once published.

---

### 2026-09-13 — Documentation

**Files:** `SEO-AUDIT-REPORT.md`, `SEO-CHANGELOG.md`  
**Change:** Full audit report and changelog for handoff.  
**Reason:** Client/developer transparency.  
**SEO Impact:** Process / governance only.

---

### 2026-09-14 — Prefer .html shells over /index.html on GitHub Pages

**File:** `scripts/seo-artifacts.mjs`  
**Change:** Write `about.html` (etc.) instead of `about/index.html` so `/about` returns HTTP 200 without a trailing-slash 301.  
**Reason:** GitHub Pages redirected directory indexes (`/about` → `/about/`), adding an unnecessary hop for crawlers.  
**SEO Impact:** Cleaner crawl path; canonical URLs without trailing slash match the 200 response.


# ALARA Salon — Month 1 On-Page SEO Audit

**Website:** https://alarasalon.com  
**Audit date:** 2026-09-14  
**Stack:** Vite + React SPA (GitHub Pages prerender shells)  
**Official name:** ALARA Beauty Parlour & Wellness Centre (use consistently; “ALARA Salon” in titles as short brand)

---

## Technology & crawl notes

| Item | Finding |
| ---- | ------- |
| Rendering | Client SPA + build-time HTML shells with unique meta |
| Indexability | Important routes prerendered as `.html` for HTTP 200 |
| Schema | BeautySalon/LocalBusiness, Service, FAQ, Breadcrumb, Article, WebSite |
| Blog | Exists (`/blog`, `/blog/:slug`) — thin articles pre–Month 1 |
| CTAs | Enquiry modal, WhatsApp, tel links, floating actions |

---

## Page-by-page snapshot (pre–Month 1)

### `/` Homepage
| Field | Status |
| ----- | ------ |
| Purpose | Brand + services overview + conversion |
| Title | Best Beauty Parlour & Salon in Kasaragod \| ALARA |
| Meta | Strong local pitch |
| H1 | ALARA + Beauty Parlour & Wellness Centre |
| Depth | Visual-heavy; limited SEO body copy |
| Intent | beauty salon / parlour / best salon Kasaragod |
| Gaps | Needs clearer commercial H2s + links to dedicated landings |
| CTA | Book / WhatsApp present |
| Schema | LocalBusiness + WebSite |

### `/about`
| Field | Status |
| ----- | ------ |
| Title/meta | Local, decent |
| H1 | Brand story (not keyword-led) |
| Gaps | Add ladies salon / local trust copy; link to commercial pages |

### `/services` + `/services/:slug`
| Field | Status |
| ----- | ------ |
| Purpose | Category hub + category detail |
| Content | Medium — benefits, menu, short FAQs |
| Gaps | Not keyword-URL aligned (`…-kasaragod`); nanoplastia buried under hair |

### `/services/bridal-makeup` (Bridal)
| Field | Status |
| ----- | ------ |
| Title | Bridal Makeup in Kasaragod \| … |
| H1 | Bridal Makeup in Kasaragod |
| Gaps | Needs richer FAQ/process; move primary URL to `/bridal-makeup-kasaragod` |

### `/contact`
| Field | Status |
| ----- | ------ |
| NAP | Complete & consistent |
| Gaps | Title/meta can lean harder into “ALARA Salon Kasaragod”; service-area sentence |

### `/blog/*` (6 posts)
| Field | Status |
| ----- | ------ |
| Depth | Thin (4 short paragraphs) |
| Gaps | Need 4 Month-1 commercial articles with H2 structure + CTAs |

### Other (`/offers`, `/gallery`, `/faq`, legal…)
Supporting pages — keep; lower Month-1 priority.

---

## Confirmed services (do not invent beyond these)

Bridal makeup (engagement/reception/HD), hair smoothening, keratin, hair Botox, **nanoplastia**, permanent blow dry, hair spa, haircut/colour/highlights, facials (Hydra, O3, diamond, anti-aging, brightening), nails, waxing, manicure/pedicure, skin treatments, microblading/piercing.

---

## Prioritized Month 1 plan

### P0
1. Homepage title/meta/H1/local commercial copy + links to landings  
2. `/bridal-makeup-kasaragod` primary bridal page  
3. `/nanoplastia-kasaragod` dedicated page  
4. `/hair-treatments-kasaragod`, `/hair-salon-kasaragod`, `/facial-skincare-kasaragod`  
5. Redirect/canonical consolidation from old bridal paths  
6. Contact/About polish + CTAs  

### P1
7. FAQs + FAQ schema on landings  
8. 4 commercial blog articles  
9. Nav/footer internal links  
10. Sitemap shells for new URLs  

### P2
11. Image ALT polish on landings  
12. Keyword map + reports  

---

## Duplicate / thin risks to resolve

- Bridal: `/bridal`, `/services/bridal-makeup` → consolidate to `/bridal-makeup-kasaragod`  
- Hair nanoplastia only mentioned inside category page → dedicated page  
- Thin blog posts → add Month-1 set (keep older posts; upgrade linking)

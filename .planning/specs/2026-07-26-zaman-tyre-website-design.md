# Zaman Tyre Trader — Website Design Spec

**Date:** 2026-07-26
**Status:** Approved decisions baked in; awaiting real Google reviews before launch.

## 1. Overview

A modern, dark, animation-rich, mobile-first website for Zaman Tyre Trader — a
tyre sales & fitting business with two branches (Wah Cantt and B-17 Islamabad,
Pakistan). Primary goal: convert visitors into WhatsApp messages and phone
calls. Secondary goal: rank for local "tyre shop" searches. All content
(services, prices, images, reviews, products) is editable by a non-technical
admin through an in-app CMS.

## 2. Locked Decisions

| Decision        | Choice                                                        |
|-----------------|---------------------------------------------------------------|
| Build           | Local Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui |
| CMS/Admin       | Payload CMS 3, embedded in the same Next.js app at `/admin`   |
| Database        | Neon Postgres (free tier)                                     |
| Image storage   | Vercel Blob (free tier), served via `next/image`              |
| Animation       | Tier 2: Framer Motion + GSAP ScrollTrigger + Lenis            |
| Accent color    | Electric Yellow `#FFD200` on charcoal `#0E0E10`               |
| WhatsApp green  | `#25D366`, reserved exclusively for WhatsApp actions          |
| Trust stats     | 90+ brands · 20+ years · 2 branches (NO customer count)       |
| Hours           | Daily 9:00 AM – 9:00 PM, uniform all 7 days                   |
| Quote form email| Resend → info@zamantyre.com                                   |
| Reviews         | Real Google reviews only — operator will supply rating + quotes |
| Deploy          | Vercel                                                        |

## 3. Business Data (canonical — use exactly, everywhere)

- **Name:** Zaman Tyre Trader
- **Phone / WhatsApp:** 0300 5888776 → `tel:+923005888776`, `wa.me/923005888776`
- **Email:** info@zamantyre.com
- **Wah Cantt branch:** GT Road, Cantt, Wah
- **Islamabad branch:** Block B1 Arcade, B-17 Multi Gardens, Islamabad
- **Hours:** Every day 9:00 AM – 9:00 PM
- **Social:** Facebook, Instagram, TikTok, WhatsApp
- **Featured brands:** Yokohama, Dunlop, Michelin (+ "and 90 more incl. imported & Chinese")
- **Default WhatsApp pre-fill:** "Hi Zaman Tyre Trader, I need tyres for my ___ (car/size). Which branch has them in stock?"

### Services (seed data; admin-editable afterward; PKR)

| Service            | Duration   | Price                     | Highlights |
|--------------------|------------|---------------------------|------------|
| Tyre Change        | 30–60 min  | PKR 2,000 – 109,000 each  | new & old tyres, expert install, warranty |
| Wheel Balancing    | 20–30 min  | PKR 1,500 – 3,000         | computerized static+dynamic, smooth ride |
| 3D Wheel Alignment | 45–75 min  | PKR 1,000 – 3,000         | 3D/laser tech, all vehicles, warranty |
| Nitrogen Air       | 15–25 min  | Free with tyre purchase   | better mileage, tyre longevity |
| Oil Change         | 30–45 min  | PKR 800 – 1,800 / ltr     | quality oil, filter, engine inspection |
| Rims & Wheels      | 60–120 min | PKR 12,000 – 180,000      | premium, wide selection, install+balance |

## 4. Architecture

Single Next.js 15 App Router project. Payload CMS 3 mounts its admin UI and
API inside the app (`/admin`, `/api/payload`). Public pages fetch content
through Payload's Local API in React Server Components — no client-side
content fetching. Pages use ISR (`revalidate`) plus on-demand revalidation
via Payload `afterChange` hooks, so admin edits go live within seconds while
pages stay statically served and fast.

```
Browser ──> Vercel (Next.js SSG/ISR pages)
                 │  Local API (server-side)
                 ▼
             Payload CMS 3 ──> Neon Postgres (content)
                 │
                 └──> Vercel Blob (uploaded images)
Quote form ──> /api/quote ──> Resend ──> info@zamantyre.com
```

### Payload collections

- **services** — title, slug, icon, duration, priceRange, bullets[], description (rich text), FAQ[], image, order
- **products** — name, brand (rel), category (Passenger | SUV/4x4 | Performance | Commercial | Rims), size {width, profile, rim}, image, featured
- **brands** — name, logo, featured
- **branches** — name, slug, address, mapEmbedUrl, geo {lat, lng}, photos[], localCopy (rich text)
- **reviews** — author, rating, quote, branch (rel), source ("Google")
- **media** — uploads (Vercel Blob adapter), required alt text field
- **users** — admin auth (Payload built-in)

### Globals

- **settings** — phone, whatsapp number, default pre-fill message, email, hours, social links, stats (brands/years/branches), Google rating + review-page URL (nullable until supplied)

### Editability rule

Every price, service, image, review, brand logo, and branch detail shown on
the site comes from Payload. Nothing content-like is hard-coded. Seed script
populates initial data from the tables above.

## 5. Design System

- **Base:** charcoal `#0E0E10`, near-black section alternates; high-contrast white/neutral text.
- **Accent:** electric yellow `#FFD200` — headings highlights, CTAs, counters, glows. Yellow CTAs use dark text (contrast).
- **WhatsApp green `#25D366`:** only on WhatsApp buttons/links. Never decorative.
- **Type:** Space Grotesk (display/headings, bold), Inter (body). Big confident sizes, uppercase display moments.
- **Texture:** subtle tyre-tread SVG pattern, yellow radial glows behind cards, rounded-2xl cards, soft shadows, sparing glassmorphism.
- **Tailwind tokens:** colors, fonts, radii, glow shadows defined in the Tailwind theme; no ad-hoc hex values in components.

## 6. Animation (Tier 2)

- **Framer Motion:** card hover-lift + glow, animated stat counters, tyre-finder step transitions, brand logo marquee, staggered section reveals.
- **GSAP ScrollTrigger:** hero parallax, scroll-driven section pinning/reveals on Home.
- **Lenis:** smooth scrolling, integrated with ScrollTrigger.
- All motion respects `prefers-reduced-motion` (static fallbacks). Animations must not cause CLS.

## 7. Information Architecture

```
/                          Home
/services                  All services + pricing
/services/[slug]           Service detail (6 pages, SEO)
/products                  Tyre & rim finder / catalog
/tyre-shop-wah-cantt       Location landing (local SEO)
/tyre-shop-b-17-islamabad  Location landing (local SEO)
/about                     Story, values, stats
/contact                   Form + both branches + maps
/privacy, /terms, sitemap.xml, robots.txt
/admin                     Payload admin (noindex)
```

### Global UI (every page)

- Sticky header: logo, nav, WhatsApp button (green) + "Call 0300 5888776".
- Floating WhatsApp button bottom-right with default pre-fill.
- Mobile sticky bottom bar: [📞 Call] [🟢 WhatsApp].
- Footer: quick links, services, both branch NAP blocks, hours, social, legal.

### Home sections (in order)

1. **Hero** — dark cinematic tyre image; H1 "Tyre Shop in Wah Cantt & B-17 Islamabad"; sub with 90+ brands / while-you-wait / hours; CTAs [WhatsApp Your Tyre Size] [Call] [Get Directions]; trust chips.
2. **Tyre Finder** — interactive Width → Profile → Rim selector; result deep-links to WhatsApp with chosen size pre-filled. Animated steps.
3. **Services grid** — 6 cards from CMS: icon, 3 bullets, price-from, "WhatsApp for price".
4. **Why Choose Us** — animated counters (90+ / 20+ / 2) + 4 value props.
5. **Brand strip** — marquee of brand logos from CMS.
6. **Branches** — two cards: map thumbnail, address, hours, directions + call.
7. **Reviews** — real Google reviews from CMS + "Read all reviews on Google" link. Section renders only when reviews exist.
8. **Final CTA band** — "Need tyres today? We're open till 9pm." [WhatsApp] [Call].

### Other pages

- **Service detail:** H1 with service + location, included items, duration, price range, process steps, FAQ (with FAQPage schema), WhatsApp CTA pre-filled with service name.
- **Products:** finder + filterable grid (brand, size, category chips). Card CTA = "WhatsApp to confirm stock & price" pre-filled with product name/size.
- **Location pages:** unique H1 "Tyre Shop in <area>", 300+ words local copy (CMS), embedded Google Map for that branch, branch photos, branch-specific LocalBusiness schema, that branch's reviews.
- **About:** story (single Wah Cantt shop → 2 branches), values (Quality First, Customer Focus, Trust & Reliability, Excellence), stats, CTA.
- **Contact:** two branch NAP + maps, hours, quote form.

## 8. Quote Form

Fields: Full Name*, Phone*, Email, Service Needed* (dropdown fed from CMS services), Message*.
POST → `/api/quote` → validates (zod) → sends email via Resend to info@zamantyre.com → success state shows "Continue on WhatsApp" button carrying the form details into a pre-filled message. Basic spam protection: honeypot field + minimal rate limit. Failure state still offers the WhatsApp fallback (form must never dead-end).

## 9. SEO & Technical

- Unique title + meta description per page, location keywords front-loaded; one H1 per page containing primary keyword; correct heading hierarchy.
- JSON-LD: LocalBusiness/AutoRepair for BOTH branches (name, address, geo, phone, hours, sameAs). `aggregateRating` only once real rating exists in CMS. FAQPage on service details.
- OpenGraph + Twitter cards; XML sitemap; robots.txt (disallow `/admin`).
- All phones `tel:`, all WhatsApp `wa.me` with pre-filled text; consistent NAP.
- `next/image` everywhere, WebP, lazy below fold, hero priority; alt text required at CMS level.
- Targets: mobile Lighthouse 90+ all categories; LCP < 2.5s; CLS < 0.1. Tap targets ≥ 44px; no horizontal scroll.

## 10. Component Inventory

Header, Footer, WhatsAppFloat, MobileCTABar, TyreFinder, ServiceCard,
StatCounter, BrandMarquee, BranchCard, ReviewCard, QuoteForm, CTABand,
SectionReveal (GSAP wrapper), SmoothScroll (Lenis provider), Schema components
(LocalBusinessJsonLd, FAQJsonLd).

## 11. Environments & Secrets

- `DATABASE_URI` (Neon), `PAYLOAD_SECRET`, `BLOB_READ_WRITE_TOKEN` (Vercel Blob), `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`.
- Local dev: Neon dev branch or local Postgres via Docker.

## 12. Launch Blockers (content, not code)

1. Real Google rating + review quotes (operator supplies; reviews section hidden until then).
2. Real branch/shop photos (placeholders with correct alt text until then — never shown as fake reviews or fake ratings).
3. Resend API key + domain verification for info@zamantyre.com.
4. Neon + Vercel Blob provisioning at deploy time.

## 13. Out of Scope (v1)

- Live inventory/stock counts, e-commerce/checkout, online payments.
- Blog. Multi-language (Urdu) — possible v2.
- Booking calendar; custom analytics dashboards (plain Vercel Analytics only).

## 14. Success Criteria

- Admin can log in at `/admin` and change any price, image, service, review, or branch detail with zero code, and see it live within ~1 minute.
- Every page's primary CTA path (WhatsApp with correct pre-fill) works on mobile.
- Quote form delivers email and offers WhatsApp continuation.
- Mobile Lighthouse ≥ 90 across Performance / SEO / Best Practices / A11y.
- All 6 service pages + 2 location pages render CMS content with correct schema.

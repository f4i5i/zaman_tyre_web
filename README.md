# Zaman Tyre Trader — Website

Dark, animated, mobile-first marketing site with an embedded admin panel.
Next.js 16 (App Router) + Payload CMS 3 + Tailwind v4, deployed on Vercel.

- **Public site:** home, services (+6 detail pages), products, 2 local-SEO branch pages, about, contact/quote.
- **Admin panel:** `/admin` — edit every price, service, image, review, brand and branch. Changes go live within seconds.
- **Conversion:** every CTA funnels to WhatsApp (`wa.me/923005888776`) with pre-filled messages, or `tel:` calls.

## Local development

```bash
docker compose up -d      # Postgres on port 5435
pnpm install
pnpm exec next dev        # http://localhost:3000 (or next free port)
pnpm run seed             # idempotent: services, branches, brands, products, settings
pnpm test                 # vitest unit tests
```

First visit to `/admin` prompts you to create the first admin user
(dev database already has one: admin@zamantyre.com — change this password).

## Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URI` | Postgres connection string (Neon in production) |
| `PAYLOAD_SECRET` | Payload auth secret — `openssl rand -hex 32` |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token for image uploads (prod only; local uses `/media`) |
| `RESEND_API_KEY` | Resend key for quote-form emails (unset = logs to console, form still works) |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, e.g. `https://zamantyre.com` |

## Deploying to Vercel

1. Create a **Neon** Postgres database → copy the connection string into `DATABASE_URI`.
2. Create a **Vercel Blob** store on the project → `BLOB_READ_WRITE_TOKEN`.
3. Create a **Resend** account, verify the `zamantyre.com` domain, create an API key → `RESEND_API_KEY`. Quote emails send from `quotes@zamantyre.com` to `info@zamantyre.com`.
4. Set `PAYLOAD_SECRET` and `NEXT_PUBLIC_SITE_URL`.
5. Push to the connected repo; Vercel builds with `next build`. Run the seed once against the production DB: `DATABASE_URI=... pnpm run seed`.
6. Open `https://<domain>/admin`, create the production admin user, change any content.

## Content guide for the shop admin

Log in at **zamantyre.com/admin**. Everything on the site is editable here:

- **Services** — titles, durations, price ranges, bullet points, FAQs. Order controls display order.
- **Products** — the tyre/rim cards on the Products page. Add real stock, mark bestsellers as *featured*.
- **Brands** — names + logos shown in the scrolling brand strip.
- **Branches** — addresses, Google Maps embed links, photos, and the long text on the branch pages.
- **Reviews** — paste real Google reviews (author, stars, quote). The reviews section stays hidden until at least one exists.
- **Settings** (left sidebar, "Globals") — phone number, WhatsApp number & pre-filled message, hours, social links, stats, and the Google rating (leave empty until you have a real one).

Every image upload asks for **alt text** — write a short description of the photo (helps Google).

## Launch checklist (content still needed from the shop)

- [ ] Real Google rating + review quotes → Reviews collection + Settings
- [ ] Real shop/branch photos → Branches photos + hero imagery
- [ ] Google Maps embed URLs for both branches → Branches → `mapEmbedUrl`
- [ ] Social media profile links → Settings → socials
- [ ] Resend domain verification for zamantyre.com

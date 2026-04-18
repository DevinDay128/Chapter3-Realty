# Chapter 3 Realty — chapter3realty.com

The production-ready Next.js codebase for Chapter 3 Realty's main SEO site. Built for Vercel deployment.

**What this site is:** the SEO and content engine for Chapter 3 Realty. Investor Hub, building analyses, submarket research, calculators, blog, and brand pages.

**What this site is NOT:** the IDX property search (that's CINC at a separate subdomain) and not the mortgage origination site (BrickWood Mortgage lives elsewhere).

---

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** with custom brand tokens (ivory/navy/brass palette, Fraunces serif + Inter sans)
- **Markdown blog** via `gray-matter` + `remark` — write posts as `.md` files in `content/blog/`
- **Dynamic sitemap + robots.txt** with AI crawlers explicitly allowed (GPTBot, PerplexityBot, ClaudeBot, etc.)
- **JSON-LD schema** on every page type (Organization, LocalBusiness, Article, FAQPage, WebApplication, Place, Residence, BreadcrumbList)
- **Edge API route** at `/api/lead` forwards form submissions to CINC webhook + optional email notification

---

## Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Copy env template
cp .env.example .env.local

# 3. Fill in env vars (see below — can run without for local dev)

# 4. Start dev server
npm run dev
```

Site runs at `http://localhost:3000`.

---

## Deploying to Vercel

### First-time deploy

1. Push this repo to GitHub (private is fine).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset will auto-detect as **Next.js**. Leave build command as default.
4. Add environment variables (see below) in the Vercel project settings.
5. Click **Deploy**. Vercel gives you a `*.vercel.app` URL immediately.

### Connecting `chapter3realty.com`

1. In Vercel → Project → Settings → Domains, add `chapter3realty.com` and `www.chapter3realty.com`.
2. Vercel will show you DNS records to add at your domain registrar (typically an `A` record + `CNAME` for `www`).
3. Point `apply.chapter3realty.com` and `search.chapter3realty.com` subdomains separately (to BrickWood apply flow and CINC respectively) via CNAME records per your existing plan.

### Environment variables (set on Vercel)

Required for the contact form to actually send leads somewhere:

- `CINC_WEBHOOK_URL` — CINC inbound lead webhook. Request from CINC support; alternative is a Zapier webhook that forwards to CINC.
- `LEAD_NOTIFICATION_EMAIL` — fallback email for lead alerts (`hello@chapter3realty.com`).

Optional (for email notifications via Resend/Postmark/SendGrid):

- `LEAD_EMAIL_SERVICE_URL` — e.g. `https://api.resend.com/emails`
- `LEAD_EMAIL_SERVICE_KEY` — API key

See `.env.example` for the full list.

---

## Where to Edit Content

### Brand basics (NAP, phone, socials, license numbers)
→ `lib/site-config.ts` — single source of truth. Change once, updates everywhere (header, footer, schema, contact page, legal pages).

### Submarket pages (North Myrtle Beach, Surfside, etc.)
→ `content/submarkets/data.ts` — edit the `submarkets` array. All 8 Grand Strand submarkets already scaffolded with thesis statements, typical investor profile, price ranges.

### Building analyses (Bay Watch, etc.)
→ `content/buildings/data.ts` — append new building objects to the `buildings` array. Bay Watch Resort is the seed entry; pattern scales to 80+ buildings. Each one gets its own `/invest/buildings/{slug}` page + schema.

### Blog posts
→ `content/blog/*.md` — standard markdown with frontmatter:

```markdown
---
title: "Post Title"
description: "One-sentence description for SEO and blog index."
category: "Market Updates"
date: "2026-04-17"
author: "Chapter 3 Realty"
---

Post body in standard Markdown. Supports GFM tables, lists, links, etc.
```

Categories supported: `Market Updates`, `Investor Guides`, `Buyer Guides`, `Seller Guides`, `Building Spotlights`, `STR Regulations`, `Financing`.

### STR regulations
→ `app/invest/str-regulations/page.tsx` — edit the `jurisdictions` array in that file as ordinances change.

### Calculators
→ `components/tools/dscr-calculator.tsx` is the working DSCR reference implementation. The other 6 calculators (`rent-estimator`, `str-roi`, `cap-rate`, `cash-on-cash`, `break-even`, `1031-timeline`) are scaffolded as "in development" placeholders. Build each one as a client component in `components/tools/`, then swap the placeholder import in `app/tools/{slug}/page.tsx`.

---

## Schema / SEO Coverage

Every page type has appropriate schema.org JSON-LD already wired up:

| Page type | Schema injected |
|---|---|
| Every page (sitewide) | Organization, RealEstateAgent (as LocalBusiness) |
| Blog posts | Article + BreadcrumbList |
| Submarket pages | Place + BreadcrumbList + FAQPage |
| Building pages | Residence + BreadcrumbList |
| Calculator pages | WebApplication + BreadcrumbList + FAQPage |
| Investor Hub, contact, etc. | BreadcrumbList + FAQPage where relevant |

Validate after deploy with [Google Rich Results Test](https://search.google.com/test/rich-results).

---

## Post-Deploy Checklist

- [ ] Set all env vars on Vercel (`CINC_WEBHOOK_URL` at minimum)
- [ ] Verify in Google Search Console; submit `https://chapter3realty.com/sitemap.xml`
- [ ] Verify in Bing Webmaster Tools; submit sitemap
- [ ] Test the contact form end-to-end (lead should land in CINC)
- [ ] Replace `XXX-XXXX` phone placeholder in `lib/site-config.ts`
- [ ] Fill in office street address and zip in `lib/site-config.ts` once lease is finalized
- [ ] Replace `[Last Name]` in founder name
- [ ] Replace SC brokerage license number `#TBD` in `lib/site-config.ts`
- [ ] Drop real logo files into `public/` (`logo.png` 512×512, `og-default.jpg` 1200×630, `favicon.ico`)
- [ ] Swap Google Maps placeholder on `/contact` with an actual embed once office is leased
- [ ] Add `GOOGLE_SITE_VERIFICATION` token to `app/layout.tsx` metadata.verification
- [ ] Add Google Analytics 4 (add `NEXT_PUBLIC_GA_ID` + a small GA component in `app/layout.tsx`)
- [ ] Run `npm run build` locally to confirm production build succeeds
- [ ] Test every form path after deploy — contact, valuation

---

## Scaling the Content Engine

**Immediate SEO priorities (first 90 days after launch):**

1. **10 building analyses** — start with highest-traffic oceanfront condos. Each page is a ranking candidate for `{building name} myrtle beach rental` searches.
2. **One market report per month** — fills the "monthly Myrtle Beach STR market report" content gap; citable by AI systems because of original data.
3. **2 blog posts per week** — alternate between investor content and buyer/seller content. Target long-tail question keywords.
4. **Submarket pages filled out with real stats** — currently the `stats` arrays have `"TBD"` placeholders. Fill these with actual median list prices, occupancy, nightly rates once AirROI data is flowing.

**Longer-term:**

- Build out remaining 6 calculators (use DSCR calculator as template)
- Expand building library to 80+
- Add a downloadable PDF version of the STR regulations guide (lead magnet)
- Add sub-neighborhood pages under each submarket (Cherry Grove, Ocean Drive, etc.)

---

## What's Intentionally NOT Here

Per the site blueprint:

- **IDX property listings** — live on your CINC site at `search.chapter3realty.com`. Duplicate content risk and page speed hit keep them off this site.
- **Mortgage origination forms** — BrickWood has its own site. The AfBA disclosure lives here; lead capture for loans does not.
- **Pop-ups that block mobile** — Google penalizes these.
- **Stock real estate photography** — use real photos of properties, team, office.

---

## Questions

Everything is heavily commented. Start with:

- `lib/site-config.ts` for brand constants
- `app/layout.tsx` for sitewide metadata
- `app/page.tsx` for homepage structure
- `app/invest/page.tsx` for the Investor Hub pattern
- `components/tools/dscr-calculator.tsx` for the calculator pattern

If it looks wrong, it's probably meant to be edited — most placeholders are marked `TBD` or `XXX`.

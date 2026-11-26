# Project Brief — Monoversal Hub Website

**Source of truth:** `/05_Marketing/website-planning/` documents 01–07  
**Assessment:** Next.js App Router at `/assessment` (integrated 25 Nov 2026)  
**Date updated:** 25 November 2026

## Goal (from Doc 01 v1.2)
A visitor who already has an audience and an offer can understand what Monoversal Hub does, learn enough to trust the studio’s way of thinking, see their own problem more clearly, and take one clear next step: **start the Assessment**.

## Primary CTA
- Language: **Start the assessment**
- Destination: `/assessment` (Next.js Assessment page)
- Result CTA: Talk through what this means → Calendly (confirm URL)

## Build status

### Stage 1 — Foundation
- [x] Design tokens (brand colours)
- [x] Header + mobile nav
- [x] Footer
- [x] Layout shell

### Stage 2 — Core pages
- [x] Home
- [x] How it works (`/how-it-works`)
- [x] About (`/about`)
- [x] FAQ (`/faq`)
- [x] **Assessment (Next.js)** (`/assessment` + `/assessment/result`)
- [x] Blog list placeholder (`/blog`)

### Stage 3 — Blog system
- [ ] MDX posts + 2–3 starter articles

### Stage 4 — Assessment & analytics
- [x] Next.js Assessment integrated (replaced static SurveyJS)
- [ ] Configure WEBHOOK_URL + WEBHOOK_SECRET
- [ ] Confirm Calendly / result CTA
- [ ] Run full flow test (mobile + desktop)
- [ ] GA4 on main site

### Stage 5 — Legal & polish
- [ ] Privacy + Terms pages

### Stage 6 — Launch readiness
- [ ] Final QA + push to GitHub / Vercel

## Stack
Next.js 15 · Tailwind · Vercel · GitHub · Next.js Assessment · Google Sheets (webhook)

## Docs
- `ASSESSMENT-INTEGRATION.md` — how the Assessment was integrated
- `SECTION-MAP.md` — homepage vs planning docs
- Planning set: `05_Marketing/website-planning/`

# Assessment Integration — Next.js version
**Date:** 25 November 2026

## Decision
The official Assessment is now the **Next.js** build (from `form1-assessment`), not the static SurveyJS `index.html`.

## What changed
- `/assessment` is a proper App Router route (`app/assessment/page.tsx`)
- `/assessment/result` shows the scored result
- `/api/lead` proxies submissions to the webhook (env vars)
- Static `public/assessment/` and the SurveyJS rewrite were removed
- Assessment uses its own dark layout (no main site header/footer)

## Source files in this project
```
app/assessment/page.tsx          ← flow
app/assessment/result/page.tsx   ← result + CTA
app/assessment/layout.tsx        ← dark shell
app/api/lead/route.ts            ← webhook proxy
components/assessment/           ← OptionTile, PrimaryButton, ProgressBar
lib/assessment/                  ← questions, scoring, storage, analytics
types/assessment.ts
```

## Env vars (Vercel / .env.local)
```
WEBHOOK_URL=     # Google Apps Script /exec URL (or other endpoint)
WEBHOOK_SECRET=  # shared secret
```

## Result CTA
Currently: **Talk through what this means** → `https://calendly.com/monoversalhub/discovery-call`

Confirm this is still the intended single next step after the Assessment.

## Still required before production
1. Set WEBHOOK_URL + WEBHOOK_SECRET
2. Confirm Calendly URL (or change CTA)
3. Run through the full flow on mobile + desktop
4. Optional: add Assessment to main nav (currently CTA button only)
5. GA4 measurement ID on the main site (assessment already calls gtag if present)

## Old assets (do not use for production)
- `artifacts/form1-diagnostic/` — SurveyJS single-file version (superseded)
- `artifacts/form1-assessment/` — source that was ported in; keep as reference
- `artifacts/mh-assessment/` — duplicate; safe to ignore

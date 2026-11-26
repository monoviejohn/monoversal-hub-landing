# Architecture Note — Form 1 Change
**Date:** 19 November 2026  
**Source:** Handoff Report – Form 1 Diagnostic (SurveyJS Rebuild)

## Decision
Form 1 is **no longer Tally**.  
It is a first-party, self-hosted diagnostic built with **SurveyJS Form Library** (MIT).

## Location
```
/home/workdir/artifacts/form1-diagnostic/
├── index.html      ← full form + scoring + result page
├── apps-script.gs  ← webhook → Google Sheet + email
└── README.md       ← deploy + 10 test cases
```

## Impact on this website
- Primary CTA language remains: **Start the assessment**
- Destination changes from `tally.so/r/lbGvA5` to the self-hosted diagnostic
- Until the diagnostic is deployed, site CTAs point to `/assessment` (placeholder route)
- After hosting `index.html` (e.g. under `/assessment` or a subdomain), update the CTA href once
- Zero-cost stack preserved: SurveyJS + Google Sheets + Gmail + Vercel

## Lifecycle (unchanged)
Form 1 (qualify) → scope review → proposal → MSA → deposit → Form 2 → build

## Status
- Form coded and ready for config + testing
- Still needs: webhook URL, secret, hosting, test-case run
- Website Stage 2 continues with `/assessment` as the internal CTA target

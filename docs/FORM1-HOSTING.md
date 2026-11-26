# Form 1 Hosting Status
**Date:** 19 November 2026

## What was done
- SurveyJS diagnostic copied to `public/assessment/index.html`
- Brand accent updated to Monoversal orange (#F04D23)
- Next.js rewrite: `/assessment` → `/assessment/index.html`
- Placeholder React page removed so the static form is served

## CTA
All “Start the assessment” buttons now hit `/assessment` and load the real Form 1 UI.

## Still required before production use of submissions
1. Deploy `form1-diagnostic/apps-script.gs` as a Google Apps Script Web App
2. Create / link a Google Sheet with tab **Form1 Raw**
3. Replace in `public/assessment/index.html`:
   - `WEBHOOK_URL`
   - `WEBHOOK_SECRET`
   - `DISCOVERY_CALL_URL` (optional)
   - `CHECKLIST_URL` (optional)
   - `FREE_RESOURCE_URL` (optional)
   - `WHATSAPP_NUMBER`
4. Run the 10 test cases from `form1-diagnostic/README.md`
5. Push site to GitHub → Vercel so `/assessment` is live

Until step 3–4 are done, the form UI works but webhook/email will fail.

# Assessment go-live checklist
**Date:** 25 November 2026  
**Stack:** Next.js Assessment at `/assessment` → `/api/lead` → Google Apps Script → Sheet

---

## 1. Google Sheet + Apps Script

1. Create a Google Sheet (e.g. “Monoversal Hub – Assessment Leads”).
2. Open **Extensions → Apps Script**.
3. Delete any default code. Paste the contents of:
   `scripts/assessment-webhook.gs`
4. Change this line to a long random secret (32+ characters):
   ```js
   const SECRET = "REPLACE_WITH_LONG_RANDOM_TOKEN";
   ```
5. Save the project.
6. **Deploy → New deployment**
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Authorize when prompted.
8. Copy the **Web app URL** (ends in `/exec`).

---

## 2. Vercel environment variables

In the Vercel project for `monoversal-hub-landing` (or whatever hosts monoversalhub.vercel.app):

| Name | Value |
|------|--------|
| `WEBHOOK_URL` | The `/exec` URL from step 1 |
| `WEBHOOK_SECRET` | The **same** string as `SECRET` in the Apps Script |

Then **redeploy** so the new env vars are available to `/api/lead`.

Locally (optional): copy `.env.example` to `.env.local` and fill the same two values for `npm run dev` testing.

---

## 3. Result page CTA (confirmed)

Current CTA on the result page:

- Label: **Talk through what this means →**
- URL: `https://calendly.com/monoversalhub/discovery-call`

**Status:** Confirmed as the single post-Assessment action for v1.  
Soft, conversation-first — matches education-first positioning. No package sell on the result screen.

If the Calendly event is missing or the URL is wrong, update:

`app/assessment/result/page.tsx` → `BOOKING_URL`

---

## 4. End-to-end test

1. Open `https://monoversalhub.vercel.app/assessment` (or local).
2. Complete every step with test answers. Use a real email you can check.
3. On the result page, confirm scores and diagnosis appear.
4. Check the Sheet tab **Assessment Raw** for a new row within a few seconds.
5. Click the result CTA and confirm Calendly opens.
6. Optional: submit again with the honeypot field filled (if testing API directly) — row should be skipped.

If the UI works but no Sheet row appears:

- Confirm env vars on the **production** deployment (not only Preview).
- Confirm Apps Script deployment is “Anyone” and the latest version is the active one.
- Check Vercel function logs for `/api/lead`.

---

## 5. Done when

- [ ] Sheet receives a real Assessment submission
- [ ] Name, answers, scores, and contact fields are readable
- [ ] Result CTA opens the correct Calendly event
- [ ] No “Form 1” language on the public site

After this, the Assessment is live for the funnel. Next: blog posts + social traffic to `/assessment`.

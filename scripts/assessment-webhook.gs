/**
 * Monoversal Hub – Assessment Webhook (Next.js payload)
 *
 * Deploy:
 * 1. script.google.com → New project
 * 2. Paste this file
 * 3. Set SECRET to a long random string (32+ chars)
 * 4. Create a Google Sheet, name a tab "Assessment Raw" (or let script create it)
 * 5. Bind script to that spreadsheet (Extensions → Apps Script from the Sheet, or copy project)
 * 6. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 7. Copy the /exec URL
 * 8. In Vercel → Project → Settings → Environment Variables:
 *    WEBHOOK_URL = that /exec URL
 *    WEBHOOK_SECRET = the same SECRET string
 * 9. Redeploy the site so env vars apply
 */

const SHEET_NAME = "Assessment Raw";
const SECRET = "REPLACE_WITH_LONG_RANDOM_TOKEN";

function sanitizeCell(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "number" || typeof value === "boolean") return value;
  var text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) {
    return "'" + text;
  }
  return text;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (data.token !== SECRET) {
      return jsonOut({ ok: false, error: "unauthorized" });
    }

    // Honeypot
    if (data.website && String(data.website).trim() !== "") {
      return jsonOut({ ok: true, skipped: "honeypot" });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "submitted_at",
        "name",
        "email",
        "phone",
        "consent",
        "business_type",
        "traffic_source",
        "conversion_path",
        "landing_place",
        "biggest_problem",
        "need_type",
        "verdict",
        "total",
        "offer",
        "traffic",
        "path",
        "assets",
        "weakest",
        "raw_json",
      ]);
    }

    const scores = data.scores || {};
    const safeData = Object.assign({}, data);
    delete safeData.token;

    sheet.appendRow([
      sanitizeCell(data.submitted_at || new Date().toISOString()),
      sanitizeCell(data.name || ""),
      sanitizeCell(data.email || ""),
      sanitizeCell(data.phone || ""),
      data.consent ? "Yes" : "No",
      sanitizeCell(data.business_type || ""),
      sanitizeCell(data.traffic_source || ""),
      sanitizeCell(data.conversion_path || ""),
      sanitizeCell(data.landing_place || ""),
      sanitizeCell(data.biggest_problem || ""),
      sanitizeCell(scores.need_type || ""),
      sanitizeCell(scores.verdict || ""),
      Number(scores.total) || 0,
      Number(scores.offer) || 0,
      Number(scores.traffic) || 0,
      Number(scores.path) || 0,
      Number(scores.assets) || 0,
      sanitizeCell(scores.weakest || ""),
      sanitizeCell(JSON.stringify(safeData)),
    ]);

    // Auto-promote consented leads with contact details into "01 Leads"
    const hasContact =
      (data.email && String(data.email).trim() !== "") ||
      (data.phone && String(data.phone).trim() !== "");
    if (data.consent === true && hasContact) {
      promoteToLeads(ss, data, scores);
    }

    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err.message || err) });
  }
}

function promoteToLeads(ss, data, scores) {
  const leadsSheet = ss.getSheetByName("01 Leads");
  if (!leadsSheet) return;

  const today = Utilities.formatDate(
    new Date(),
    ss.getSpreadsheetTimeZone() || "UTC",
    "yyyy-MM-dd"
  );

  const noteParts = [
    "Verdict: " + (scores.verdict || "") + " (" + (scores.total || 0) + "/100)",
    "Weakest: " + (scores.weakest || ""),
    "Problem: " + (data.biggest_problem || ""),
  ];
  if (data.phone && String(data.phone).trim() !== "") {
    noteParts.push("Phone/WhatsApp: " + String(data.phone).trim());
  }
  const notes = noteParts.join(" | ");

  // Find first empty row in Col D (Full Name) starting at row 4
  const maxRows = Math.max(leadsSheet.getLastRow(), 4);
  const nameCol = leadsSheet.getRange(4, 4, maxRows - 3, 1).getValues();
  let targetRow = maxRows + 1;
  for (let i = 0; i < nameCol.length; i++) {
    if (String(nameCol[i][0]).trim() === "") {
      targetRow = 4 + i;
      break;
    }
  }

  // Write B..O and Q so pre-filled formulas in Col A (Lead ID) and Col P (Days Since Contact) stay intact
  leadsSheet.getRange(targetRow, 2, 1, 14).setValues([
    [
      today,
      "Assessment",
      sanitizeCell(data.name || ""),
      sanitizeCell(data.business_type || ""),
      sanitizeCell(data.email || ""),
      "",
      sanitizeCell(scores.need_type || ""),
      "",
      sanitizeCell(data.conversion_path || ""),
      "N",
      "Discovery",
      "Review assessment & follow up",
      "Monovie",
      today,
    ],
  ]);
  leadsSheet.getRange(targetRow, 17).setValue(sanitizeCell(notes));
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

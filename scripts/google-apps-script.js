/**
 * Waleion Contact Leads + data-rights requests — Google Apps Script
 *
 * Setup:
 * 1. Create a Google Sheet.
 * 2. Extensions → Apps Script → paste this file → Save
 * 3. Set CONTACT_WEBHOOK_SECRET in Script Properties and the Worker to the same value.
 * 4. Set SPREADSHEET_ID in Script Properties to the ID from the destination Sheet URL.
 * 5. Deploy as a Web app, execute as the sheet owner, and grant web app access to Anyone.
 * 6. Set RESEND_API_KEY in Script Properties and run installEnquiryNotifications once.
 * 7. Copy the Web app URL into GOOGLE_APPS_SCRIPT_URL
 *
 * Tabs:
 *   Leads — project enquiries and meeting feedback
 *   DataRightsRequests — data-principal requests (not returned to the website)
 */

/* eslint-disable @typescript-eslint/no-unused-vars -- doPost/doGet are Apps Script entry points */

function authorised(data) {
  if (!data || typeof data.webhook_secret !== "string" || !data.webhook_secret) return false;
  const props = PropertiesService.getScriptProperties();
  return data.webhook_secret === props.getProperty("CONTACT_WEBHOOK_SECRET") ||
    data.webhook_secret === props.getProperty("CONTACT_WEBHOOK_SECRET_NEXT");
}

// Treat visitor-supplied spreadsheet values as text, including international phone numbers.
function safeCell(value) {
  return typeof value === "string" && /^\s*[=+@-]/.test(value) ? "'" + value : value;
}

function ensureHeaders(sheet, headers) {
  const allocated = sheet.getMaxColumns();
  if (allocated < headers.length) sheet.insertColumnsAfter(allocated, headers.length - allocated);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    return;
  }
  const lastColumn = Math.max(sheet.getLastColumn(), headers.length);
  const current = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  if (current.length < headers.length || current.some((cell, i) => headers[i] && cell !== headers[i])) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
}

function isNotificationId(value) {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function isMeetingId(id) {
  return typeof id === "string" && /^meeting-[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
}

function hasReceipt(sheet, id) {
  const last = sheet ? sheet.getLastRow() : 0;
  return last > 1 && !!sheet.getRange(2, MAIL_COLUMN, last - 1, 1)
    .createTextFinder(id).matchEntireCell(true).findNext();
}

function enquiryReceipt(query) {
  let saved = false;
  if (authorised(query) && (isNotificationId(query.id) || isMeetingId(query.id))) {
    const sheetId = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
    const sheet = SpreadsheetApp.openById(sheetId).getSheetByName("Leads");
    saved = hasReceipt(sheet, query.id);
  }
  return ContentService.createTextOutput(JSON.stringify(saved ? { ok: true, receipt: query.id } : { ok: false }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    const data = body?.meeting_feedback ?? body;

    if (data?.enquiry_receipt) return enquiryReceipt(data.enquiry_receipt);
    if (!authorised(data)) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const meeting = data.record_type === "meeting_feedback";
    if (meeting && (!isMeetingId(data.notification_id) || !Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5)) {
      throw new Error("Invalid meeting feedback");
    }
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      const sheetId = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
      const ss = SpreadsheetApp.openById(sheetId);
      const recordType = data.record_type || "enquiry";

      if (recordType === "data_rights") {
        const sheet =
          ss.getSheetByName("DataRightsRequests") ||
          ss.insertSheet("DataRightsRequests");
        ensureHeaders(sheet, [
          "Timestamp",
          "Name",
          "Email",
          "Request Type",
          "Details",
          "Page",
          "Consent Purpose",
          "Consent Status",
          "Consent Timestamp",
          "Notice Version",
          "Source Form",
        ]);
        sheet.appendRow([
          new Date(),
          data.name || "",
          data.email || "",
          data.request_type || "",
          data.details || "",
          data.page || "",
          data.consent_purpose || "",
          data.consent_status || "",
          data.consent_timestamp || "",
          data.notice_version || "",
          data.source_form || "",
        ].map(safeCell));
      } else {
        const sheet = ss.getSheetByName("Leads") || ss.insertSheet("Leads");
        if (meeting && hasReceipt(sheet, data.notification_id)) {
          return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
        }
        ensureHeaders(sheet, [
          "Timestamp",
          "Name",
          "Email",
          "Phone",
          "Company",
          "Message",
          "Source",
          "UTM Source",
          "UTM Medium",
          "UTM Campaign",
          "UTM Term",
          "UTM Content",
          "Page",
          "Referrer",
          "Consent Purpose",
          "Consent Status",
          "Consent Timestamp",
          "Notice Version",
          "Source Form",
          ...MAIL_COLUMNS, "Meeting rating", "Budget",
        ]);
        sheet.appendRow([
          new Date(),
          data.name || "",
          data.email || "",
          data.phone || "",
          data.company || "",
          data.message || "",
          meeting ? "Meeting Feedback" : data.source || "",
          data.utm_source || "",
          data.utm_medium || "",
          data.utm_campaign || "",
          data.utm_term || "",
          data.utm_content || "",
          data.page || "",
          data.referrer || "",
          data.consent_purpose || "",
          data.consent_status || "",
          data.consent_timestamp || "",
          data.notice_version || "",
          data.source_form || "",
          meeting || isNotificationId(data.notification_id) ? data.notification_id : Utilities.getUuid(), "pending", 0, "", "", "", "",
          meeting ? data.rating : "",
          meeting ? "" : (data.budget || ""),
        ].map(safeCell));
      }
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: "write_failed" })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: "waleion-contact" })
  ).setMimeType(ContentService.MimeType.JSON);
}

const MAIL_COLUMN = 20;
const MAIL_COLUMNS = [
  "Notification ID", "Notification status", "Send attempts", "First attempt",
  "Next attempt", "Resend email ID", "Notification detail",
];
const MAIL_FROM = "Waleion <enquiries@notify.waleion.com>";
const MAIL_TO = "hello.waleion@gmail.com";

function installEnquiryNotifications() {
  const properties = PropertiesService.getScriptProperties();
  if (!properties.getProperty("RESEND_API_KEY") || !properties.getProperty("SPREADSHEET_ID")) {
    throw new Error("Set RESEND_API_KEY and SPREADSHEET_ID in Script Properties.");
  }
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "sendPendingEnquiries")) {
    ScriptApp.newTrigger("sendPendingEnquiries").timeBased().everyMinutes(1).create();
  }
}

function escapeMailHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, c => entities[c]);
}

function enquiryEmail(row) {
  const [date, name, email, phone, company, message] = row;
  const meeting = row[6] === "Meeting Feedback" && Number.isInteger(row[26]);
  const title = meeting ? "Meeting feedback" : "Project enquiry";
  const messageLabel = meeting ? "Feedback" : "Message";
  const note = meeting && !message ? "No written feedback." : message;
  const rating = meeting ? row[26] + " / 5" : "";
  const received = Utilities.formatDate(new Date(date), "Asia/Kolkata", "EEE, d MMM yyyy · h:mm a") + " IST";
  const budget = meeting ? "" : row[27];
  // Retried historical notifications must retain their original payload and currency.
  const budgetLabel = String(budget || "").startsWith("$") ? "Budget (USD)" : "Budget";
  const fields = [["Name", name], ["Email", email], ["Company", company], ["Phone", phone], [budgetLabel, budget]].filter(([, value]) => value);
  // Use fixed label widths and an explicit left edge, even in table-based mail clients.
  const details = fields.map(([label, value]) => `
    <tr>
      <th class="muted" scope="row" align="left" valign="top" width="82" style="padding:6px 12px 6px 0;font-size:14px;line-height:22px;font-weight:400;color:#575249">${label}</th>
      <td class="ink" align="left" valign="top" style="padding:6px 0;font-size:15px;line-height:22px;color:#24231f;overflow-wrap:anywhere;word-break:break-word">${escapeMailHtml(value)}</td>
    </tr>`).join("");
  const canReply = /^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/.test(email);
  const replyLink = canReply ? `
    <tr><td align="center" style="padding-top:24px;text-align:center">
      <table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:0 auto"><tr>
        <td class="button-cell" align="center" bgcolor="#24231f" style="border-radius:10px;mso-padding-alt:12px 21px">
          <a class="button-link" href="mailto:${escapeMailHtml(encodeURIComponent(email).replace("%40", "@"))}" style="display:inline-block;padding:12px 21px;color:#fffefa;font-size:15px;line-height:20px;font-weight:600;text-decoration:none">${meeting ? "Reply to attendee" : "Reply to enquiry"}</a>
        </td>
      </tr></table>
    </td></tr>` : "";
  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light">
<style>
:root {color-scheme:only light;supported-color-schemes:light}
@media (prefers-color-scheme:dark) {
  .canvas {background-color:#f6f3ed !important}
  .paper {background-color:#fffefa !important}
  .banner {background-color:#f6eedf !important}
  .ink, .ink a {color:#24231f !important;-webkit-text-fill-color:#24231f !important}
  .muted {color:#575249 !important;-webkit-text-fill-color:#575249 !important}
  .button-cell {background-color:#24231f !important}
  .button-link {color:#fffefa !important;-webkit-text-fill-color:#fffefa !important}
}
[data-ogsc] .ink, [data-ogsc] .ink a {color:#24231f !important}
[data-ogsc] .muted {color:#575249 !important}
[data-ogsb] .canvas {background-color:#f6f3ed !important}
[data-ogsb] .paper {background-color:#fffefa !important}
[data-ogsb] .banner {background-color:#f6eedf !important}
[data-ogsb] .button-cell {background-color:#24231f !important}
[data-ogsc] .button-link {color:#fffefa !important}
@media screen and (max-width:480px) {
  .outer-pad {padding:12px 8px !important}
  .paper-pad {padding:24px 20px !important}
  .banner-pad {padding:13px 16px 17px !important}
}
</style></head>
<body class="canvas" style="margin:0;padding:0;background-color:#f6f3ed;color:#24231f;font-family:Arial,Helvetica,sans-serif;color-scheme:only light">
<table role="presentation" class="canvas" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f6f3ed"><tr>
<td class="outer-pad" align="center" style="padding:32px 12px">
<!--[if mso]><table role="presentation" width="580" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" class="paper" width="100%" cellpadding="0" cellspacing="0" bgcolor="#fffefa" style="max-width:580px;border:1px solid #dfd9cf;border-spacing:0;border-radius:16px">
<tr><td class="banner" align="center" bgcolor="#f6eedf" style="border-radius:15px 15px 0 0;font-family:Arial,Helvetica,sans-serif">
  <img src="https://waleion.com/brand/email/studio-post-v1.jpg" alt="Waleion" width="578" style="display:block;width:100%;max-width:578px;height:auto;border:0;border-radius:15px 15px 0 0;color:#24231f;font:bold 20px/32px Arial,Helvetica,sans-serif;text-align:center">
</td></tr>
<tr><td class="banner banner-pad" align="center" bgcolor="#f6eedf" style="padding:16px 20px 20px;text-align:center;border-bottom:1px solid #dfd9cf;font-family:Arial,Helvetica,sans-serif">
  <h1 class="ink" style="margin:0;font-size:22px;line-height:28px;letter-spacing:-0.5px;color:#24231f">${title}</h1>
  <p class="muted" style="margin:5px 0 0;font-size:14px;line-height:21px;color:#575249">${received}</p>
</td></tr>
<tr><td class="paper paper-pad" bgcolor="#fffefa" align="left" style="border-radius:0 0 15px 15px;padding:28px 36px 32px;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;table-layout:fixed;text-align:left">
${meeting ? `<tr><td class="ink" style="padding-bottom:16px;font-weight:600;color:#24231f">Rating &nbsp; ${rating}</td></tr>` : ""}
<tr><td align="left" style="padding:0">
  <h2 class="ink" style="margin:0 0 8px;font-size:16px;line-height:22px;font-weight:700;color:#24231f">${messageLabel}</h2>
  <p class="ink" style="margin:0;font-size:16px;line-height:25px;color:#24231f;overflow-wrap:anywhere;word-break:break-word">${escapeMailHtml(note).replace(/\r\n?|\n/g, "<br>")}</p>
</td></tr>
${fields.length ? `<tr><td style="padding:22px 0 0">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="left" style="border-top:1px solid #dfd9cf;padding-top:20px">
    <h2 class="ink" style="margin:0 0 8px;font-size:16px;line-height:22px;font-weight:700;color:#24231f">Contact details</h2>
    <table width="100%" cellpadding="0" cellspacing="0" style="width:100%;table-layout:fixed;text-align:left">${details}</table>
  </td></tr></table>
</td></tr>` : ""}
${replyLink}
</table></td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
  return {
    from: MAIL_FROM, to: [MAIL_TO],
    ...(canReply ? { reply_to: email } : {}),
    subject: (meeting ? "Waleion meeting feedback · " + rating + (name ? " from " : "") : "New Waleion enquiry from ") + String(name).replace(/[\r\n\t]+/g, " ").trim(),
    html, text: ["Waleion", title, received, ...(meeting ? ["Rating: " + rating] : []), "", messageLabel, note, ...(fields.length ? ["", "Contact details"] : []),
      ...fields.map(([label, value]) => label + ": " + value)].join("\n"),
  };
}

function submitNotification(job, key) {
  try {
    const response = UrlFetchApp.fetch("https://api.resend.com/emails", {
      method: "post", contentType: "application/json", followRedirects: false, muteHttpExceptions: true,
      headers: { Authorization: "Bearer " + key, "Idempotency-Key": "enquiry/" + job.id },
      payload: JSON.stringify(enquiryEmail(job.row)),
    });
    const status = response.getResponseCode();
    if (status >= 200 && status < 300) {
      const body = JSON.parse(response.getContentText());
      if (typeof body.id === "string" && body.id) return { state: "accepted", providerId: body.id };
      return { state: "retry", detail: "Missing provider receipt" };
    }
    const retryable = status === 408 || status === 409 || status === 429 || status >= 500;
    return { state: retryable ? "retry" : "needs review", detail: "Resend HTTP " + status };
  } catch {
    return { state: "retry", detail: "Resend response unavailable" };
  }
}

function claimNotificationJobs(sheet) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(2000)) return [];
  try {
    const last = sheet.getLastRow();
    if (last < 2) return [];
    const records = sheet.getRange(2, MAIL_COLUMN, last - 1, 5).getValues();
    const now = Date.now();
    const jobs = [];
    for (let i = 0; i < records.length && jobs.length < 5; i++) {
      const [id, state, count, first, next] = records[i];
      if (!id || !["pending", "retry", "sending"].includes(state) || Number(next) > now) continue;
      const rowNumber = i + 2;
      if (Number(count) >= 10 || (first && now - Number(first) > 23 * 3600000)) {
        sheet.getRange(rowNumber, MAIL_COLUMN + 1).setValue("needs review");
        continue;
      }
      const attempt = Number(count) + 1;
      // A lease allows recovery if execution stops between sending and saving the receipt.
      sheet.getRange(rowNumber, MAIL_COLUMN + 1, 1, 4).setValues([
        ["sending", attempt, first || new Date(now), new Date(now + 8 * 60000)],
      ]);
      jobs.push({ id, attempt, rowNumber, row: sheet.getRange(rowNumber, 1, 1, Math.min(sheet.getLastColumn(), 28)).getValues()[0] });
    }
    SpreadsheetApp.flush();
    return jobs;
  } finally {
    lock.releaseLock();
  }
}

function saveNotificationResult(sheet, job, result) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    let row = job.rowNumber;
    if (sheet.getRange(row, MAIL_COLUMN).getValue() !== job.id) {
      const match = sheet.getRange(2, MAIL_COLUMN, sheet.getLastRow() - 1, 1)
        .createTextFinder(job.id).matchEntireCell(true).findNext();
      if (!match) return;
      row = match.getRow();
    }
    const range = sheet.getRange(row, MAIL_COLUMN + 1, 1, 6);
    const [state, attempt, first] = range.getValues()[0];
    if (state !== "sending" || attempt !== job.attempt) return;
    const next = result.state === "retry" ? new Date(Date.now() + Math.min(60, 2 ** (attempt - 1)) * 60000) : "";
    range.setValues([[result.state, attempt, first, next, result.providerId || "", result.detail || ""]]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function sendPendingEnquiries() {
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty("RESEND_API_KEY");
  if (!key) throw new Error("Missing RESEND_API_KEY in Script Properties.");
  const sheet = SpreadsheetApp.openById(props.getProperty("SPREADSHEET_ID")).getSheetByName("Leads");
  if (!sheet) return;
  for (const job of claimNotificationJobs(sheet)) {
    saveNotificationResult(sheet, job, submitNotification(job, key));
  }
}

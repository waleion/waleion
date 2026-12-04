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
 *   Leads — project enquiries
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

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");

    if (!authorised(data)) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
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
          ...MAIL_COLUMNS,
        ]);
        sheet.appendRow([
          new Date(),
          data.name || "",
          data.email || "",
          data.phone || "",
          data.company || "",
          data.message || "",
          data.source || "",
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
          Utilities.getUuid(), "pending", 0, "", "", "", "",
        ].map(safeCell));
      }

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
  const received = Utilities.formatDate(new Date(date), "Asia/Kolkata", "dd MMM yyyy, h:mm a") + " IST";
  const fields = [["Name", name], ["Email", email], ["Company", company], ["Phone", phone]].filter(([, value]) => value);
  const details = fields.map(([label, value]) =>
    '<tr><th align="left" valign="top" style="width:76px;padding:5px 12px 5px 0;color:#625e57;font-size:14px;font-weight:400">' + label +
    '</th><td style="padding:5px 0;font-size:15px;word-break:break-word">' + escapeMailHtml(value) + '</td></tr>'
  ).join("");
  // A Reply-To is a single mailbox. Never treat visitor input as a list of addresses.
  const canReply = /^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/.test(email);
  const html = '<!doctype html><html lang="en"><body style="margin:0;background:#f5f3ee;color:#1d1b18;font:16px/1.55 Arial,Helvetica,sans-serif">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 12px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffefa;border:1px solid #e1ddd4;border-radius:16px"><tr><td style="padding:30px 28px">' +
    '<p style="margin:0 0 27px;font-size:20px;font-weight:700;letter-spacing:-1px">Waleion</p>' +
    '<h1 style="margin:0;font-size:27px;line-height:1.2;letter-spacing:-1px">New project enquiry</h1>' +
    '<p style="margin:7px 0 25px;color:#625e57;font-size:13px">' + received + '</p>' +
    '<h2 style="margin:0 0 8px;font-size:16px">Message</h2>' +
    '<p style="margin:0 0 25px;overflow-wrap:anywhere;word-break:break-word">' + escapeMailHtml(message).replace(/\r\n?|\n/g, "<br>") + '</p>' +
    '<h2 style="margin:0;padding-top:20px;border-top:1px solid #e1ddd4;font-size:16px">Contact details</h2>' +
    '<table cellpadding="0" cellspacing="0" style="width:100%;margin:8px 0 0;text-align:left">' + details + '</table>' +
    (canReply ? '<p style="margin:23px 0 0"><a href="mailto:' + escapeMailHtml(encodeURIComponent(email).replace("%40","@")) + '" style="display:inline-block;background:#201e1b;color:#fff;padding:10px 18px;border-radius:22px;text-decoration:none;font-size:14px;font-weight:bold">Reply to enquiry</a></p>' : '') +
    '</td></tr></table><p style="color:#625e57;font-size:12px;margin:16px 0 0">Waleion website contact form</p></td></tr></table></body></html>';
  return {
    from: MAIL_FROM, to: [MAIL_TO],
    ...(canReply ? { reply_to: email } : {}),
    subject: "New Waleion enquiry from " + String(name).replace(/[\r\n\t]+/g, " ").trim(),
    html, text: ["Waleion", "New project enquiry", received, "", "Message", message, "", "Contact details",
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
      jobs.push({ id, attempt, rowNumber, row: sheet.getRange(rowNumber, 1, 1, 6).getValues()[0] });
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

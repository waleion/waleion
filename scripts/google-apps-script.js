/**
 * Waleion Contact Leads + data-rights requests — Google Apps Script
 *
 * Setup:
 * 1. Create a Google Sheet.
 * 2. Extensions → Apps Script → paste this file → Save
 * 3. Set CONTACT_WEBHOOK_SECRET in Script Properties and the Worker to the same value.
 * 4. Set SPREADSHEET_ID in Script Properties to the ID from the destination Sheet URL.
 * 5. Deploy as a Web app, execute as the sheet owner, and grant web app access to Anyone.
 * 6. Copy the Web app URL into GOOGLE_APPS_SCRIPT_URL
 *
 * Tabs:
 *   Leads — project enquiries
 *   DataRightsRequests — data-principal requests (not returned to the website)
 */

/* eslint-disable @typescript-eslint/no-unused-vars -- doPost/doGet are Apps Script entry points */

function authorised(data) {
  const expected = PropertiesService.getScriptProperties().getProperty(
    "CONTACT_WEBHOOK_SECRET"
  );
  if (!expected) {
    return false;
  }
  return data && data.webhook_secret === expected;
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

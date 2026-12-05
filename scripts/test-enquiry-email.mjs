import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";

const program = readFileSync(new URL("./google-apps-script.js", import.meta.url), "utf8");
const lead = { record_type: "enquiry", name: "Asha & Co", email: "test@example.com",
  company: "Example Studio", phone: "+919876543210", budget: "₹75,000 - ₹1,00,000",
  message: "A new project\n<script>example</script>", webhook_secret: "fixture" };

function fixture(responses = []) {
  const requests = [];
  const tables = new Map();
  let sequence = 0;
  function newSheet(name) {
    const cells = [];
    let allocated = 26;
    const sheet = {
      getMaxColumns: () => allocated, insertColumnsAfter: (_, count) => { allocated += count; },
      cells, getLastRow: () => cells.length, getLastColumn: () => cells[0]?.length || 0,
      appendRow: values => cells.push([...values]),
      getRange(row, col, height = 1, width = 1) {
        const range = {
          getValues: () => Array.from({ length: height }, (_, r) =>
            Array.from({ length: width }, (_, c) => cells[row + r - 1]?.[col + c - 1] ?? "")),
          setValues(values) {
            values.forEach((line, r) => line.forEach((v, c) => { cells[row + r - 1][col + c - 1] = v; }));
          },
          createTextFinder: id => ({ matchEntireCell: () => ({
            findNext: () => range.getValues().find(([value]) => value === id),
          }) }),
          getValue: () => range.getValues()[0][0],
          setValue: v => range.setValues([[v]]),
        };
        return range;
      },
    };
    tables.set(name, sheet);
    return sheet;
  }
  const db = { getSheetByName: name => tables.get(name), insertSheet: newSheet };
  const api = vm.createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: name =>
      ({ CONTACT_WEBHOOK_SECRET: "fixture", SPREADSHEET_ID: "sheet", RESEND_API_KEY: "local-test" })[name] }) },
    SpreadsheetApp: { openById: () => db, flush() {} },
    LockService: { getScriptLock: () => ({ tryLock: () => true, waitLock() {}, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: value => ({ setMimeType: () => JSON.parse(value) }) },
    Utilities: { getUuid: () => "fixture-" + ++sequence, formatDate: (date, timeZone, pattern) => {
      assert.equal(timeZone, "Asia/Kolkata");
      assert.equal(pattern, "EEE, d MMM yyyy · h:mm a");
      return new Intl.DateTimeFormat("en-IN", {
        timeZone, weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
      }).format(date);
    } },
    UrlFetchApp: { fetch(url, opts) {
      assert.equal(url, "https://api.resend.com/emails");
      assert.equal(opts.followRedirects, false);
      assert.equal(opts.headers.Authorization, "Bearer local-test");
      requests.push(opts);
      const reply = responses.shift();
      if (!reply) throw new Error("network failure");
      return { getResponseCode: () => reply[0], getContentText: () => JSON.stringify(reply[1]) };
    } },
  });
  vm.runInContext(program, api);
  return { api, tables, requests, post: data => api.doPost({ postData: { contents: JSON.stringify(data) } }) };
}

test("a new saved lead generates one internal HTML and text email with a reply address", () => {
  const f = fixture([[200, { id: "resend-test-receipt" }]]);
  assert.equal(f.post(lead).ok, true);
  const rows = f.tables.get("Leads").cells;
  assert.equal(rows[1][20], "pending");
  f.api.sendPendingEnquiries();
  f.api.sendPendingEnquiries();
  assert.equal(f.requests.length, 1);
  const msg = JSON.parse(f.requests[0].payload);
  assert.deepEqual(msg.to, ["hello.waleion@gmail.com"]);
  assert.equal(msg.from, "Waleion <enquiries@notify.waleion.com>");
  assert.equal(msg.reply_to, lead.email);
  assert.ok(msg.html.includes("Asha &amp; Co") && msg.html.includes("&lt;script&gt;") && !msg.html.includes("<script>"));
  assert.equal(rows[0][27], "Budget");
  assert.equal(rows[1][27], lead.budget);
  for (const value of [lead.company, lead.phone, lead.budget, "Budget"]) {
    assert.ok(msg.html.includes(value) && msg.text.includes(value));
  }
  assert.ok(!msg.text.includes("USD") && !msg.html.includes("USD"));
  assert.ok(msg.text.includes(lead.message));
  assert.equal(rows[1][20], "accepted");
  assert.equal(rows[1][24], "resend-test-receipt");
});

test("the illustrated header includes the submission date in India even with images blocked", () => {
  const f = fixture();
  f.post(lead);
  const row = [...f.tables.get("Leads").cells[1]];
  row[0] = "2026-12-04T19:02:00Z";
  const msg = f.api.enquiryEmail(row);
  const received = msg.text.split("\n")[2];
  assert.match(received, /Sat.*5 Dec,? 2026.*12:32.*IST/i);
  assert.ok(msg.html.includes(received));
  assert.match(msg.html, /name="color-scheme" content="light only"/);
  assert.match(msg.html, /<img[^>]+studio-post-v1\.jpg[^>]+alt="Waleion"/);
  assert.ok(readFileSync(new URL("../public/brand/email/studio-post-v1.jpg", import.meta.url)).length > 0);
});

test("international enquiries preserve the dollar range in the sheet and both email formats", () => {
  const f = fixture([[200, { id: "usd" }]]);
  f.post({ ...lead, phone: "+12025550147", budget: "$0 - $500" });
  assert.equal(f.tables.get("Leads").cells[1][27], "$0 - $500");
  f.api.sendPendingEnquiries();
  const msg = JSON.parse(f.requests[0].payload);
  assert.ok(msg.text.includes("Budget (USD): $0 - $500"));
  assert.ok(msg.html.includes("Budget (USD)") && msg.html.includes("$0 - $500"));
});

test("updating the budget header preserves existing dollar amounts and queued email labels", () => {
  const f = fixture([[200, { id: "old" }], [200, { id: "new" }]]);
  f.post({ ...lead, budget: "$500 - $1000" });
  const rows = f.tables.get("Leads").cells;
  rows[0][27] = "Project budget (USD)";
  f.post(lead);
  assert.equal(rows[0][27], "Budget");
  assert.equal(rows[1][27], "$500 - $1000");
  f.api.sendPendingEnquiries();
  assert.ok(JSON.parse(f.requests[0].payload).text.includes("Budget (USD): $500 - $1000"));
  assert.ok(JSON.parse(f.requests[1].payload).text.includes("Budget: " + lead.budget));
});

test("temporary failures retry with the same key and payload; permanent rejection is visible", () => {
  const f = fixture([[429, {}], [200, { id: "retry-receipt" }], [403, {}]]);
  f.post(lead);
  const row = f.tables.get("Leads").cells[1];
  f.api.sendPendingEnquiries();
  assert.equal(row[20], "retry");
  f.api.sendPendingEnquiries();
  assert.equal(f.requests.length, 1);
  row[23] = 0;
  f.api.sendPendingEnquiries();
  assert.equal(row[20], "accepted");
  assert.equal(f.requests[0].headers["Idempotency-Key"], f.requests[1].headers["Idempotency-Key"]);
  assert.equal(f.requests[0].payload, f.requests[1].payload);
  f.post(lead);
  f.api.sendPendingEnquiries();
  assert.equal(f.tables.get("Leads").cells[2][20], "needs review");
});

test("old rows, unauthenticated writes and privacy requests produce no notification", () => {
  const f = fixture();
  assert.equal(f.post({ ...lead, webhook_secret: "wrong" }).ok, false);
  assert.equal(f.post({ ...lead, record_type: "data_rights", request_type: "access" }).ok, true);
  f.post(lead);
  const sheet = f.tables.get("Leads");
  sheet.cells[1] = sheet.cells[1].slice(0, 19);
  sheet.cells[0] = sheet.cells[0].slice(0, 19);
  f.api.sendPendingEnquiries();
  assert.equal(f.requests.length, 0);
  f.post(lead);
  assert.equal(sheet.cells[0][19], "Notification ID");
  assert.equal(sheet.cells[1].length, 19);
  assert.equal(sheet.cells[2][20], "pending");
});

test("an interrupted attempt is recoverable inside the idempotency window", () => {
  const f = fixture();
  f.post(lead);
  const row = f.tables.get("Leads").cells[1];
  const job = f.api.claimNotificationJobs(f.tables.get("Leads"))[0];
  f.api.sendPendingEnquiries();
  assert.equal(f.requests.length, 0);
  row[23] = 0;
  f.api.sendPendingEnquiries();
  assert.equal(f.requests[0].headers["Idempotency-Key"], "enquiry/" + job.id);
  row[22] = new Date(Date.now() - 86400000);
  row[23] = 0;
  f.api.sendPendingEnquiries();
  assert.equal(row[20], "needs review");
  assert.equal(f.requests.length, 1);
});

test("receipt checks confirm only a matching saved lead and never write a new row", () => {
  const f = fixture();
  const id = "23055b27-5555-4b12-af08-82335e5513ba";
  const check = (value, secret = "fixture") => f.post({ enquiry_receipt: { id: value, webhook_secret: secret } });
  assert.equal(check(id).ok, false);
  assert.equal(f.tables.size, 0);
  assert.equal(f.post({ ...lead, notification_id: id }).ok, true);
  assert.equal(check(id).receipt, id);
  assert.equal(check(id, "wrong").ok, false);
  assert.equal(check(id.replace("2305", "2306")).ok, false);
  assert.equal(f.tables.get("Leads").cells.length, 2);
});

test("meeting feedback saves one labeled lead and sends one rated email across retries", () => {
  const f = fixture([[200, { id: "meeting-delivery" }]]);
  const data = { ...lead, record_type: "meeting_feedback", notification_id: "meeting-33055b27-5555-4b12-af08-82335e5513ba", rating: 4 };
  const submit = fields => f.post({ meeting_feedback: { ...data, ...fields } });
  assert.equal(submit({ rating: 6 }).ok, false);
  assert.equal(submit({ notification_id: "bad" }).ok, false);
  assert.equal(submit({ webhook_secret: "bad" }).ok, false);
  assert.equal(submit({}).ok, true);
  assert.equal(submit({}).ok, true);
  const rows = f.tables.get("Leads").cells;
  assert.equal(rows.length, 2);
  assert.equal(rows[1][6], "Meeting Feedback");
  assert.equal(rows[1][26], 4);
  assert.equal(rows[1][27], "");
  assert.equal(f.post({ enquiry_receipt: { id: data.notification_id, webhook_secret: "fixture" } }).ok, true);
  f.api.sendPendingEnquiries();
  assert.equal(submit({}).ok, true);
  f.api.sendPendingEnquiries();
  assert.equal(f.requests.length, 1);
  const msg = JSON.parse(f.requests[0].payload);
  assert.equal(msg.reply_to, data.email);
  assert.ok(!msg.html.includes(">Budget<") && !msg.text.includes("Budget:"));
  assert.match(msg.subject, /meeting feedback · 4 \/ 5/);
  assert.ok(msg.html.includes("4 / 5") && msg.html.includes("Asha &amp; Co") && msg.html.includes("&lt;script&gt;"));
  assert.ok(msg.text.includes(lead.message));
});

test("anonymous rating-only submissions need no attendee data or comment", () => {
  const f = fixture([[200, { id: "anonymous-delivery" }]]);
  assert.equal(f.post({ meeting_feedback: { record_type: "meeting_feedback", rating: 5,
    notification_id: "meeting-43055b27-5555-4b12-af08-82335e5513ba", webhook_secret: "fixture" } }).ok, true);
  f.api.sendPendingEnquiries();
  const msg = JSON.parse(f.requests[0].payload);
  assert.equal(msg.reply_to, undefined);
  assert.ok(msg.text.includes("Rating: 5 / 5") && msg.text.includes("No written feedback."));
  assert.ok(!msg.html.includes("mailto:") && !msg.html.includes(">Contact details</h2>"));
});

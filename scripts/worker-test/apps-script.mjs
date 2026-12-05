const savedReceipts = new Set();
const appsScriptFixture = {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.origin === "https://script.googleusercontent.com" && request.method === "GET") {
      return Response.json({ ok: url.searchParams.get("result") === "saved" });
    }
    if (request.method !== "POST" || request.url !== "https://script.google.com/macros/s/test/exec") {
      throw new Error("Unexpected outbound request");
    }
    const data = await request.json();
    if (data.meeting_feedback) {
      const entry = data.meeting_feedback;
      if (entry.webhook_secret !== "local-fixture" || entry.source !== "Meeting Feedback" || entry.rating !== 5 ||
        !entry.notification_id.startsWith("meeting-") || !entry.consent_timestamp) return Response.json({ ok: false });
      savedReceipts.add(entry.notification_id);
      return Response.json({ ok: true });
    }
    if (data.enquiry_receipt) {
      const { id, webhook_secret } = data.enquiry_receipt;
      return Response.json({ ok: webhook_secret === "local-fixture" && savedReceipts.has(id), receipt: id });
    }
    if (data.webhook_secret !== "local-fixture" || !data.consent_timestamp || !data.notice_version) {
      throw new Error("Missing webhook authentication or consent record");
    }
    if (data.record_type === "enquiry") {
      const expectedBudget = { "+919876543210": "₹35,000 - ₹50,000", "+12025550147": "$500 - $1,000" }[data.phone];
      if (!expectedBudget || data.budget !== expectedBudget || data.company !== "Example Studio") {
        throw new Error("Incomplete project enquiry");
      }
    }
    if (data.name === "Lost confirmation") {
      savedReceipts.add(data.notification_id);
      return new Response("Gateway timed out", { status: 504 });
    }
    if (data.name === "Invalid response") return new Response("Sign in to continue");
    const result = data.name === "Reject" ? "rejected" : "saved";
    return Response.redirect("https://script.googleusercontent.com/macros/echo?result=" + result, 302);
  },
};

export default appsScriptFixture;

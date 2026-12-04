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
    if (data.enquiry_receipt) {
      const { id, webhook_secret } = data.enquiry_receipt;
      return Response.json({ ok: webhook_secret === "local-fixture" && savedReceipts.has(id), receipt: id });
    }
    if (data.webhook_secret !== "local-fixture" || !data.consent_timestamp || !data.notice_version) {
      throw new Error("Missing webhook authentication or consent record");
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

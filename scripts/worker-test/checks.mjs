import { checkWorker } from "./check-worker.mjs";

const origin = "https://waleion.com";
const contact = { name: "Test", email: "studio@example.test", company: "Example Studio", phone: "+12025550147", budget: "₹35,000 - ₹50,000", message: "Example software enquiry", consent_enquiry: "on" };
const rights = { name: "Test", email: "studio@example.test", details: "Review my information", request_type: "access", consent_request: "on" };

const runtimeChecks = {
  async test(_controller, env) {
    const send = (path, init) => {
      if (/^\/(og|images|icons|brand|_next\/static)\/|^\/favicon\.(ico|svg|png)$/.test(path)) {
        return env.ASSETS.fetch(origin + path, init);
      }
      return env.APP.fetch(origin + path, { ...init, headers: { host: "waleion.com" } });
    };
    console.log(await checkWorker(send));
    const sitemap = await (await send("/sitemap.xml")).text();
    const mobilePaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
    mobilePaths.push("/thank-you", "/meeting-thank-you", "/missing-page");
    const mobileAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile Safari/604.1";
    for (const path of mobilePaths) {
      const page = await env.APP.fetch(origin + path, { headers: { host: "waleion.com", "user-agent": mobileAgent } });
      const html = await page.text();
      if (page.status !== (path === "/missing-page" ? 404 : 200) || !html.includes("width=device-width")) throw new Error("Mobile response failed " + path);
    }
    const alternate = await env.APP.fetch("https://www.waleion.com/work?probe=1", { headers: { host: "www.waleion.com" }, redirect: "manual" });
    if (alternate.status !== 308 || alternate.headers.get("location") !== origin + "/work?probe=1") throw new Error("Incorrect host redirect");
    const preview = await env.APP.fetch("http://localhost:8787/work", { headers: { host: "localhost:8787" } });
    if (!preview.headers.get("x-robots-tag")?.includes("noindex")) throw new Error("Local preview missing noindex");
    await preview.body?.cancel();

    let ip = 0;
    async function post(path, fields, expected, { binding = env.APP, from = origin, address } = {}) {
      const response = await binding.fetch(origin + path, {
        method: "POST", redirect: "manual", body: new URLSearchParams(fields).toString(),
        headers: { host: "waleion.com", origin: from, "Content-Type": "application/x-www-form-urlencoded",
          "CF-Connecting-IP": address ?? "192.0.2." + ++ip },
      });
      if (response.status !== 303 || new URL(response.headers.get("location"), origin).href !== origin + expected) {
        throw new Error(path + " returned " + response.status + " " + response.headers.get("location") + ", expected " + expected);
      }
      await response.body?.cancel();
    }
    const feedback = { rating: "5", submission_id: "6a055b27-5555-4b12-af08-82335e5513ba" };
    async function checkFeedback(fields, status, from = origin, binding = env.APP) {
      const res = await binding.fetch(origin + "/api/meeting-feedback", { method: "POST",
        headers: { host: "waleion.com", origin: from, "CF-Connecting-IP": "192.0.2." + ++ip },
        body: new URLSearchParams(fields),
      });
      const body = await res.json();
      if (res.status !== status || body.ok !== (status === 200)) throw new Error("Meeting feedback HTTP " + res.status + ", expected " + status);
    }
    await checkFeedback(feedback, 200);
    await checkFeedback({ ...feedback, feedback: "Useful discussion.", name: "Test", email: "test@example.com" }, 200);
    await checkFeedback({ ...feedback, rating: "0" }, 422);
    await checkFeedback({ ...feedback, rating: "4.5" }, 422);
    await checkFeedback({ ...feedback, feedback: "x".repeat(1001) }, 422);
    await checkFeedback({ ...feedback, email: "invalid" }, 422);
    await checkFeedback({ ...feedback, submission_id: "invalid" }, 422);
    await checkFeedback(feedback, 403, "https://other.example");
    await checkFeedback(feedback, 503, origin, env.UNCONFIGURED);
    const enquiry = "/api/contact";
    const dataRights = "/api/data-rights";
    await post(enquiry, contact, "/thank-you");
    await post(enquiry, { ...contact, name: "Lost confirmation" }, "/thank-you");
    await post(enquiry, { ...contact, name: "Reject" }, "/contact?error=submit");
    await post(enquiry, { ...contact, name: "Invalid response" }, "/contact?error=submit");
    await post(enquiry, { ...contact, email: "invalid" }, "/contact?error=email");
    await post(enquiry, { ...contact, message: "x".repeat(1001) }, "/contact?error=message");
    await post(enquiry, { ...contact, company: " " }, "/contact?error=missing");
    await post(enquiry, { ...contact, phone: "" }, "/contact?error=phone");
    await post(enquiry, { ...contact, budget: "" }, "/contact?error=budget");
    await post(enquiry, { ...contact, budget: "$500 - $1000" }, "/contact?error=budget");
    await post(enquiry, { ...contact, budget: "anything" }, "/contact?error=budget");
    await post(enquiry, { ...contact, phone: "123" }, "/contact?error=phone");
    await post(enquiry, { ...contact, consent_enquiry: "" }, "/contact?error=consent");
    await post(enquiry, { ...contact, website: "bot" }, "/thank-you");
    await post(enquiry, contact, "/contact?error=submit", { from: "https://other.example" });
    await post(enquiry, contact, "/contact?error=config", { binding: env.UNCONFIGURED });
    await post(dataRights, rights, "/privacy/data-rights?sent=1");
    await post(dataRights, { ...rights, request_type: "unknown" }, "/privacy/data-rights?error=type");
    await post(dataRights, { ...rights, name: "Reject" }, "/privacy/data-rights?error=submit");
    await post(dataRights, { ...rights, website: "bot" }, "/privacy/data-rights?sent=1");
    await post(dataRights, { ...rights, consent_request: "" }, "/privacy/data-rights?error=consent");
    for (let count = 0; count < 6; count++) {
      await post(enquiry, { ...contact, email: "invalid" }, count === 5 ? "/contact?error=rate" : "/contact?error=email", { address: "192.0.2.200" });
    }
    console.log(`${mobilePaths.length} mobile responses, host rules, enquiry and data-rights checks passed`);
  },
};

export default runtimeChecks;

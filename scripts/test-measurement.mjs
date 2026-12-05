import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
import ts from "typescript";

const site = "https://waleion.com";
const paths = ["/", "/contact", "/services/web-development", "/thank-you"];
const modules = Object.fromEntries([
  ["@/constants/site", "src/constants/site.ts"],
  ["@/constants/measurement", "src/constants/measurement.ts"],
  ["analytics", "src/components/privacy/analytics.ts"],
].map(([name, path]) => [name, ts.transpileModule(readFileSync(path, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText]));

function visitor({ origin = site, preview = false } = {}) {
  const accepted = "waleion_cookie_consent=accepted";
  const scripts = [], cache = {}, store = new Map();
  let reloads = 0;
  class Element {
    constructor(href) { this.href = href; }
    closest(selector) { return selector === "a[href]" ? this : null; }
  }
  class Details extends Element { open = true; }
  const document = { cookie: accepted, title: "Waleion", referrer: "https://www.google.com/search?q=test",
    createElement: () => ({}), head: { append: script => scripts.push(script) } };
  let cookieJar = accepted;
  Object.defineProperty(document, "cookie", {
    get: () => cookieJar,
    set(value) {
      if (value.includes("Max-Age=0")) {
        const key = value.split("=")[0] + "=";
        cookieJar = cookieJar.split("; ").filter(cookie => !cookie.startsWith(key)).join("; ");
      } else cookieJar = value;
    },
  });
  const window = {};
  const runtime = vm.createContext({ document, window, URL, Element, HTMLDetailsElement: Details,
    sessionStorage: { getItem: k => store.get(k), setItem: (k,v) => store.set(k,v), removeItem: k => store.delete(k) },
    crypto, location: { origin, href: origin + "/?email=private", reload: () => reloads++ },
    process: { env: { NODE_ENV: "production", NEXT_PUBLIC_ANALYTICS_PREVIEW: String(preview) } } });
  function load(name) {
    if (!cache[name]) {
      const exports = {};
      vm.runInContext("(function(exports,require){" + modules[name] + "})", runtime)(exports, load);
      cache[name] = exports;
    }
    return cache[name];
  }
  const api = load("analytics");
  return { document, scripts, api, accepted, reloads: () => reloads,
    route: path => api.updateAnalytics(true, path, paths),
    click: url => api.measureClick({ target: new Element(url) }),
    faq: () => api.measureServiceToggle({ target: new Details() }),
    events: () => (window.dataLayer ?? []).filter(event => event.event === "waleion_measurement") };
}

test("production consent, SPA navigation, referrers, privacy and withdrawal", () => {
  for (const options of [{ origin: "https://preview.example" }, { preview: true }]) {
    const v = visitor(options); v.route("/"); assert.equal(v.scripts.length, 0);
  }
  const v = visitor();
  v.document.cookie = ""; v.route("/"); assert.equal(v.scripts.length, 0);
  v.document.cookie = v.accepted; v.route("/"); v.route("/");
  v.click("/contact"); v.click("/services/web-development"); v.route("/services/web-development"); v.faq();
  v.click("mailto:private@example.org"); v.click("tel:+919999999999");
  v.click("https://wa.me/919999999999"); v.click("https://cal.com/studio");
  v.click("https://example.org/private?email=private@example.org"); v.route("/unknown/private");
  const events = v.events();
  assert.deepEqual(Array.from(events, e => e.wl_event), ["page_view","cta_click","navigation_click","page_view",
    "service_engagement","email_click","phone_click","whatsapp_click","cta_click","outbound_click","page_view"]);
  assert.equal(events[0].wl_params.page_referrer,"https://www.google.com");
  assert.equal(events[3].wl_params.page_referrer,site + "/");
  assert.equal(events.at(-1).wl_params.page_location,site + "/404");
  assert.doesNotMatch(JSON.stringify(events), /private|999999/);
  assert.equal(v.scripts.length, 1);
  v.document.cookie = "waleion_cookie_consent=rejected"; v.api.updateAnalytics(false, "/", paths);
  v.click("/contact"); assert.equal(v.events().length, events.length); assert.equal(v.reloads(),1);
});

test("only a confirmed enquiry generates a lead and consumes its receipt once", () => {
  const v = visitor(); v.route("/thank-you"); v.route("/contact");
  const field = { value: "" }; v.api.recordEnquiryAttempt(field); v.route("/thank-you");
  assert.ok(field.value); assert.equal(v.events().some(e => e.wl_event === "generate_lead"), false);
  v.route("/contact"); v.api.recordEnquiryAttempt(field);
  v.document.cookie = v.accepted + "; wl_enquiry_" + field.value + "=1";
  v.route("/thank-you"); v.document.cookie = v.accepted;
  v.route("/"); v.route("/thank-you");
  assert.equal(v.events().filter(e => e.wl_event === "contact_form_submit").length, 2);
  assert.equal(v.events().filter(e => e.wl_event === "generate_lead").length, 1);
});

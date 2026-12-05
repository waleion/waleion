import { analyticsConfigured, attemptField, gaMeasurementId, gtmId, hasAnalyticsConsent, receiptPrefix } from "@/constants/measurement";
import { SITE } from "@/constants/site";

export { analyticsConfigured };
declare global {
  interface Window { dataLayer?: unknown[] }
}

let loaded = false;
let allowed = false;
let currentPage = "";
let previousReferrer = "";
let routes = new Set<string>();
type Parameters = Record<string, string>;

function queue(entry: unknown) { (window.dataLayer ??= []).push(entry); }
function consentCommand(...args: unknown[]) {
  // Google's command queue expects an arguments object.
  void args;
  // eslint-disable-next-line prefer-rest-params
  queue(arguments);
}

function currentConsent() {
  return allowed && hasAnalyticsConsent(document.cookie) && location.origin === SITE.url;
}

function measure(name: string, parameters: Parameters = {}) {
  if (!currentConsent() || !currentPage) return;
  // Clear the previous event’s nested fields before GTM evaluates this event.
  queue({ wl_params: null });
  queue({ event: "waleion_measurement", wl_event: name, wl_params: {
    page_location: SITE.url + currentPage, page_referrer: previousReferrer,
    page_title: currentPage === "/404" ? "Page Not Found | Waleion" : document.title,
    ...parameters,
  } });
}

function safeReferrer() {
  try {
    const origin = new URL(document.referrer).origin;
    if (origin === SITE.url) {
      const path = new URL(document.referrer).pathname;
      return routes.has(path) ? SITE.url + path : SITE.url;
    }
    return /^https?:\/\//.test(origin) ? origin : "";
  } catch { return ""; }
}

function readConfirmedEnquiry() {
  try {
    const id = sessionStorage.getItem(attemptField);
    if (!id || !/^[0-9a-f-]{36}$/.test(id)) return;
    const name = receiptPrefix + id;
    if (!document.cookie.split(";").some(c => c.trim() === name + "=1")) return;
    sessionStorage.removeItem(attemptField);
    document.cookie = name + "=; Path=/thank-you; Max-Age=0; Secure; SameSite=Lax";
    measure("generate_lead", { form_id: "project_enquiry" });
  } catch { /* Storage restrictions must never interfere with an enquiry. */ }
}

export function updateAnalytics(accepted: boolean, path: string, knownPaths: string[]) {
  if (!analyticsConfigured || !gtmId || location.origin !== SITE.url) return;
  allowed = accepted && hasAnalyticsConsent(document.cookie);
  Reflect.set(window, "ga-disable-" + gaMeasurementId, !allowed);
  if (!allowed) {
    if (loaded) {
      consentCommand("consent", "update", { analytics_storage: "denied" });
      // Discard the running Google container, including any automatic listeners.
      location.reload();
    }
    return;
  }
  routes = new Set(knownPaths);
  const nextPage = routes.has(path) ? path : "/404";
  if (nextPage === currentPage) return;
  previousReferrer = currentPage ? SITE.url + currentPage : safeReferrer();
  currentPage = nextPage;
  if (!loaded) {
    consentCommand("consent", "default", { ad_storage: "denied", analytics_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied" });
    consentCommand("consent", "update", { analytics_storage: "granted" });
    // Safe initialization context for the Google tag before its first automatic event.
    queue({ wl_params: { page_location: SITE.url + currentPage, page_referrer: previousReferrer, page_title: document.title } });
    queue({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + gtmId;
    document.head.append(script);
    loaded = true;
  }
  measure("page_view");
  if (currentPage === "/thank-you") readConfirmedEnquiry();
}

export function recordEnquiryAttempt(field: HTMLInputElement | null) {
  if (!field || !currentConsent()) return;
  measure("contact_form_submit", { form_id: "project_enquiry" });
  try {
    const id = crypto.randomUUID();
    sessionStorage.setItem(attemptField, id);
    field.value = id;
  } catch { /* Submission can proceed without measurement. */ }
}

export function measureClick(event: MouseEvent) {
  if (!currentConsent() || !(event.target instanceof Element)) return;
  const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!anchor) return;
  const url = new URL(anchor.href, location.href);
  if (url.protocol === "mailto:") return measure("email_click");
  if (url.protocol === "tel:") return measure("phone_click");
  if (!["https:", "http:"].includes(url.protocol)) return;
  if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) {
    return measure("whatsapp_click", { link_purpose: url.hostname === "wa.me" || url.searchParams.has("phone") ? "contact" : "share" });
  }
  if (url.hostname === "cal.com") return measure("cta_click", { cta_name: "book_call", link_domain: "cal.com" });
  if (url.origin !== SITE.url) return measure("outbound_click", { link_domain: url.hostname });
  if (!routes.has(url.pathname)) return;
  if (url.pathname === "/contact") return measure("cta_click", { cta_name: "contact", destination_path: "/contact" });
  if (anchor.closest("nav,header,footer") || url.hash || url.pathname !== currentPage) {
    measure("navigation_click", { destination_path: url.pathname });
  }
}

// Count one interaction with a service FAQ per expansion, without collecting its text.
export function measureServiceToggle(event: Event) {
  if (currentPage.startsWith("/services/") && event.target instanceof HTMLDetailsElement && event.target.open) {
    measure("service_engagement", { service_slug: currentPage.slice(10), interaction_type: "faq_open" });
  }
}

export const consentCookie = "waleion_cookie_consent";
export const attemptField = "analytics_attempt";
export const receiptPrefix = "wl_enquiry_";
export const gtmId = process.env.NEXT_PUBLIC_GTM_CONTAINER_ID || "GTM-W45TF8D9";
export const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-8TG6PZ9TW9";
export const analyticsConfigured = process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_ANALYTICS_PREVIEW !== "true" && /^GTM-[A-Z0-9]+$/.test(gtmId ?? "");

export function hasAnalyticsConsent(cookies: string) {
  return cookies.split(";").some(cookie => cookie.trim() === consentCookie + "=accepted");
}

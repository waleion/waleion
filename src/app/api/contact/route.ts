import { analyticsConfigured, attemptField, hasAnalyticsConsent, receiptPrefix } from "@/constants/measurement";
import { SITE } from "@/constants/site";
import { NextResponse } from "next/server";
import { isBudgetForPhone } from "@/constants/project-budgets";
import {
  CONSENT_PURPOSES,
  PRIVACY_NOTICE_VERSION,
} from "@/constants/privacy";
import { clientIp } from "@/lib/security/client-ip";
import { isSameOrigin } from "@/lib/security/origin";
import { rateLimit } from "@/lib/security/rate-limit";
import {
  checkboxGiven,
  readTextForm,
  clip,
  FIELD_LIMITS,
  isHoneypotFilled,
  isValidEmail,
  isValidPhone,
  pick,
} from "@/lib/leads/fields";
import { forwardLocalEnquiry, usesLiveEnquiryReceiver } from "@/lib/leads/local-enquiry";
import { postToAppsScript } from "@/lib/leads/webhook";

export const runtime = "nodejs";

function redirectTo(base: URL, params?: Record<string, string>) {
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      base.searchParams.set(key, value);
    }
  }
  return NextResponse.redirect(base, 303);
}

/**
 * Native form POST → Google Apps Script → Google Sheet.
 * Consent is recorded with the enquiry row. First name is not put in the URL.
 */
export async function POST(request: Request) {
  const origin = new URL(request.url).origin;
  const contactUrl = new URL("/contact", origin);
  const thankYouUrl = new URL("/thank-you", origin);

  try {
    if (!isSameOrigin(request)) {
      return redirectTo(contactUrl, { error: "submit" });
    }

    const limited = rateLimit(`contact:${clientIp(request)}`, 5, 15 * 60 * 1000);
    if (!limited.ok) {
      return redirectTo(contactUrl, { error: "rate" });
    }

    const form = await readTextForm(request);
    if (!form) return redirectTo(contactUrl, { error: "submit" });

    if (isHoneypotFilled(form)) {
      return NextResponse.redirect(thankYouUrl, 303);
    }

    if (!checkboxGiven(form, "consent_enquiry")) {
      return redirectTo(contactUrl, { error: "consent" });
    }

    const name = pick(form, "name");
    const email = pick(form, "email");
    const phone = pick(form, "phone");
    const company = pick(form, "company");
    const message = pick(form, "message");
    const budget = pick(form, "budget");

    if (!name || name.length > FIELD_LIMITS.name || !company || company.length > FIELD_LIMITS.company || !email || !message) {
      return redirectTo(contactUrl, { error: "missing" });
    }

    if (!isValidEmail(email)) {
      return redirectTo(contactUrl, { error: "email" });
    }

    if (!isValidPhone(phone)) {
      return redirectTo(contactUrl, { error: "phone" });
    }

    if (!isBudgetForPhone(budget, phone)) {
      return redirectTo(contactUrl, { error: "budget" });
    }

    if (message.length > FIELD_LIMITS.message) {
      return redirectTo(contactUrl, { error: "message" });
    }

    if (usesLiveEnquiryReceiver(contactUrl)) {
      return NextResponse.redirect(await forwardLocalEnquiry(form, contactUrl), 303);
    }

    const consentTimestamp = new Date().toISOString();

    const result = await postToAppsScript({
      record_type: "enquiry",
      name,
      email,
      phone,
      company,
      budget,
      message,
      source: clip(pick(form, "source") || "Contact Page", FIELD_LIMITS.source),
      utm_source: clip(pick(form, "utm_source"), FIELD_LIMITS.utm),
      utm_medium: clip(pick(form, "utm_medium"), FIELD_LIMITS.utm),
      utm_campaign: clip(pick(form, "utm_campaign"), FIELD_LIMITS.utm),
      utm_term: clip(pick(form, "utm_term"), FIELD_LIMITS.utm),
      utm_content: clip(pick(form, "utm_content"), FIELD_LIMITS.utm),
      page: clip(pick(form, "page"), FIELD_LIMITS.page),
      referrer: clip(pick(form, "referrer"), FIELD_LIMITS.referrer),
      consent_purpose: CONSENT_PURPOSES.enquiry_response.id,
      consent_status: "given",
      consent_timestamp: consentTimestamp,
      notice_version: PRIVACY_NOTICE_VERSION,
      source_form: CONSENT_PURPOSES.enquiry_response.form,
    });

    if (!result.ok) {
      return redirectTo(contactUrl, {
        error: result.reason === "config" ? "config" : "submit",
      });
    }

    const response = NextResponse.redirect(thankYouUrl, 303);
    const attempt = pick(form, attemptField);
    if (analyticsConfigured && origin === SITE.url && hasAnalyticsConsent(request.headers.get("cookie") ?? "") &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(attempt)) {
      response.cookies.set(receiptPrefix + attempt, "1", { path: "/thank-you", secure: true, sameSite: "lax", maxAge: 120 });
    }
    return response;
  } catch (error) {
    console.error("Contact form failed", error instanceof Error ? error.name : "error");
    return redirectTo(contactUrl, { error: "submit" });
  }
}

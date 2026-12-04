import { FIELD_LIMITS, isHoneypotFilled, isValidEmail, pick, readTextForm } from "@/lib/leads/fields";
import { postToAppsScript } from "@/lib/leads/webhook";
import { forwardLocalForm, usesLiveEnquiryReceiver } from "@/lib/leads/local-enquiry";
import { clientIp } from "@/lib/security/client-ip";
import { isSameOrigin } from "@/lib/security/origin";
import { rateLimit } from "@/lib/security/rate-limit";
import { PRIVACY_NOTICE_VERSION } from "@/constants/privacy";

function reply(status: number, error?: string) {
  return Response.json(error ? { ok: false, error } : { ok: true }, {
    status, headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return reply(403, "Please submit feedback from the meeting page.");
  if (!rateLimit(`meeting-feedback:${clientIp(request)}`, 12, 15 * 60_000).ok) {
    return reply(429, "Please wait a few minutes before trying again.");
  }
  try {
    const form = await readTextForm(request);
    if (!form) return reply(400, "Please check the form and try again.");
    if (isHoneypotFilled(form)) return reply(200);
    const rating = pick(form, "rating"), message = pick(form, "feedback");
    const name = pick(form, "name"), email = pick(form, "email"), id = pick(form, "submission_id");
    if (!/^[1-5]$/.test(rating)) return reply(422, "Choose a rating from one to five stars.");
    if (message.length > FIELD_LIMITS.message || name.length > FIELD_LIMITS.name || (email && !isValidEmail(email))) {
      return reply(422, "Check your feedback, name, or email address and try again.");
    }
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      return reply(422, "Refresh this page and try again.");
    }
    if (usesLiveEnquiryReceiver(new URL(request.url))) {
      const res = await forwardLocalForm("/api/meeting-feedback", new URLSearchParams(
        Array.from(form.entries(), ([k, v]) => [k, String(v)] as [string, string])
      ));
      return new Response(res.body, { status: res.status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
    }
    const result = await postToAppsScript({
      record_type: "meeting_feedback", notification_id: "meeting-" + id.toLowerCase(), rating: Number(rating),
      name, email, message, source: "Meeting Feedback", page: "/meeting-thank-you",
      source_form: "meeting-feedback", consent_purpose: "meeting_feedback", consent_status: "given",
      consent_timestamp: new Date().toISOString(), notice_version: PRIVACY_NOTICE_VERSION,
    });
    return result.ok ? reply(200) : reply(503, "We couldn’t confirm your feedback. Please try again.");
  } catch {
    return reply(503, "We couldn’t confirm your feedback. Please try again.");
  }
}

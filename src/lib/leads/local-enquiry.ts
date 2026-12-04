import { SITE } from "@/constants/site";

/** Opt-in integration testing on a developer's loopback server, with real mail delivery. */
export function usesLiveEnquiryReceiver(requestUrl: URL) {
  return process.env.NODE_ENV === "development" &&
    process.env.WALEION_DEV_LIVE_ENQUIRIES === "true" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(requestUrl.hostname) &&
    !process.env.GOOGLE_APPS_SCRIPT_URL && !process.env.CONTACT_WEBHOOK_SECRET;
}

export async function forwardLocalForm(path: "/api/contact" | "/api/meeting-feedback", body: URLSearchParams) {
  return fetch(new URL(path, SITE.url), {
    method: "POST", headers: { Origin: SITE.url }, body,
    redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(60000),
  });
}

export async function forwardLocalEnquiry(form: FormData, localOrigin: URL): Promise<URL> {
  const body = new URLSearchParams();
  for (const [key, value] of form) {
    if (typeof value === "string") body.append(key, value);
  }
  body.set("source", "Local contact form");
  body.set("page", new URL("/contact", localOrigin).href);

  const response = await forwardLocalForm("/api/contact", body);
  await response.body?.cancel();
  const location = response.headers.get("location");
  if (response.status === 303 && location) {
    const target = new URL(location, SITE.url);
    if (target.origin === SITE.url && target.pathname === "/thank-you") {
      return new URL("/thank-you", localOrigin);
    }
    if (target.origin === SITE.url && target.pathname === "/contact") {
      const error = target.searchParams.get("error");
      if (error && /^[a-z]+$/.test(error)) return new URL("/contact?error=" + error, localOrigin);
    }
  }
  return new URL("/contact?error=submit", localOrigin);
}

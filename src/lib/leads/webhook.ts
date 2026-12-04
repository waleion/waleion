type WebhookResult =
  | { ok: true }
  | { ok: false; reason: "config" | "upstream" };

function isDeploymentUrl(value: string) {
  try {
    const url = new URL(value);
    return url.origin === "https://script.google.com" && !url.username && !url.password &&
      /^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname) && !url.search && !url.hash;
  } catch {
    return false;
  }
}

/** Apps Script reports application errors in JSON, including on HTTP 200. */
export async function postToAppsScript(payload: Record<string, unknown>): Promise<WebhookResult> {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const secret = process.env.CONTACT_WEBHOOK_SECRET?.trim();
  if (!url || !isDeploymentUrl(url) || !secret) return { ok: false, reason: "config" };

  const signal = AbortSignal.timeout(12000);
  try {
    let response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, webhook_secret: secret }),
      redirect: "manual",
      cache: "no-store",
      signal,
    });
    if (response.status === 302 || response.status === 303) {
      const location = new URL(response.headers.get("location") ?? "", url);
      if (location.origin !== "https://script.googleusercontent.com") return { ok: false, reason: "upstream" };
      // ContentService serves its result from a one-time URL, using a fresh GET.
      response = await fetch(location, { redirect: "manual", cache: "no-store", signal });
    }
    if (!response.ok) return { ok: false, reason: "upstream" };
    const result = await response.json();
    return result?.ok === true ? { ok: true } : { ok: false, reason: "upstream" };
  } catch {
    return { ok: false, reason: "upstream" };
  }
}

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

async function callReceiver(url: string, body: Record<string, unknown>, timeoutMs: number) {
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    let response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "manual",
      cache: "no-store",
      signal,
    });
    if (response.status === 302 || response.status === 303) {
      const location = new URL(response.headers.get("location") ?? "", url);
      if (location.origin !== "https://script.googleusercontent.com") return null;
      // ContentService serves its result from a one-time URL, using a fresh GET.
      response = await fetch(location, { redirect: "manual", cache: "no-store", signal });
    }
    if (!response.ok) return null;
    return await response.json() as { ok?: boolean; receipt?: string } | null;
  } catch {
    return null;
  }
}

/** A lost acknowledgement can follow a successful write. Verify the receipt without resending the lead. */
export async function postToAppsScript(payload: Record<string, unknown>): Promise<WebhookResult> {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const secret = process.env.CONTACT_WEBHOOK_SECRET?.trim();
  if (!url || !isDeploymentUrl(url) || !secret) return { ok: false, reason: "config" };

  const meeting = payload.record_type === "meeting_feedback";
  const receipt = meeting ? String(payload.notification_id) : payload.record_type === "enquiry" ? crypto.randomUUID() : undefined;
  const record = { ...payload, notification_id: receipt, webhook_secret: secret };
  const result = await callReceiver(url, meeting ? { meeting_feedback: record } : record, 30000);
  if (result?.ok === true) return { ok: true };
  if (receipt) {
    const confirmation = await callReceiver(url, { enquiry_receipt: { id: receipt, webhook_secret: secret } }, 20000);
    if (confirmation?.ok === true && confirmation.receipt === receipt) return { ok: true };
  }
  return { ok: false, reason: "upstream" };
}

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
export const analyticsConfigured = Boolean(id && /^G-[A-Z0-9]+$/.test(id));

declare global {
  interface Window {
    dataLayer?: IArguments[];
  }
}

// gtag consumes the arguments object used by Google's standard command queue.
const command: (...parameters: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
};

let loaded = false;
let previousPage = "";

export function updateAnalytics(allowed: boolean, pathname: string) {
  if (!analyticsConfigured || !id) return;
  Reflect.set(window, `ga-disable-${id}`, !allowed);
  if (!allowed) {
    if (loaded) command("consent", "update", { analytics_storage: "denied" });
    previousPage = "";
    return;
  }

  if (!loaded) {
    command("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    command("js", new Date());
    command("config", id, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.append(script);
    loaded = true;
  } else {
    command("consent", "update", { analytics_storage: "granted" });
  }
  if (pathname && pathname !== previousPage) {
    command("event", "page_view", { send_to: id, page_location: location.origin + pathname,
      page_referrer: previousPage ? location.origin + previousPage : "", page_title: document.title });
    previousPage = pathname;
  }
}

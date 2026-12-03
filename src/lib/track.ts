type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

export type TrackEvent = "whatsapp_click" | "call_click" | "form_submit" | "guide_download" | "package_view";

// Standard Meta events for each of our events, so ads can optimise for them.
const metaStandard: Partial<Record<TrackEvent, string>> = {
  whatsapp_click: "Contact",
  call_click: "Contact",
  form_submit: "Lead",
  guide_download: "Lead",
  package_view: "ViewContent",
};

const adsConversion: Partial<Record<TrackEvent, string | undefined>> = {
  form_submit: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL,
  whatsapp_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL,
  call_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL,
};

/** Sends one event to GA4, Google Ads and the Meta pixel (whichever are configured). */
export function track(event: TrackEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const label = adsConversion[event];
  if (adsId && label) window.gtag?.("event", "conversion", { send_to: `${adsId}/${label}` });
  const standard = metaStandard[event];
  if (standard) window.fbq?.("track", standard, params);
  window.fbq?.("trackCustom", event, params);
}

const CONVERSION_KEY = "jst_conversion";

/** Remembers a successful form so the thank-you page fires the conversion exactly once. */
export function markConversion(form: string, packageSlug?: string) {
  try {
    sessionStorage.setItem(CONVERSION_KEY, JSON.stringify({ form, packageSlug }));
  } catch {}
}

export function consumeConversion(): { form: string; packageSlug?: string } | null {
  try {
    const raw = sessionStorage.getItem(CONVERSION_KEY);
    sessionStorage.removeItem(CONVERSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const UTM_KEY = "jst_utm";

/** First-touch UTM parameters, kept for the browser session so forms can send them with the lead. */
export function rememberUtm() {
  try {
    const q = new URLSearchParams(window.location.search);
    const utm = {
      utmSource: q.get("utm_source") ?? undefined,
      utmMedium: q.get("utm_medium") ?? undefined,
      utmCampaign: q.get("utm_campaign") ?? undefined,
    };
    if (utm.utmSource && !sessionStorage.getItem(UTM_KEY)) sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  } catch {}
}

export function readUtm(): { utmSource?: string; utmMedium?: string; utmCampaign?: string } {
  try {
    return JSON.parse(sessionStorage.getItem(UTM_KEY) ?? "{}");
  } catch {
    return {};
  }
}

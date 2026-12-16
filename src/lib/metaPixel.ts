// Meta (Facebook/Instagram) Pixel.
// Loads only when NEXT_PUBLIC_META_PIXEL_ID is set AND the visitor has accepted
// cookies in our banner (same rule as Google Analytics). Without an ID, or
// without consent, every function here does nothing and no Meta script loads.

import { hasAnalyticsConsent } from "./consent";

export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim();

export type MetaStandardEvent = "PageView" | "ViewContent" | "Contact" | "Lead";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push: unknown;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let started = false;

// A Pixel ID is a long number; anything else (a typo, a pasted snippet) is ignored.
const hasValidId = () => /^\d{10,20}$/.test(META_PIXEL_ID);

/**
 * Starts the Pixel once, if an ID is set and the visitor has accepted cookies.
 * Safe to call many times. Returns true when the Pixel is running.
 */
export function startMetaPixel(): boolean {
  if (typeof window === "undefined" || !hasValidId() || !hasAnalyticsConsent()) {
    return false;
  }
  if (started) return true;

  if (!window.fbq) {
    // Meta's standard loader: queue calls until fbevents.js has loaded.
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq("consent", "grant");
  window.fbq("init", META_PIXEL_ID);
  started = true;
  return true;
}

/** Stops sending data if the visitor withdraws consent (for example in another tab). */
export function stopMetaPixel() {
  pendingView = null;
  if (started) window.fbq?.("consent", "revoke");
}

/** Sends the product view the visitor made just before accepting cookies, if they are still on that page. */
export function sendPendingMetaView() {
  const view = pendingView;
  pendingView = null;
  if (view && view.path === window.location.pathname) {
    trackMetaPixel("ViewContent", view.params);
  }
}

/** Sends a standard Meta event. Does nothing without an ID or consent. */
let lastSent = { key: "", at: 0 };

// A product view that happened before the visitor answered the cookie banner.
// Kept in memory only (nothing is sent); sent if they accept while still on
// that page, dropped otherwise.
let pendingView: { params?: Record<string, unknown>; path: string } | null = null;

export function trackMetaPixel(event: MetaStandardEvent, params?: Record<string, unknown>) {
  if (!startMetaPixel()) {
    if (event === "ViewContent" && typeof window !== "undefined" && hasValidId()) {
      pendingView = { params, path: window.location.pathname };
    }
    return;
  }
  // Skip an exact repeat within one second (React can run a page's effects twice).
  const key = event + JSON.stringify(params ?? {}) + window.location.pathname;
  const now = Date.now();
  if (key === lastSent.key && now - lastSent.at < 1000) return;
  lastSent = { key, at: now };
  try {
    if (params) window.fbq?.("track", event, params);
    else window.fbq?.("track", event);
  } catch {
    // Tracking must never break the page.
  }
}

/** Which way a visitor chose to contact us, from a link's address; null if it isn't a contact link. */
export function contactMethodFromHref(href: string | null): "whatsapp" | "phone" | "email" | null {
  if (!href) return null;
  if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) return "whatsapp";
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  return null;
}

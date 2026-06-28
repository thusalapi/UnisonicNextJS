// Lightweight cookie/analytics consent store.
// Persists the visitor's choice in localStorage and notifies listeners
// (same-tab via a CustomEvent, cross-tab via the native `storage` event)
// so analytics can be initialised the moment consent is granted.

export type ConsentValue = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "unisonic_cookie_consent";
export const CONSENT_EVENT = "unisonic-consent-change";

export const getConsent = (): ConsentValue | null => {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
};

export const setConsent = (value: ConsentValue) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Storage may be unavailable (private mode / blocked) — fail closed.
  }
  window.dispatchEvent(new CustomEvent<ConsentValue>(CONSENT_EVENT, { detail: value }));
};

export const hasAnalyticsConsent = (): boolean => getConsent() === "granted";

// Subscribe to consent changes. Returns an unsubscribe function.
export const onConsentChange = (
  listener: (value: ConsentValue) => void
): (() => void) => {
  if (typeof window === "undefined") return () => {};

  const handleCustom = (e: Event) => {
    const detail = (e as CustomEvent<ConsentValue>).detail;
    if (detail === "granted" || detail === "denied") listener(detail);
  };
  const handleStorage = (e: StorageEvent) => {
    if (e.key !== CONSENT_STORAGE_KEY) return;
    if (e.newValue === "granted" || e.newValue === "denied") listener(e.newValue);
  };

  window.addEventListener(CONSENT_EVENT, handleCustom);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(CONSENT_EVENT, handleCustom);
    window.removeEventListener("storage", handleStorage);
  };
};

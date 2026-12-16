"use client";

import { useSyncExternalStore } from "react";

/**
 * Lets a page hand its own WhatsApp link (e.g. a product's enquiry message) to the
 * site-wide chat buttons, such as the desktop side rail, which can't see the page's data.
 */
let current: string | null = null;
const listeners = new Set<() => void>();

export function setPageWhatsAppUrl(url: string | null) {
  current = url;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** The link set by the current page, or null to use the default. */
export function usePageWhatsAppUrl(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null
  );
}

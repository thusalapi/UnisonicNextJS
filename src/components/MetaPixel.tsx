"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { onConsentChange } from "@/lib/consent";
import {
  contactMethodFromHref,
  sendPendingMetaView,
  stopMetaPixel,
  trackMetaPixel,
} from "@/lib/metaPixel";
import { trackEvent } from "@/utils/analytics";

/**
 * Sends Meta Pixel page views and contact taps (WhatsApp, phone, email links
 * anywhere on the site). Also logs each contact tap to Google Analytics as
 * "contact_click". Nothing is sent until the visitor accepts cookies.
 */
export default function MetaPixel() {
  const pathname = usePathname();

  // A page view on first load and on every page change.
  useEffect(() => {
    trackMetaPixel("PageView");
  }, [pathname]);

  // Start (or stop) the moment the visitor makes a choice in the cookie banner.
  useEffect(
    () =>
      onConsentChange((value) => {
        if (value === "granted") {
          trackMetaPixel("PageView");
          sendPendingMetaView();
        } else stopMetaPixel();
      }),
    []
  );

  // One listener for every contact link on the site, including ones added later.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const method = contactMethodFromHref(link?.getAttribute("href") ?? null);
      if (!method) return;
      const page = window.location.pathname;
      trackMetaPixel("Contact", { content_name: method, content_category: page });
      try {
        trackEvent("contact_click", { method, page });
      } catch {
        // Analytics must never block the link.
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

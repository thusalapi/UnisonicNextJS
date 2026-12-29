"use client";

import { useEffect } from "react";
import { adCodeFromQuery, withAdCode } from "@/lib/adCode";

// Kept in memory only, so it lasts while the visitor browses the site and is
// gone when they leave or reload.
let adCode: string | null = null;

/** Adds the visitor's ad code to any WhatsApp link at the moment it is opened. */
export default function AdCodeTagger() {
  useEffect(() => {
    adCode = adCodeFromQuery(window.location.search) ?? adCode;

    const onOpen = (e: Event) => {
      if (!adCode) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href");
      if (!link || !href) return;
      const tagged = withAdCode(href, adCode);
      if (tagged !== href) link.setAttribute("href", tagged);
    };

    // Normal taps, middle clicks, and "open in new tab" / "copy link".
    const events = ["click", "auxclick", "contextmenu"];
    events.forEach((name) => document.addEventListener(name, onOpen, true));
    return () => events.forEach((name) => document.removeEventListener(name, onOpen, true));
  }, []);

  return null;
}

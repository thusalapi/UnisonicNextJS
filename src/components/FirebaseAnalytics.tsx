"use client";

import { useEffect } from "react";
import { onConsentChange } from "@/lib/consent";
import { getAnalyticsInstance } from "@/lib/firebase";

/**
 * Starts Google Analytics once the visitor has accepted cookies.
 *
 * Page views are sent by Google Analytics itself: one when it starts, and one
 * on every page change (Enhanced measurement > "Page changes based on browser
 * history events" in the Analytics settings). Don't also send "page_view" from
 * the site, or every page is counted twice.
 */
export default function FirebaseAnalytics() {
  useEffect(() => {
    // Does nothing until consent has been given.
    getAnalyticsInstance();
    // Start the moment the visitor accepts.
    return onConsentChange((value) => {
      if (value === "granted") getAnalyticsInstance();
    });
  }, []);

  return null;
}

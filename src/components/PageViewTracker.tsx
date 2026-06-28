"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAnalytics } from "@/hooks/useAnalytics";
import { onConsentChange } from "@/lib/consent";

export default function PageViewTracker() {
  const pathname = usePathname();
  const { trackPageView } = useAnalytics();

  const trackCurrentPage = () => {
    if (typeof window === "undefined") return;
    trackPageView(document.title, window.location.href);
  };

  useEffect(() => {
    // Track page view on mount and whenever the pathname changes.
    // (No-op until the visitor has granted consent.)
    trackCurrentPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, trackPageView]);

  useEffect(() => {
    // The pathname doesn't change at the moment consent is granted, so track
    // the current page once the visitor opts in.
    return onConsentChange((value) => {
      if (value === "granted") trackCurrentPage();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackPageView]);

  return null;
}

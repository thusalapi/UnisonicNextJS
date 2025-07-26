"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function PageViewTracker() {
  const pathname = usePathname();
  const { trackPageView } = useAnalytics();

  useEffect(() => {
    // Track page view when component mounts or pathname changes
    if (typeof window !== "undefined") {
      const pageTitle = document.title;
      const pageLocation = window.location.href;

      trackPageView(pageTitle, pageLocation);
    }
  }, [pathname, trackPageView]);

  return null;
}

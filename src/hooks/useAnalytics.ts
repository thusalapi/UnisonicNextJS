"use client";

import { useCallback } from "react";
import { getAnalyticsInstance } from "@/lib/firebase";
import { logEvent } from "firebase/analytics";
import { trackMetaPixel } from "@/lib/metaPixel";

// Custom hook for Firebase Analytics
export const useAnalytics = () => {
  // Function to track page views
  const trackPageView = useCallback(
    (page_title: string, page_location: string) => {
      const analytics = getAnalyticsInstance();
      if (analytics) {
        logEvent(analytics, "page_view", {
          page_title,
          page_location,
        });
      }
    },
    []
  );

  // Function to track custom events
  const trackEvent = useCallback(
    (
      eventName: string,
      parameters?: Record<string, string | number | boolean>
    ) => {
      const analytics = getAnalyticsInstance();
      if (analytics) {
        logEvent(analytics, eventName, parameters);
      }
    },
    []
  );

  // Function to track contact form submissions
  const trackContactFormSubmission = useCallback(
    (method: string = "contact_form") => {
      trackMetaPixel("Lead", { content_name: method });
      const analytics = getAnalyticsInstance();
      if (analytics) {
        logEvent(analytics, "contact", {
          method,
        });
      }
    },
    []
  );

  // Function to track button clicks
  const trackButtonClick = useCallback(
    (button_name: string, page_location?: string) => {
      const analytics = getAnalyticsInstance();
      if (analytics) {
        logEvent(analytics, "select_content", {
          content_type: "button",
          item_id: button_name,
          page_location,
        });
      }
    },
    []
  );

  return {
    trackPageView,
    trackEvent,
    trackContactFormSubmission,
    trackButtonClick,
  };
};

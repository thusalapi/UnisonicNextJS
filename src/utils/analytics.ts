import { getAnalyticsInstance } from "@/lib/firebase";
import { logEvent } from "firebase/analytics";
import { trackMetaPixel } from "@/lib/metaPixel";

// Utility functions for tracking events without hooks
export const trackEvent = (
  eventName: string,
  parameters?: Record<string, string | number | boolean>
) => {
  const analytics = getAnalyticsInstance();
  if (analytics) {
    logEvent(analytics, eventName, parameters);
  }
};

export const trackPageView = (page_title: string, page_location: string) => {
  const analytics = getAnalyticsInstance();
  if (analytics) {
    logEvent(analytics, "page_view", {
      page_title,
      page_location,
    });
  }
};

export const trackButtonClick = (
  button_name: string,
  page_location?: string
) => {
  const analytics = getAnalyticsInstance();
  if (analytics) {
    logEvent(analytics, "select_content", {
      content_type: "button",
      item_id: button_name,
      page_location,
    });
  }
};

export const trackNavigation = (link_text: string, link_url: string) => {
  const analytics = getAnalyticsInstance();
  if (analytics) {
    logEvent(analytics, "select_content", {
      content_type: "navigation",
      item_id: link_text,
      link_url,
    });
  }
};

export const trackContactFormSubmission = (method: string = "contact_form") => {
  trackMetaPixel("Lead", { content_name: method });
  const analytics = getAnalyticsInstance();
  if (analytics) {
    logEvent(analytics, "contact", {
      method,
    });
  }
};

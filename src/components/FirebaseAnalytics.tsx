"use client";

import { useEffect } from "react";
import { getAnalyticsInstance } from "@/lib/firebase";

export default function FirebaseAnalytics() {
  useEffect(() => {
    // Initialize Firebase Analytics on client side
    const analytics = getAnalyticsInstance();
    if (analytics) {
      console.log("Firebase Analytics loaded successfully");
    }
  }, []);

  // This component doesn't render anything
  return null;
}

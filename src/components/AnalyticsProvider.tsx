"use client";

import dynamic from "next/dynamic";

// Dynamically import Firebase Analytics to avoid vendor-chunks issues
const DynamicFirebaseAnalytics = dynamic(
  () => import("@/components/FirebaseAnalytics"),
  {
    ssr: false,
    loading: () => null,
  }
);

const DynamicPageViewTracker = dynamic(
  () => import("@/components/PageViewTracker"),
  {
    ssr: false,
    loading: () => null,
  }
);

const DynamicMetaPixel = dynamic(() => import("@/components/MetaPixel"), {
  ssr: false,
  loading: () => null,
});

export default function AnalyticsProvider() {
  return (
    <>
      <DynamicFirebaseAnalytics />
      <DynamicPageViewTracker />
      <DynamicMetaPixel />
    </>
  );
}

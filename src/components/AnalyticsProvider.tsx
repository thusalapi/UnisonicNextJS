"use client";

import dynamic from "next/dynamic";
import AdCodeTagger from "@/components/AdCodeTagger";

// Dynamically import Firebase Analytics to avoid vendor-chunks issues
const DynamicFirebaseAnalytics = dynamic(
  () => import("@/components/FirebaseAnalytics"),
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
      <DynamicMetaPixel />
      <AdCodeTagger />
    </>
  );
}

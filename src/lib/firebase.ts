// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";
import { hasAnalyticsConsent } from "./consent";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase only once
// Placeholder values copied from .env.example ("your_...") count as not set
const isSet = (v?: string) => Boolean(v && !v.startsWith("your_"));
const isFirebaseConfigured =
  isSet(firebaseConfig.apiKey) && isSet(firebaseConfig.projectId) && isSet(firebaseConfig.appId);

let app: FirebaseApp | null = null;
if (isFirebaseConfigured) {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
}

// Initialize Analytics only on client side
let analytics: Analytics | null = null;

// Function to get analytics instance.
// Analytics is only initialised after the visitor has granted consent, so no
// Google Analytics / Firebase cookies are set or events sent until then.
export const getAnalyticsInstance = (): Analytics | null => {
  if (
    typeof window !== "undefined" &&
    !analytics &&
    app &&
    hasAnalyticsConsent()
  ) {
    try {
      analytics = getAnalytics(app);
    } catch (error) {
      console.warn("Firebase Analytics could not start:", error);
    }
  }
  return analytics;
};

// Export analytics instance
export { analytics };
export default app;

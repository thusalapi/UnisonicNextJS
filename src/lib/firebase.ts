// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
    "AIzaSyCVxWrlJVA0L9yXuZ3vQscDRX6kyCGGObQ",
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "unisonic.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "unisonic",
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    "unisonic.firebasestorage.app",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "592880976618",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ||
    "1:592880976618:web:34023295d1889d564d8d93",
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-XTN07W5KY0",
};

// Log warning if using fallback values
if (typeof window !== "undefined") {
  const usingFallback = !process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (usingFallback) {
    console.warn(
      "Using fallback Firebase configuration. Please set environment variables in .env.local for production."
    );
  }
}

// Initialize Firebase only once
let app: FirebaseApp | null = null;

try {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
} catch (error) {
  console.error("Failed to initialize Firebase:", error);
}

// Initialize Analytics only on client side
let analytics: Analytics | null = null;

// Function to get analytics instance
export const getAnalyticsInstance = (): Analytics | null => {
  if (typeof window !== "undefined" && !analytics && app) {
    try {
      analytics = getAnalytics(app);
    } catch (error) {
      console.error("Failed to initialize Firebase Analytics:", error);
    }
  }
  return analytics;
};

// Export analytics instance
export { analytics };
export default app;

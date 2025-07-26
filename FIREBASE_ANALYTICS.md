# Firebase Analytics Integration

This document describes the Firebase Analytics integration in the Unisonic Next.js project.

## Overview

Firebase Analytics has been integrated to track user interactions, page views, and conversions across the website.

## Files Added/Modified

### Core Firebase Configuration
- `src/lib/firebase.ts` - Firebase configuration and initialization
- `src/hooks/useAnalytics.ts` - React hook for analytics tracking
- `src/utils/analytics.ts` - Utility functions for analytics tracking

### Components
- `src/components/FirebaseAnalytics.tsx` - Analytics initialization component
- `src/components/PageViewTracker.tsx` - Automatic page view tracking
- `src/components/ContactUsSection.tsx` - Updated with form tracking

### Layout
- `src/app/layout.tsx` - Updated to include Firebase Analytics components

## Analytics Events Being Tracked

### Automatic Events
- **Page Views**: Tracked automatically on every page visit
- **User Engagement**: Tracked by Firebase automatically

### Custom Events
- **Contact Form Submissions**: Tracked when users submit the contact form
- **Button Clicks**: Tracked for important CTAs
- **Navigation**: Can be added to track navigation clicks

## How to Use

### Using the Hook (Recommended for Components)
```tsx
import { useAnalytics } from '@/hooks/useAnalytics';

const MyComponent = () => {
  const { trackEvent, trackButtonClick } = useAnalytics();
  
  const handleClick = () => {
    trackButtonClick('cta_button', window.location.href);
  };
  
  return <button onClick={handleClick}>Click me</button>;
};
```

### Using Utility Functions (For Non-Component Code)
```tsx
import { trackEvent, trackButtonClick } from '@/utils/analytics';

// Track a custom event
trackEvent('custom_event', { custom_parameter: 'value' });

// Track a button click
trackButtonClick('button_name', 'page_location');
```

## Firebase Console Access

You can view analytics data in the Firebase Console:
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select the "unisonic" project
3. Navigate to Analytics in the left sidebar

## Available Tracking Functions

### `trackPageView(page_title, page_location)`
Tracks page views with title and URL.

### `trackEvent(eventName, parameters)`
Tracks custom events with optional parameters.

### `trackContactFormSubmission(method)`
Tracks contact form submissions.

### `trackButtonClick(button_name, page_location)`
Tracks button clicks with context.

### `trackNavigation(link_text, link_url)`
Tracks navigation link clicks.

## Privacy & GDPR Compliance

Firebase Analytics is configured to respect user privacy:
- Analytics only initializes on the client side
- IP addresses are anonymized by default
- No personally identifiable information is collected without consent

## Environment Variables

The Firebase configuration is now stored in environment variables for security. You need to create a `.env.local` file in the root of your project with the following variables:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

**Important Notes:**
- Use `NEXT_PUBLIC_` prefix for client-side environment variables in Next.js
- Copy `.env.example` to `.env.local` and fill in your actual Firebase configuration
- Never commit `.env.local` to version control (it's already in `.gitignore`)
- For production deployments, set these environment variables in your hosting platform

## Privacy & GDPR Compliance

To debug analytics events:
1. Open browser developer tools
2. Go to the Network tab
3. Look for requests to `google-analytics.com` or `firebase.googleapis.com`
4. Check the console for Firebase Analytics initialization messages

## Next Steps

Consider adding tracking for:
- Product page views
- Service page interactions
- Blog post engagement
- Portfolio item views
- Social media link clicks

import type { Metadata } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import CookieConsent from "@/components/CookieConsent";
import FloatingSocialLinks from "@/components/FloatingSocialLinks";
import MobileContactBar from "@/components/MobileContactBar";
import PromoBanner from "@/components/PromoBanner";
import PageLoader from "@/components/PageLoader";
import LocalSEOStructuredData from "@/components/LocalSEOStructuredData";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Unisonic",
    template: "Unisonic | %s",
  },
  description:
    "Transform your space with Unisonic's bespoke furniture solutions. Expert craftsmanship in office, home, and custom furniture design since 1995. Based in Sri Lanka, serving Colombo, Piliyandala, Negombo and nationwide.",
  keywords: [
    "custom furniture Sri Lanka",
    "furniture shop near me",
    "office furniture Colombo",
    "home furniture Piliyandala",
    "pantry cupboards Negombo",
    "bespoke furniture Sri Lanka",
    "interior design Colombo",
    "furniture store Sri Lanka",
    "custom wardrobe Sri Lanka",
    "office furniture near me",
    "furniture manufacturer Sri Lanka",
    "living room furniture Colombo",
    "bedroom furniture Sri Lanka",
    "dining furniture near me",
    "sustainable furniture",
    "aluminum furniture",
    "eco-friendly furniture",
  ],
  authors: [{ name: "Unisonic Furniture" }],
  creator: "Unisonic Furniture",
  publisher: "Unisonic",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://unisonic.lk",
    title: "Unisonic | Premium Custom Furniture Design in Sri Lanka",
    description:
      "Transform your space with Unisonic's bespoke furniture solutions. Expert craftsmanship in office, home, and custom furniture design since 1995.",
    siteName: "Unisonic Furniture",
    images: [
      {
        url: "https://unisonic.lk/images/unisonic.png",
        width: 1200,
        height: 630,
        alt: "Unisonic Custom Furniture Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unisonic | Premium Custom Furniture Design",
    description:
      "Transform your space with Unisonic's bespoke furniture solutions. Expert craftsmanship since 1995.",
    images: ["https://unisonic.lk/images/unisonic.png"],
    creator: "@unisonicfurniture",
  },
  verification: {
    // Left out while the value is still the "your_..." placeholder from .env.example
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.startsWith("your_")
      ? undefined
      : process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  category: "Business",
  classification: "Furniture Design and Manufacturing",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.ico", sizes: "16x16" },
    ],
    apple: [{ url: "/favicon.ico", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.json",
  other: {
    "revisit-after": "7 days",
    "content-language": "en",
    distribution: "global",
    rating: "general",
    "geo.region": "LK",
    "geo.placename": "Sri Lanka",
    "geo.position": "6.9271;79.8612",
    ICBM: "6.9271, 79.8612",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
      >
        <PageLoader />
        <LocalSEOStructuredData />
        <PromoBanner />
        {children}
        <FloatingSocialLinks />
        <MobileContactBar />
        <Analytics />
        <AnalyticsProvider />
        <CookieConsent />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import AnalyticsProvider from "@/components/AnalyticsProvider";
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

export const metadata: Metadata = {
  title: {
    default: "Unisonic",
    template: "Unisonic | %s",
  },
  description:
    "Transform your space with Unisonic's bespoke furniture solutions. Expert craftsmanship in office, home, and custom furniture design since 1995. Based in Sri Lanka, serving worldwide.",
  keywords: [
    "custom furniture Sri Lanka",
    "office furniture design",
    "home furniture",
    "pantry cupboards",
    "bespoke furniture",
    "interior design",
    "sustainable furniture",
    "aluminum furniture",
    "eco-friendly furniture",
    "furniture manufacturer Sri Lanka",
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
    google:
      "google-site-verification=UCntjn_8poASQw1RCTVjVZDoe5mHtbzKC1JCfj7-vME",
  },
  alternates: {
    canonical: "https://unisonic.lk",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
        <AnalyticsProvider />
      </body>
    </html>
  );
}

import { Organization, LocalBusiness, WebSite } from "schema-dts";
import { LANDLINE_E164, PHONE_E164 } from "./contact";

export const organizationSchema: Organization = {
  "@type": "Organization",
  "@id": "https://unisonic.lk/#organization",
  name: "Unisonic Interior Solutions",
  url: "https://unisonic.lk",
  logo: "https://unisonic.lk/logo.png",
  description:
    "Premium custom furniture design and manufacturing company in Sri Lanka since 1995",
  foundingDate: "1995",
  email: "unisonic.enquiries@gmail.com",
  // The mobile (calls and WhatsApp) is the main number for customers, as on the
  // Google Maps listing; the office landline is listed as a second contact.
  telephone: PHONE_E164,
  contactPoint: [
    { "@type": "ContactPoint", telephone: PHONE_E164, contactType: "sales", areaServed: "LK" },
    { "@type": "ContactPoint", telephone: LANDLINE_E164, contactType: "customer service", areaServed: "LK" },
  ],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "173A, Siddamulla",
      addressLocality: "Piliyandala",
      addressCountry: "LK",
      name: "Unisonic Interior Solutions - Piliyandala",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "314, Colombo Road",
      addressLocality: "Kandana",
      addressRegion: "Western Province",
      addressCountry: "LK",
      name: "Unisonic Interior Solutions - Kandana",
    },
  ],
  sameAs: [
    "https://www.facebook.com/unisonicsolutions",
    "https://www.linkedin.com/company/unisonic-interior-solution-pvt-limited",
    "https://www.tiktok.com/@unisonic.furniture",
  ],
};

export const localBusinessSchema: LocalBusiness = {
  "@type": "LocalBusiness",
  "@id": "https://unisonic.lk/#localbusiness",
  name: "Unisonic Interior Solutions",
  image: "https://unisonic.lk/logo.png",
  description:
    "Custom furniture design, office furniture, home furniture, pantry cupboards, and interior design services in Sri Lanka",
  url: "https://unisonic.lk",
  telephone: PHONE_E164,
  email: "unisonic.enquiries@gmail.com",
  priceRange: "$$",
  paymentAccepted: "Cash, Credit Card, Bank Transfer",
  currenciesAccepted: "LKR",
  // Piliyandala office (this listing's address)
  openingHours: ["Mo-Fr 08:30-17:30"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "173A, Siddamulla",
    addressLocality: "Piliyandala",
    addressCountry: "LK",
    postalCode: "10300",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 6.8198,
    longitude: 79.9192,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Colombo",
    },
    {
      "@type": "City",
      name: "Piliyandala",
    },
    {
      "@type": "City",
      name: "Kandana",
    },
    {
      "@type": "Country",
      name: "Sri Lanka",
    },
  ],
  serviceArea: {
    "@type": "Country",
    name: "Sri Lanka",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Furniture Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Furniture Design",
          description: "Bespoke furniture design and manufacturing",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Office Furniture",
          description: "Complete office furniture solutions",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Home Furniture",
          description: "Living room, bedroom, and dining furniture",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Pantry Cupboards",
          description: "Custom kitchen and pantry solutions",
        },
      },
    ],
  },
};

export const websiteSchema: WebSite = {
  "@type": "WebSite",
  "@id": "https://unisonic.lk/#website",
  url: "https://unisonic.lk",
  name: "Unisonic Interior Solutions",
  description: "Premium custom furniture design and manufacturing in Sri Lanka",
  publisher: {
    "@id": "https://unisonic.lk/#organization",
  },
};

import { Organization, LocalBusiness, WebSite } from "schema-dts";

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
  telephone: "+94777878663",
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
      streetAddress: "246, Negombo Road",
      addressLocality: "Kandana",
      addressRegion: "Negombo",
      addressCountry: "LK",
      name: "Unisonic Interior Solutions - Kandana",
    },
  ],
  sameAs: [
    "https://www.facebook.com/unisonicsolutions",
    "https://www.linkedin.com/company/unisonic-interior-solution-pvt-limited",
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
  telephone: "+94777878663",
  email: "unisonic.enquiries@gmail.com",
  priceRange: "$$",
  paymentAccepted: "Cash, Credit Card, Bank Transfer",
  currenciesAccepted: "LKR",
  openingHours: ["Mo-Fr 09:00-18:00", "Sa 09:00-16:00"],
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

import Script from "next/script";

interface StructuredDataProps {
  type: "organization" | "website" | "article" | "product";
  data: Record<string, unknown>;
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const getStructuredData = () => {
    const baseData = {
      "@context": "https://schema.org",
    };

    switch (type) {
      case "organization":
        return {
          ...baseData,
          "@type": "Organization",
          name: "Unisonic Furniture",
          url: "https://unisonic.lk",
          logo: "https://unisonic.lk/logo.png",
          description:
            "Premium custom furniture design and manufacturing in Sri Lanka since 1995",
          address: {
            "@type": "PostalAddress",
            addressCountry: "LK",
            addressLocality: "Sri Lanka",
          },
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            url: "https://unisonic.lk/contact",
          },
          sameAs: [
            "https://www.facebook.com/unisonicsolutions",
            "https://www.instagram.com/unisonicfurniture/",
          ],
          ...data,
        };

      case "website":
        return {
          ...baseData,
          "@type": "WebSite",
          name: "Unisonic Furniture",
          url: "https://unisonic.lk",
          description:
            "Transform your space with Unisonic's bespoke furniture solutions",
          publisher: {
            "@type": "Organization",
            name: "Unisonic Furniture",
          },
          potentialAction: {
            "@type": "SearchAction",
            target: "https://unisonic.lk/products?search={search_term_string}",
            "query-input": "required name=search_term_string",
          },
          ...data,
        };

      case "article":
        return {
          ...baseData,
          "@type": "Article",
          publisher: {
            "@type": "Organization",
            name: "Unisonic Furniture",
            logo: {
              "@type": "ImageObject",
              url: "https://unisonic.lk/logo.png",
            },
          },
          ...data,
        };

      case "product":
        return {
          ...baseData,
          "@type": "Product",
          brand: {
            "@type": "Brand",
            name: "Unisonic",
          },
          manufacturer: {
            "@type": "Organization",
            name: "Unisonic Furniture",
          },
          ...data,
        };

      default:
        return { ...baseData, ...data };
    }
  };

  return (
    <Script
      id={`structured-data-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getStructuredData()),
      }}
    />
  );
}

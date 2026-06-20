import {
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
} from "@/lib/schema";

const withContext = (schema: object) => ({
  "@context": "https://schema.org",
  ...schema,
});

export default function LocalSEOStructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(withContext(organizationSchema as object)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(withContext(localBusinessSchema as object)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(withContext(websiteSchema as object)),
        }}
      />
    </>
  );
}

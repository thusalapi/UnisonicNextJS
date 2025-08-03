import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "Blogs",
  description:
    "Discover the latest furniture design trends, interior decorating tips, and custom furniture inspiration. Expert insights on home and office furniture from Unisonic designers.",
  path: "/blogs",
  keywords: [
    ...furnitureKeywords.general,
    "furniture blog",
    "interior design blog",
    "furniture trends",
    "design inspiration",
    "furniture tips",
    "home decor blog",
    "furniture design ideas",
    "interior decorating tips",
    "furniture styling",
  ],
});

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Unisonic Furniture Blog",
    description:
      "Expert insights on furniture design, interior decorating tips, and custom furniture inspiration from Unisonic's experienced designers.",
    url: "https://unisonic.lk/blogs",
    publisher: {
      "@type": "Organization",
      name: "Unisonic Furniture",
      url: "https://unisonic.lk",
    },
    mainEntityOfPage: "https://unisonic.lk/blogs",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}

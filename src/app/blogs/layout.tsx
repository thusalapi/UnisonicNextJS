import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "Furniture Design Blog - Tips, Trends & Inspiration",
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
  return children;
}

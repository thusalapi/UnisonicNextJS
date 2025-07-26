import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact Unisonic - Get a Custom Furniture Quote",
  description:
    "Contact Unisonic for custom furniture design and manufacturing. Get a quote for your bespoke furniture project. Phone: +94 77 123 4567 | Email: info@unisonic.lk",
  path: "/contact",
  keywords: [
    ...furnitureKeywords.general,
    "contact furniture maker",
    "furniture quote",
    "custom furniture inquiry",
    "furniture consultation",
    "get furniture quote",
    "furniture contact Sri Lanka",
    "furniture design contact",
    "bespoke furniture inquiry",
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact",
  description:
    "Contact Unisonic for custom furniture design and manufacturing. Visit our Piliyandala or Kandana showroom. Phone: +94 777 878 663 | Email: unisonic.enquiries@gmail.com",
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

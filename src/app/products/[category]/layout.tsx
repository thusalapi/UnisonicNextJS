import { notFound } from "next/navigation";
import { generateCategoryMetadata } from "@/utils/seo";
import { categories } from "@/constants";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { category: string };
}): Promise<Metadata> {
  // Unknown category: 404 title, kept out of Google
  if (!categories.some((c) => c.slug === params.category)) {
    return {
      title: { absolute: "Page Not Found (404) | Unisonic Furniture" },
      robots: { index: false, follow: false },
    };
  }
  return generateCategoryMetadata(params.category);
}

export default function CategoryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { category: string };
}) {
  // Unknown category (e.g. /products/sofas): real 404 page and status for Google
  if (!categories.some((c) => c.slug === params.category)) notFound();
  return children;
}

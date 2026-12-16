import { notFound, permanentRedirect } from "next/navigation";
import { getProductById } from "@/utils/productUtils";
import { categories } from "@/constants";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";
import { PROMOTION, getSalePrice, isPromotionActive } from "@/lib/promotion";

export async function generateMetadata({
  params,
}: {
  params: { category: string; Id: string };
}): Promise<Metadata> {
  const product = getProductById(params.Id);

  if (!product) {
    return generatePageMetadata({
      title: "Product Not Found",
      description: "The requested furniture product could not be found.",
      path: `/products/${params.category}/${params.Id}`,
      keywords: [...furnitureKeywords.general],
    });
  }

  // Proper category name, e.g. "Under Staircase Cabinets" (not "under staircase-cabinets")
  const categoryName =
    categories.find((c) => c.slug === product.category)?.name ??
    product.category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const nameWithCode = product.code ? `${product.name} ${product.code}` : product.name;
  // Google shows about 60 characters: leave the category out when it would not fit
  const fullTitle = `${nameWithCode} | ${categoryName} | Unisonic`;
  const title = fullTitle.length <= 60 ? fullTitle : `${nameWithCode} | Unisonic`;

  // Shown in Google, WhatsApp and Facebook previews: during a sale, the sale price
  // (the page is rendered on each request, so this switches back when the sale ends)
  const rupees = (n: number | string) => `Rs. ${Number(n).toLocaleString("en-US")}`;
  const priceText = !product.price
    ? " Price on request."
    : isPromotionActive()
      ? ` ${PROMOTION.priceLabel} price ${rupees(getSalePrice(product.price))} (was ${rupees(product.price)}) until ${PROMOTION.endLabel}.`
      : ` Price: ${rupees(product.price)}.`;

  const metadata = generatePageMetadata({
    title,
    description: `${nameWithCode} from Unisonic's ${categoryName} collection. Custom furniture made in our Piliyandala workshop since 1995.${priceText}`,
    path: `/products/${params.category}/${params.Id}`,
    keywords: [
      ...furnitureKeywords.general,
      product.name.toLowerCase(),
      product.code?.toLowerCase() ?? "",
      categoryName.toLowerCase(),
      "furniture product",
      "custom furniture piece",
      product.price ? "furniture price" : "",
    ].filter(Boolean),
  });

  // Absolute title so the site-wide "Unisonic | ..." template is not added twice
  return { ...metadata, title: { absolute: title } };
}

export default function ProductLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { category: string; Id: string };
}) {
  const product = getProductById(params.Id);
  // Unknown product: real 404 page and status for Google
  if (!product) notFound();
  // Right product, wrong address (other category or letter case): send to the correct page
  if (product.category !== params.category || product.id !== params.Id) {
    permanentRedirect(`/products/${product.category}/${product.id}`);
  }
  return children;
}

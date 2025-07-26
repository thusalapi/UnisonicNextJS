import { getProductById } from "@/utils/productUtils";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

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

  return generatePageMetadata({
    title: `${product.name} - ${params.category.replace("-", " ")} Furniture`,
    description: `${product.name} from Unisonic's ${params.category.replace(
      "-",
      " "
    )} collection. Premium quality custom furniture with expert craftsmanship.${
      product.price ? ` Price: Rs.${product.price}` : ""
    }`,
    path: `/products/${params.category}/${params.Id}`,
    keywords: [
      ...furnitureKeywords.general,
      product.name.toLowerCase(),
      params.category.replace("-", " "),
      "furniture product",
      "custom furniture piece",
      product.price ? "furniture price" : "",
    ].filter(Boolean),
  });
}

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import { products } from "@/constants";
import { Product } from "@/types";

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "all") {
    return products;
  }
  return products.filter((product) => product.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id.toLowerCase() === id.toLowerCase());
};

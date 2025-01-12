import { products } from "@/constants";

export const getProductsByCategory = (category: string) => {
  if (category === "all") {
    return products;
  }
  return products.filter((product) => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find((p) => p.id.toLowerCase() === id.toLowerCase());
};
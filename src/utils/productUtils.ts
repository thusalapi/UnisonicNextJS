import { products } from "@/constants";
import { Product, SortOption } from "@/types";

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
};

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id.toLowerCase() === id.toLowerCase());

export const searchProducts = (query: string): Product[] => {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().replace(/-/g, " ").includes(q)
  );
};

export const sortProducts = (list: Product[], sort: SortOption): Product[] => {
  const arr = [...list];
  switch (sort) {
    case "price-asc":
      return arr.sort(
        (a, b) => (Number(a.price) || 0) - (Number(b.price) || 0)
      );
    case "price-desc":
      return arr.sort(
        (a, b) => (Number(b.price) || 0) - (Number(a.price) || 0)
      );
    case "name-asc":
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return arr.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return arr;
  }
};

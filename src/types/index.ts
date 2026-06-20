import { StaticImageData } from "next/image";

export interface Product {
  id: string;
  name: string;
  price: number | string;
  image: StaticImageData;
  category: string;
  description: string;
}

export interface Category {
  name: string;
  slug: string;
}

export interface NavLink {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
}

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc";

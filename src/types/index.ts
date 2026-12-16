import { StaticImageData } from "next/image";

export interface Product {
  id: string;
  /** Factory/accounts code, e.g. "RT 001". Shown small under the name. */
  code?: string;
  /** Display name customers see, e.g. "Round Meeting Table". */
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

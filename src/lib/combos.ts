import { products } from "@/constants";
import type { Product } from "@/types";
import { formatRupees } from "./promotion";

/**
 * Combo deals: part of the Seasonal Offers, so they show and end with them
 * (see PROMOTION in ./promotion). Two pieces bought together get COMBO_PERCENT
 * (or the combo's own percent, where it has one)
 * off their listed prices, instead of the single-piece saving.
 */
export const COMBO_PERCENT = 15;
export const COMBO_HREF = "/combo-deals";

type ComboDef = {
  id: string;
  title: string;
  short: string;
  productIds: [string, string];
  /** Off both listed prices; COMBO_PERCENT unless set */
  percent?: number;
};

const COMBO_DEFS: ComboDef[] = [
  { id: "wardrobe-chest", title: "Bedroom combo", short: "Wardrobe + Chest", productIds: ["living-7", "living-15"] },
  { id: "desk-locker", title: "Office combo", short: "Desk + Locker Cupboard", productIds: ["office-18", "office-21"] },
  { id: "wardrobe-ironing", title: "Bedroom combo", short: "Wardrobe + Ironing Table", productIds: ["living-4", "living-6"] },
  { id: "dressing-tv", title: "Bedroom & living combo", short: "Dressing Table + TV Unit", productIds: ["living-16", "tv-1"] },
  { id: "study-bookcase", title: "Study combo", short: "Study Table + Bookcase", productIds: ["children-3", "office-15"] },
  { id: "wardrobe-tv", title: "Bedroom & living combo", short: "Wardrobe + TV Unit", productIds: ["living-9", "tv-1"] },
  { id: "display-tv", title: "Living room combo", short: "3-Door Display + TV Cabinet", productIds: ["living-1", "tv-5"], percent: 20 },
  { id: "display2-tv", title: "Living room combo", short: "2-Door Display + TV Cabinet", productIds: ["living-18", "tv-2"], percent: 18 },
];

export type Combo = {
  id: string;
  title: string;
  /** Short name for buttons, e.g. "Wardrobe + Chest" */
  short: string;
  items: [Product, Product];
  /** Both listed prices added up */
  total: number;
  /** Combo price: its percent off the total, rounded down to the nearest Rs. 10 */
  price: number;
  saving: number;
};

const byId = (id: string) => products.find((p) => p.id === id);

export const combos: Combo[] = COMBO_DEFS.flatMap((def) => {
  const a = byId(def.productIds[0]);
  const b = byId(def.productIds[1]);
  // A combo needs both pieces, each with a listed price
  if (!a || !b || !(Number(a.price) > 0) || !(Number(b.price) > 0)) return [];
  const total = Number(a.price) + Number(b.price);
  const percent = def.percent ?? COMBO_PERCENT;
  const price = Math.floor((total * (1 - percent / 100)) / 10) * 10;
  return [{ id: def.id, title: def.title, short: def.short, items: [a, b] as [Product, Product], total, price, saving: total - price }];
});

/** A combo's own page */
export const comboPath = (combo: Pick<Combo, "id">) => `${COMBO_HREF}/${combo.id}`;

export const comboById = (id: string) => combos.find((c) => c.id === id);

/** Both pieces' names, e.g. "2-Door Wardrobe + 5-Drawer Chest" */
export const comboName = (combo: Combo) => `${combo.items[0].name} + ${combo.items[1].name}`;

/** Warranty line for the combo: mirrors have a shorter warranty */
export function comboWarranty(combo: Combo): string {
  return combo.items.some((p) => /mirror/i.test(p.name)) ? "2-year warranty (mirror 1 year)" : "2-year warranty";
}

/** The biggest saving on any combo, for "Save up to Rs. ..." */
export const bestComboSaving = combos.reduce((m, c) => Math.max(m, c.saving), 0);

/** The combo a product belongs to, with its partner piece */
export function comboForProduct(productId: string): { combo: Combo; partner: Product } | null {
  const combo = combos.find((c) => c.items.some((p) => p.id === productId));
  if (!combo) return null;
  const partner = combo.items[0].id === productId ? combo.items[1] : combo.items[0];
  return { combo, partner };
}

/** A piece's size for display, e.g. 32" × 16" × 72" (or "" if it has none) */
export function pieceSize(p: Product): string {
  const parts = (p.description?.trim() ?? "").split(/\s*[x×]\s*/i).filter(Boolean);
  // Only a real size (2 or 3 measurements), not a written description
  return parts.length >= 2 && parts.length <= 3 && parts.every((s) => /^\d/.test(s)) ? parts.join(" × ") : "";
}

/** WhatsApp message naming the combo and its price */
export function comboWhatsAppMessage(combo: Combo): string {
  const [a, b] = combo.items;
  const name = (p: Product) => (p.code ? `${p.name} (${p.code})` : p.name);
  return `Hello Unisonic, I'm interested in the combo deal: ${name(a)} + ${name(b)} for ${formatRupees(combo.price)}.`;
}

/**
 * Seasonal Offers (Christmas-themed) settings: the ONLY file to edit for this promotion.
 *
 * The promotion switches itself on and off in the visitor's browser using the
 * dates below (Sri Lanka time), so no redeploy is needed when it ends.
 * To turn it off early, set `enabled` to false and deploy.
 */
export const PROMOTION = {
  enabled: true,
  name: "Seasonal Offers",
  // Used before "price", e.g. "Seasonal Offer price Rs. 18,400"
  priceLabel: "Seasonal Offer",
  percentOff: 10,
  // Sri Lanka time (+05:30)
  startsAt: "2026-12-09T00:00:00+05:30",
  endsAt: "2027-01-16T23:59:59+05:30",
  endLabel: "16 January",
  endLabelShort: "16 Jan",
  shopHref: "/seasonal-offers",
  terms:
    "Offer valid until 16 January 2027 on products with a listed price. Not combined with other offers.",
  // The same conditions, short, for the product page's sale line (the date is already in that line)
  termsShort: "listed prices only, not combined with other offers",
} as const;

export function isPromotionActive(now: Date = new Date()): boolean {
  if (!PROMOTION.enabled) return false;
  const time = now.getTime();
  return (
    time >= new Date(PROMOTION.startsAt).getTime() &&
    time <= new Date(PROMOTION.endsAt).getTime()
  );
}

/**
 * Sale price: the listed price less the discount, rounded DOWN to the nearest Rs. 10,
 * so it reads cleanly (Rs. 34,940, not Rs. 34,947) and the saving is never under the
 * advertised percentage.
 */
export function getSalePrice(price: number | string): number {
  return Math.floor((Number(price) * (1 - PROMOTION.percentOff / 100)) / 10) * 10;
}

/** A product's Seasonal Offer price: its own set price if it has one, otherwise the usual discount. */
export function salePriceOf(p: { price: number | string; salePrice?: number }): number {
  return p.salePrice ?? getSalePrice(p.price);
}

// Fixed "en-US" format so prices always read "Rs. 37,400", whatever the
// visitor's browser language (and server and browser render the same text)
export const formatRupees = (price: number | string) =>
  `Rs. ${Number(price).toLocaleString("en-US")}`;

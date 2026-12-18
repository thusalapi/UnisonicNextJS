"use client";

import { usePromotion } from "@/hooks/usePromotion";
import SantaHat from "./SantaHat";
import { PROMOTION, formatRupees, getSalePrice } from "@/lib/promotion";

type PriceTagProps = {
  price?: number | string | null;
  /** The product's own Seasonal Offer price, when it is set by hand */
  salePrice?: number;
  size?: "card" | "page";
  /** Page size only: show the short sale conditions after the sale line */
  showTerms?: boolean;
};

/**
 * Product price. During the promotion, priced products show the old price
 * crossed out, the sale price and the saving in rupees ("You save Rs. ..."),
 * not a percentage badge. "Price on request" items are unchanged.
 */
export default function PriceTag({ price, salePrice, size = "card", showTerms = false }: PriceTagProps) {
  const promoActive = usePromotion();

  if (!price) {
    return size === "page" ? (
      <div className="text-lg text-stone italic">Pricing available on request</div>
    ) : (
      <span className="text-stone text-sm italic">Price on request</span>
    );
  }

  if (!promoActive) {
    return size === "page" ? (
      <div className="text-3xl font-bold text-brand">{formatRupees(price)}</div>
    ) : (
      <span className="text-brand font-semibold text-base">{formatRupees(price)}</span>
    );
  }

  const saleValue = salePrice ?? getSalePrice(price);
  const sale = formatRupees(saleValue);
  const was = formatRupees(price);
  const saving = formatRupees(Number(price) - saleValue);
  // The saving, in a gold tag that wears a small Santa hat on its corner
  const youSave = (
    <span
      className={`relative inline-flex items-center gap-1 rounded-full border border-gold-light bg-[#FFF6E0] text-[#7A5A12] font-bold leading-none whitespace-nowrap ${
        size === "page" ? "px-3 py-1.5 text-sm mt-2 mr-4" : "px-2 py-1 text-[11px] mt-1.5 mr-3.5"
      }`}
    >
      You save {saving}
      {size === "page" && <span className="font-semibold"> · until {PROMOTION.endLabel}</span>}
      <SantaHat
        className={`absolute rotate-[18deg] ${
          size === "page" ? "w-[30px] h-[24px] -right-[15px] -top-[16px]" : "w-[24px] h-[19px] -right-[12px] -top-[13px]"
        }`}
      />
    </span>
  );

  if (size === "page") {
    return (
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl font-bold text-[#B3261E]">{sale}</span>
          <s className="text-lg text-stone" aria-label={`Was ${was}`}>{was}</s>
        </div>
        {youSave}
        <div className="mt-1.5 text-xs font-semibold text-brand">
          🎄 {PROMOTION.priceLabel} price
          {showTerms && <span className="font-normal text-stone"> · {PROMOTION.termsShort}</span>}
        </div>
      </div>
    );
  }

  return (
    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="text-[#B3261E] font-semibold text-base">{sale}</span>
      <s className="text-stone text-xs" aria-label={`Was ${was}`}>{was}</s>
      <span className="basis-full h-0" aria-hidden="true" />
      {youSave}
    </span>
  );
}

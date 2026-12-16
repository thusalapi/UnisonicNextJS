"use client";

import { usePromotion } from "@/hooks/usePromotion";
import SantaHat from "./SantaHat";
import { PROMOTION, formatRupees, getSalePrice } from "@/lib/promotion";

type PriceTagProps = {
  price?: number | string | null;
  size?: "card" | "page";
  /** Page size only: show the short sale conditions after the sale line */
  showTerms?: boolean;
};

/**
 * Product price. During the promotion, priced products show the old price
 * crossed out, the sale price and a "-10%" badge. "Price on request" items
 * are unchanged.
 */
export default function PriceTag({ price, size = "card", showTerms = false }: PriceTagProps) {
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

  const sale = formatRupees(getSalePrice(price));
  const was = formatRupees(price);
  // The -10% badge wears a small Santa hat on its corner during the seasonal offer
  const badge = (
    <span
      className={`relative inline-flex items-center rounded-full bg-[#B3261E] text-white font-bold leading-none ${
        size === "page" ? "px-2.5 py-1 text-xs mt-2 mr-4" : "px-2 py-0.5 text-[11px] mt-1.5 mr-3.5"
      }`}
    >
      -{PROMOTION.percentOff}%
      <SantaHat
        className={`absolute rotate-[18deg] ${
          size === "page" ? "w-[34px] h-[27px] -right-[17px] -top-[19px]" : "w-[28px] h-[22px] -right-[14px] -top-[15px]"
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
          {badge}
        </div>
        <div className="mt-1.5 text-xs font-semibold text-brand">
          🎄 {PROMOTION.priceLabel} price until {PROMOTION.endLabel}
          {showTerms && <span className="font-normal text-stone"> · {PROMOTION.termsShort}</span>}
        </div>
      </div>
    );
  }

  return (
    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="text-[#B3261E] font-semibold text-base">{sale}</span>
      <s className="text-stone text-xs" aria-label={`Was ${was}`}>{was}</s>
      {badge}
    </span>
  );
}

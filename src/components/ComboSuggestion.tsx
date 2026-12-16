"use client";

import Image from "next/image";
import Link from "next/link";
import { usePromotion } from "@/hooks/usePromotion";
import SantaHat from "./SantaHat";
import { comboForProduct, comboPath } from "@/lib/combos";
import { formatRupees } from "@/lib/promotion";

/** Product page: "Save more as a combo", for pieces that are part of a combo deal. */
export default function ComboSuggestion({ productId }: { productId: string }) {
  const active = usePromotion();
  const match = comboForProduct(productId);
  if (!active || !match) return null;
  const { combo, partner } = match;

  return (
    <div className="mt-2 rounded-2xl border-[1.5px] border-dashed border-gold bg-[#FFFBF1] p-4">
      <div className="flex gap-3 items-center">
        <Link
          href={`/products/${partner.category}/${partner.id}`}
          className="relative shrink-0 w-16 h-16 rounded-xl bg-[#E3EADF] overflow-hidden"
          aria-label={partner.name}
        >
          <Image src={partner.image} alt="" fill sizes="64px" className="object-contain p-1" />
        </Link>
        <div className="min-w-0">
          <div className="font-bold text-sm text-charcoal">🎁 Save more as a combo</div>
          <p className="text-[13px] text-stone leading-snug">
            Add the <span className="font-semibold text-charcoal">{partner.name}</span>: both for{" "}
            <span className="font-bold text-[#B3261E]">{formatRupees(combo.price)}</span>
          </p>
          <span className="relative inline-flex mt-1.5 mr-3.5 rounded-full border border-gold-light bg-[#FFF6E0] text-[#7A5A12] font-bold text-[11px] px-2 py-0.5">
            You save {formatRupees(combo.saving)}
            <SantaHat className="absolute rotate-[18deg] w-[22px] h-[17px] -right-[11px] -top-[12px]" />
          </span>
        </div>
      </div>
      <Link
        href={comboPath(combo)}
        className="mt-3 block text-center rounded-xl border-[1.5px] border-brand text-brand hover:bg-brand hover:text-white font-bold text-sm py-2.5 transition-colors"
      >
        See this combo →
      </Link>
    </div>
  );
}

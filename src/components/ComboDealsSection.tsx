"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ComboCard from "./ComboCard";
import { usePromotion } from "@/hooks/usePromotion";
import { COMBO_HREF, bestComboSaving, combos } from "@/lib/combos";
import { PROMOTION, formatRupees } from "@/lib/promotion";

/** How many combos the home page shows: the biggest savings; the rest are on the combo deals page */
const HOME_COUNT = 4;

/** Home page: the combo deals with the biggest savings, under the Seasonal Offers strip, while the offers run. */
export default function ComboDealsSection() {
  const active = usePromotion();
  if (!active || combos.length === 0) return null;
  const shown = [...combos].sort((a, b) => b.saving - a.saving).slice(0, HOME_COUNT);
  const more = combos.length > shown.length;

  return (
    <section aria-labelledby="combo-deals-title" className="bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-5">
          <div>
            <div className="text-[11px] uppercase tracking-widest font-bold text-gold-dark mb-1.5">
              🎁 New · Combo deals · until {PROMOTION.endLabel}
            </div>
            <h2 id="combo-deals-title" className="font-serif text-2xl sm:text-3xl font-semibold text-brand">
              Save up to {formatRupees(bestComboSaving)} with a combo
            </h2>
          </div>
          <Link
            href={COMBO_HREF}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-dark transition-colors"
          >
            See all {combos.length} combos <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {shown.length > 1 && (
          <p className="lg:hidden -mt-2 mb-3 text-xs font-semibold text-stone">
            Swipe for more →
          </p>
        )}
        {/* Phones: swipe, ending with "See all"; desktop: one row of four */}
        <div className="-mx-4 sm:mx-0 overflow-x-auto snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex lg:flex-wrap lg:justify-center gap-4 px-4 sm:px-0 w-max lg:w-auto pb-1">
            {shown.map((c) => (
              <div key={c.id} className="snap-start w-[270px] sm:w-[300px] lg:w-[calc((100%-3rem)/4)]">
                <ComboCard combo={c} compact />
              </div>
            ))}
            {more && (
              <Link
                href={COMBO_HREF}
                className="lg:hidden snap-start w-[180px] shrink-0 rounded-2xl border-2 border-dashed border-cream-300 bg-white/60 flex flex-col items-center justify-center gap-2 text-center px-4 text-brand font-bold hover:border-brand transition-colors"
              >
                <span className="w-11 h-11 rounded-full bg-brand text-white flex items-center justify-center">
                  <ArrowRight size={20} aria-hidden="true" />
                </span>
                See all {combos.length} combos
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { PROMOTION, formatRupees, getSalePrice, isPromotionActive } from "@/lib/promotion";
import { products } from "@/constants";
import tvUnit from "@/assets/images/christmas/sale-tv-unit.webp";
import wardrobe from "@/assets/images/christmas/sale-wardrobe.webp";

const SEEN_KEY = "unisonic-sale-popup-seen";

// The example under the headline: the wardrobe standing in the picture, with its real prices
const example = products.find((p) => p.id === "living-9");

// Hanging baubles: left position, string length, colour, size (fixed, so server and browser match)
const BAUBLES = [
  { left: "29%", string: 38, colour: "bg-[#B3261E]", size: 40 },
  { left: "36%", string: 18, colour: "bg-gold", size: 28 },
  { left: "63%", string: 24, colour: "bg-gold", size: 32 },
  { left: "70%", string: 46, colour: "bg-[#B3261E]", size: 44 },
];

/**
 * The "Christmas savings" announcement shown over the Seasonal Offers page when a visitor
 * arrives from the top banner (?from=banner). Once per visit; closes with
 * "See the deals", the X, Esc or a click outside, revealing the deals underneath.
 */
export default function SalePopup({ itemCount }: { itemCount: number }) {
  const [open, setOpen] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("from") !== "banner") return;

    // Tidy the address so a refresh or a shared link doesn't show it again
    params.delete("from");
    const query = params.toString();
    window.history.replaceState(null, "", window.location.pathname + (query ? `?${query}` : "") + window.location.hash);

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SEEN_KEY) === "1";
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage blocked: just show it this once
    }
    if (seen || !isPromotionActive()) return;

    const ms = new Date(PROMOTION.endsAt).getTime() - Date.now();
    setDaysLeft(Math.max(0, Math.floor(ms / 864e5)));
    setOpen(true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="sale-popup-title"
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="sale-popup p-0 bg-transparent max-w-none max-h-none w-full h-full"
    >
      {open && (
        <div className="min-h-full flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="relative w-full max-w-[520px] h-[600px] sm:h-[680px] bg-[#F6EEDF] rounded-[28px] overflow-hidden shadow-card-hover">
            {/* Decorations */}
            <Image src="/christmas/pine.svg" alt="" aria-hidden="true" width={170} height={155} unoptimized className="absolute left-0 top-0 w-[120px] sm:w-[170px] h-auto pointer-events-none" />
            <Image src="/christmas/pine.svg" alt="" aria-hidden="true" width={170} height={155} unoptimized className="absolute right-0 top-0 w-[120px] sm:w-[170px] h-auto -scale-x-100 pointer-events-none" />
            {BAUBLES.map((b) => (
              <span
                key={b.left}
                aria-hidden="true"
                className="absolute top-0 -translate-x-1/2 flex flex-col items-center pointer-events-none"
                style={{ left: b.left }}
              >
                <span className="w-0.5 bg-gold" style={{ height: b.string }} />
                <span className={`rounded-full ${b.colour}`} style={{ width: b.size * 0.75, height: b.size * 0.75 }} />
              </span>
            ))}

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-white/90 flex items-center justify-center text-charcoal hover:bg-white shadow-card"
            >
              <X size={20} />
            </button>

            {/* Message */}
            <div className="absolute inset-x-0 top-[84px] sm:top-[104px] text-center px-6">
              <div className="text-[11px] sm:text-sm font-bold tracking-[0.22em] text-gold-dark uppercase">
                Unisonic {PROMOTION.name}
              </div>
              <h2 id="sale-popup-title" className="font-serif font-extrabold leading-[0.95]">
                <span className="block max-[339px]:text-[48px] text-[54px] min-[380px]:text-[60px] sm:text-[84px] leading-none text-[#B3261E] mt-1.5">Christmas</span>
                <span className="block text-[42px] sm:text-[54px] leading-none text-brand tracking-[0.12em] mt-1">SAVINGS</span>
              </h2>
              <p className="mt-2.5 text-sm sm:text-base font-semibold text-charcoal">
                on every listed piece · until {PROMOTION.endLabel}
              </p>
              {example && Number(example.price) > 0 && (
                <div className="mx-auto mt-3.5 w-fit rounded-2xl border border-gold-light bg-white/80 px-4 py-2 text-xs sm:text-sm leading-snug">
                  <div className="text-stone">e.g. {example.name}</div>
                  <div className="flex items-baseline justify-center gap-2">
                    <s className="text-stone">{formatRupees(example.price)}</s>
                    <b className="text-[#B3261E] text-[15px] sm:text-base">{formatRupees(getSalePrice(example.price))}</b>
                    <span className="font-bold text-[#7A5A12]">
                      save {formatRupees(Number(example.price) - getSalePrice(example.price))}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Furniture on the floor */}
            <div className="absolute inset-x-0 bottom-0 h-[128px] sm:h-[150px] bg-[#8B5E3C]" />
            <Image src={tvUnit} alt="TV Wall Unit" className="absolute left-6 sm:left-10 bottom-[128px] sm:bottom-[150px] w-[120px] sm:w-[132px] h-auto" />
            <Image src={wardrobe} alt="3-Door Wardrobe with Mirror" className="absolute right-8 sm:right-14 bottom-[128px] sm:bottom-[150px] w-[66px] sm:w-[74px] h-auto" />

            {/* Action */}
            <div className="absolute inset-x-0 bottom-6 sm:bottom-8 text-center">
              <button
                type="button"
                onClick={close}
                autoFocus
                className="inline-flex items-center gap-2 rounded-full bg-[#B3261E] hover:bg-[#9B1F18] text-white font-bold text-base sm:text-lg px-8 py-3.5 transition-colors"
              >
                See the deals <ArrowRight size={18} />
              </button>
              <div className="mt-2.5 text-xs text-cream/90">
                {daysLeft !== null && `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left · `}
                {itemCount} pieces on sale
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

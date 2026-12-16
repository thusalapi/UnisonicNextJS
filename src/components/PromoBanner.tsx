"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { isPromotionActive, PROMOTION } from "@/lib/promotion";

const DISMISS_KEY = "unisonic-promo-dismissed";

// Fairy-light bulb colours: gold, red, green, warm white (repeating)
const BULB_COLOURS = ["#E8C06A", "#E0453A", "#3FA66B", "#FFF4D6"];
const BULB_COUNT = 60; // extra bulbs are simply cut off on narrow screens

/**
 * Thin Seasonal Offers bar fixed above the navbar on every page.
 * While visible it adds `has-promo` to <html>, which moves the navbar and page
 * down by the bar's height (see globals.css). Closing it hides it for the visit.
 */
export default function PromoBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      // Storage unavailable: just show the banner
    }
    if (isPromotionActive() && !dismissed) setVisible(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("has-promo", visible);
    return () => document.documentElement.classList.remove("has-promo");
  }, [visible]);

  if (!visible) return null;

  const close = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <div
      role="region"
      aria-label={PROMOTION.name}
      className="fixed top-0 inset-x-0 z-[55] h-10 bg-brand-dark text-white"
    >
      <div className="max-w-7xl mx-auto h-full px-10 sm:px-6 lg:px-8 flex items-center justify-center gap-2 text-xs sm:text-sm">
        <span aria-hidden="true">🎄</span>
        <Link
          href={`${PROMOTION.shopHref}?from=banner`}
          title={PROMOTION.terms}
          className="truncate hover:underline underline-offset-2"
        >
          <strong className="text-gold-light font-semibold">{PROMOTION.name}:</strong>{" "}
          <span className="sm:hidden">{PROMOTION.percentOff}% off · until {PROMOTION.endLabelShort}</span>
          <span className="hidden sm:inline">
            {PROMOTION.percentOff}% off all listed prices until {PROMOTION.endLabel}.{" "}
            <span className="underline underline-offset-2">Shop now →</span>
          </span>
        </Link>
      </div>
      {/* Twinkling fairy lights along the bottom edge (decorative) */}
      <div
        aria-hidden="true"
        className="fairy-lights pointer-events-none absolute inset-x-0 bottom-0 h-2.5 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0.5 border-t border-white/25" />
        <div className="relative flex justify-between px-2">
          {Array.from({ length: BULB_COUNT }, (_, i) => (
            <span
              key={i}
              className="fairy-bulb mt-0.5 h-[5px] w-[5px] shrink-0 rounded-full"
              style={{
                color: BULB_COLOURS[i % BULB_COLOURS.length],
                backgroundColor: BULB_COLOURS[i % BULB_COLOURS.length],
                animationDelay: `${(i % 6) * 0.35}s`,
              }}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Close Seasonal Offers banner"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

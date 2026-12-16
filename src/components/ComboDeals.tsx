"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "./Breadcrumbs";
import Snowfall from "./Snowfall";
import ComboCard from "./ComboCard";
import { usePromotion } from "@/hooks/usePromotion";
import { COMBO_HREF, bestComboSaving, combos } from "@/lib/combos";
import { PROMOTION, formatRupees, isPromotionActive } from "@/lib/promotion";
import { useEffect, useState } from "react";

function useTimeLeft() {
  const [left, setLeft] = useState<{ days: number; hours: number; mins: number } | null>(null);
  useEffect(() => {
    const end = new Date(PROMOTION.endsAt).getTime();
    const tick = () => {
      const ms = end - Date.now();
      if (ms <= 0) return setLeft(null);
      setLeft({ days: Math.floor(ms / 864e5), hours: Math.floor(ms / 36e5) % 24, mins: Math.floor(ms / 6e4) % 60 });
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return left;
}

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Combo deals", href: COMBO_HREF },
];

/** The /combo-deals page: all combos while the Seasonal Offers run, a short note after. */
export default function ComboDeals() {
  const active = usePromotion();
  const [checked, setChecked] = useState(false);
  const left = useTimeLeft();
  const [highlight, setHighlight] = useState<string | null>(null);

  // Arriving from a combo card (/combo-deals#id): bring that combo into view and outline it
  useEffect(() => {
    const show = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id || !combos.some((c) => c.id === id)) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setHighlight(id);
      window.setTimeout(() => setHighlight(null), 2500);
    };
    const t = window.setTimeout(show, 150);
    window.addEventListener("hashchange", show);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", show);
    };
  }, []);
  useEffect(() => setChecked(true), []);

  if (checked && !active && !isPromotionActive()) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="font-serif text-4xl font-semibold text-charcoal mt-8 mb-4">Our combo deals have ended</h1>
        <p className="text-stone leading-relaxed mb-8">
          Thank you to everyone who shopped with us. Every piece is still made to order in our Piliyandala workshop.
        </p>
        <Link
          href="/products/all"
          className="inline-flex items-center gap-2 rounded-full bg-brand text-white font-semibold px-6 py-3 hover:bg-brand-light transition-colors"
        >
          See all furniture <ArrowRight size={16} />
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="relative bg-gradient-to-br from-brand-dark via-[#123524] to-brand text-white overflow-hidden">
        <Snowfall />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          <div className="mt-8 max-w-2xl">
            <div className="text-xs uppercase tracking-widest font-bold text-gold-light mb-3">
              🎁 {PROMOTION.name} · until {PROMOTION.endLabel}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mb-4">Combo deals</h1>
            <p className="text-[#CFE3D6] leading-relaxed">
              Pair two pieces and save up to {formatRupees(bestComboSaving)}. Made in our Piliyandala workshop,
              ready in 5–7 working days, and delivered free within 25 km.
            </p>
            {left && (
              <div aria-label="Time left in the combo deals" className="mt-6 flex gap-2.5">
                {[
                  { v: left.days, l: left.days === 1 ? "day" : "days" },
                  { v: left.hours, l: "hours" },
                  { v: left.mins, l: "mins" },
                ].map(({ v, l }) => (
                  <div
                    key={l}
                    className="min-w-[70px] text-center rounded-2xl bg-white/[0.08] border border-gold-light/60 backdrop-blur-sm px-3 py-2"
                  >
                    <div className="font-serif text-2xl sm:text-3xl font-bold tabular-nums text-gold-light">
                      {String(v).padStart(2, "0")}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-[#CFE3D6]">{l}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-label="All combo deals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Four per row on laptops (two on tablets), a short last row centred */}
        <div className="flex flex-wrap justify-center gap-5">
          {combos.map((c) => (
            <div
              key={c.id}
              className={`w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)] rounded-2xl transition-shadow duration-500 ${
                highlight === c.id ? "ring-2 ring-gold ring-offset-4 ring-offset-cream" : ""
              }`}
            >
              <ComboCard combo={c} showDetails />
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-stone">
          Combo prices apply when both pieces are bought together, until {PROMOTION.endLabel}. Free delivery within about 25 km of our Kandana showroom or Piliyandala workshop. Not combined with other offers.
        </p>
        <Link
          href={PROMOTION.shopHref}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-dark transition-colors"
        >
          See all single-piece {PROMOTION.name} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}

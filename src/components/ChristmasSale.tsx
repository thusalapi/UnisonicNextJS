"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "@/components/Breadcrumbs";
import Snowfall from "@/components/Snowfall";
import SantaHat from "@/components/SantaHat";
import SalePopup from "@/components/SalePopup";
import ComboMarquee from "@/components/ComboMarquee";
import { COMBO_HREF, bestComboSaving, combos } from "@/lib/combos";
import { products } from "@/constants";
import { Product } from "@/types";
import { productLabel } from "@/utils/productUtils";
import { PROMOTION, formatRupees, getSalePrice, isPromotionActive } from "@/lib/promotion";
import { SITE_URL, buildWhatsAppMessageUrl } from "@/lib/contact";

/** Every product with a listed price is in the sale; "Price on request" items are not. */
const saleItems: Product[] = products.filter((p) => Number(p.price) > 0);
const saving = (p: Product) => Number(p.price) - getSalePrice(p.price);
const byBiggestSaving = (a: Product, b: Product) => saving(b) - saving(a);

const formatCategory = (slug: string) =>
  slug.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());

type Sort = "saving" | "price-asc" | "price-desc";
const SORTS: { value: Sort; label: string }[] = [
  { value: "saving", label: "Biggest saving" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const breadcrumbs = [{ label: "Home", href: "/" }, { label: PROMOTION.name }];

/** Time left until the sale ends, recalculated every 30 seconds. Null once it has ended. */
function useTimeLeft() {
  const [left, setLeft] = useState<{ days: number; hours: number; mins: number } | null>(null);
  useEffect(() => {
    const end = new Date(PROMOTION.endsAt).getTime();
    const tick = () => {
      const ms = end - Date.now();
      if (ms <= 0) return setLeft(null);
      setLeft({
        days: Math.floor(ms / 864e5),
        hours: Math.floor(ms / 36e5) % 24,
        mins: Math.floor(ms / 6e4) % 60,
      });
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return left;
}

function whatsAppFor(p: Product) {
  const url = `${SITE_URL}/products/${p.category}/${p.id}`;
  return buildWhatsAppMessageUrl(
    `Hi Unisonic, I'm interested in ${productLabel(p)} at the ${PROMOTION.priceLabel} price of ${formatRupees(
      getSalePrice(p.price)
    )} (was ${formatRupees(p.price)}). Is it available? ${url}`
  );
}

function SaleCard({ product, featured }: { product: Product; featured?: boolean }) {
  const href = `/products/${product.category}/${product.id}`;
  return (
    <article className="bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-card hover:shadow-card-hover transition-shadow flex flex-col">
      <Link href={href} className="relative block aspect-square bg-[#E3EADF]" aria-label={product.name}>
        <Image
          src={product.image}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 380px, 90vw" : "(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"}
          className="object-contain"
        />
        <span className="absolute top-3 left-2 sm:top-4 sm:left-3 rounded-full bg-[#B3261E] text-white text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 py-1">
          Save {formatRupees(saving(product))}
          <SantaHat className="absolute rotate-[18deg] w-[28px] h-[22px] -right-[13px] -top-[14px]" />
        </span>
      </Link>
      <div className={`${featured ? "p-4" : "p-3"} sm:p-5 flex flex-col gap-1.5 flex-1`}>
        <h3 className={`font-semibold text-charcoal leading-snug ${featured ? "text-lg" : "text-sm sm:text-base line-clamp-2 sm:line-clamp-none"}`}>
          <Link href={href} className="hover:text-brand transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className={`text-xs text-stone ${featured ? "" : "hidden sm:block"}`}>
          {[product.code, formatCategory(product.category)].filter(Boolean).join(" \u00b7 ")}
        </p>
        <div className="flex flex-wrap items-baseline gap-x-2 mt-auto pt-2">
          <span className={`font-serif font-bold text-[#B3261E] ${featured ? "text-2xl" : "text-lg sm:text-xl"}`}>
            {formatRupees(getSalePrice(product.price))}
          </span>
          <s className="text-xs sm:text-sm text-stone" aria-label={`Was ${formatRupees(product.price)}`}>
            {formatRupees(product.price)}
          </s>
        </div>
        <div className="flex gap-2 mt-2 sm:mt-3">
          <a
            href={whatsAppFor(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-[13px] sm:text-sm font-semibold py-2.5 transition-colors"
          >
            <FaWhatsapp aria-hidden="true" /> WhatsApp
          </a>
          <Link
            href={href}
            className={`${featured ? "inline-flex" : "hidden sm:inline-flex"} items-center justify-center rounded-full border border-cream-300 text-sm font-semibold text-charcoal px-4 py-2.5 hover:border-brand hover:text-brand transition-colors`}
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ChristmasSale() {
  const [ended, setEnded] = useState(false);
  const [room, setRoom] = useState<string>("all");
  const [sort, setSort] = useState<Sort>("saving");
  const left = useTimeLeft();

  // Pages are pre-built, so the date is checked in the visitor's browser.
  useEffect(() => {
    setEnded(!isPromotionActive());
  }, []);

  const rooms = useMemo(() => {
    const counts = new Map<string, number>();
    saleItems.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
    return Array.from(counts, ([slug, count]) => ({ slug, count }));
  }, []);

  const featured = useMemo(() => [...saleItems].sort(byBiggestSaving).slice(0, 3), []);

  const shown = useMemo(() => {
    const list = saleItems.filter((p) => room === "all" || p.category === room);
    if (sort === "price-asc") return list.sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "price-desc") return list.sort((a, b) => Number(b.price) - Number(a.price));
    return list.sort(byBiggestSaving);
  }, [room, sort]);

  const measureUrl = buildWhatsAppMessageUrl(
    "Hi Unisonic, I'd like a quote for made-to-measure furniture. My measurements are:"
  );

  if (ended) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="font-serif text-4xl font-semibold text-charcoal mt-8 mb-4">
          Our {PROMOTION.name} have ended
        </h1>
        <p className="text-stone leading-relaxed mb-8">
          Thank you to everyone who shopped with us. Our full range is still made to order in our
          Piliyandala workshop, and we&apos;re happy to quote any size you need.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/products/all"
            className="inline-flex items-center gap-2 rounded-full bg-brand text-white font-semibold px-6 py-3 hover:bg-brand-light transition-colors"
          >
            See all furniture <ArrowRight size={16} />
          </Link>
          <a
            href={measureUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-brand text-brand font-semibold px-6 py-3 hover:bg-brand hover:text-white transition-colors"
          >
            <FaWhatsapp aria-hidden="true" /> Ask on WhatsApp
          </a>
        </div>
      </section>
    );
  }

  return (
    <>
      <SalePopup itemCount={saleItems.length} />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-dark via-[#123524] to-brand text-white overflow-hidden">
        <Snowfall />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-36 lg:pb-40">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          <div className="mt-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-widest font-bold text-gold-light mb-3">
                {PROMOTION.name} · until {PROMOTION.endLabel}
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight mb-4">
                Our seasonal deals
              </h1>
              <p className="text-[#CFE3D6] leading-relaxed">
                Christmas savings on {saleItems.length} pieces made in our Piliyandala workshop. Every
                piece shows how much you save.
              </p>
            </div>
            {left && (
              <div aria-label="Time left in the offers" className="flex gap-2.5">
                {[
                  { v: left.days, l: left.days === 1 ? "day" : "days" },
                  { v: left.hours, l: "hours" },
                  { v: left.mins, l: "mins" },
                ].map(({ v, l }) => (
                  <div
                    key={l}
                    className="min-w-[76px] text-center rounded-2xl bg-white/[0.08] border border-gold-light/60 backdrop-blur-sm px-3 py-2.5"
                  >
                    <div className="font-serif text-3xl font-bold tabular-nums text-gold-light">
                      {String(v).padStart(2, "0")}
                    </div>
                    <div className="text-[11px] uppercase tracking-widest text-[#CFE3D6]">{l}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Biggest savings, overlapping the hero */}
      <section aria-labelledby="best-deals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-28 lg:-mt-32 relative">
        <h2 id="best-deals" className="sr-only">
          Biggest savings
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {featured.map((p) => (
            <SaleCard key={p.id} product={p} featured />
          ))}
        </div>
      </section>

      {/* Combo deals */}
      {combos.length > 0 && (
        <section aria-labelledby="combo-deals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mb-6">
            <div>
              <div className="text-[11px] uppercase tracking-widest font-bold text-gold-dark mb-1.5">🎁 New</div>
              <h2 id="combo-deals" className="font-serif text-3xl font-semibold text-charcoal">
                Combo deals: save up to {formatRupees(bestComboSaving)}
              </h2>
            </div>
            <Link href={COMBO_HREF} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-dark transition-colors">
              Combo deals page <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {/* The combos glide slowly past; pausing on hover, touch, focus or the button */}
          <ComboMarquee combos={combos} />
        </section>
      )}

      {/* All sale items */}
      <section aria-labelledby="all-sale" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <h2 id="all-sale" className="font-serif text-3xl font-semibold text-charcoal">
            All sale items
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label="Filter by room" className="flex gap-2 overflow-x-auto [scrollbar-width:none] -mx-4 px-4 sm:mx-0 sm:px-0">
              {[{ slug: "all", count: saleItems.length }, ...rooms].map(({ slug, count }) => (
                <button
                  key={slug}
                  type="button"
                  aria-pressed={room === slug}
                  onClick={() => setRoom(slug)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                    room === slug
                      ? "bg-brand border-brand text-white"
                      : "bg-white border-cream-300 text-charcoal hover:border-brand"
                  }`}
                >
                  {slug === "all" ? "All" : formatCategory(slug)} {count}
                </button>
              ))}
            </div>
            <label className="sr-only" htmlFor="sale-sort">
              Sort sale items
            </label>
            <select
              id="sale-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-cream-300 bg-white px-4 py-2 text-sm text-charcoal"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  Sort: {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {shown.map((p) => (
            <SaleCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Made to measure */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="rounded-3xl bg-brand text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="font-serif text-2xl font-semibold mb-1">Need a different size?</h2>
            <p className="text-white/80 text-sm">
              Send us your measurements and we&apos;ll quote a made-to-measure piece.
            </p>
          </div>
          <a
            href={measureUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-gold-light text-brand-dark font-semibold px-6 py-3 hover:bg-gold transition-colors"
          >
            <FaWhatsapp aria-hidden="true" /> WhatsApp your measurements
          </a>
        </div>
      </section>

      {/* Terms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <p className="text-xs text-stone leading-relaxed">
          <strong className="text-charcoal">Offer terms:</strong> {PROMOTION.terms} Sale prices apply to
          the standard sizes shown; custom sizes are quoted separately.
        </p>
      </section>
    </>
  );
}

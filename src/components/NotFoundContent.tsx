"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import PriceTag from "./PriceTag";
import { categories, products } from "@/constants";
import { usePromotion } from "@/hooks/usePromotion";
import { PROMOTION, salePriceOf } from "@/lib/promotion";
import { buildWhatsAppMessageUrl } from "@/lib/contact";

// Pieces with a listed price, biggest saving first (also the highest prices)
const picks = products
  .filter((p) => Number(p.price) > 0)
  .sort((a, b) => Number(b.price) - salePriceOf(b) - (Number(a.price) - salePriceOf(a)))
  .slice(0, 4);

const rooms = categories.filter((c) => c.slug !== "all");

const whatsAppUrl = buildWhatsAppMessageUrl(
  "Hello Unisonic, I couldn't find a page on your website. Can you help me?"
);

/** Page-not-found body: gets people back to products, the offers and WhatsApp. */
export default function NotFoundContent() {
  const promoActive = usePromotion();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-gold-dark">Error 404</p>
      <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-brand mt-2 mb-3">
        We couldn&apos;t find that page
      </h1>
      <p className="text-stone text-base sm:text-lg max-w-xl mb-7">
        It may have moved, or the link was typed wrong. Here are some good places to start.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-bold text-white hover:bg-brand-light transition-colors"
        >
          Browse all products <ArrowRight size={18} aria-hidden="true" />
        </Link>
        {promoActive && (
          <Link
            href={PROMOTION.shopHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B3261E] px-6 py-3.5 font-bold text-white hover:bg-[#8F1E18] transition-colors"
          >
            🎄 See {PROMOTION.name}
          </Link>
        )}
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl border-2 border-brand px-6 py-3 font-bold text-brand hover:bg-brand hover:text-white transition-colors"
        >
          Go to homepage
        </Link>
      </div>

      <h2 className="text-sm font-bold text-charcoal mb-3">Shop by room</h2>
      <div className="flex flex-wrap gap-2 mb-10">
        {rooms.map((c) => (
          <Link
            key={c.slug}
            href={`/products/${c.slug}`}
            className="rounded-full border border-[#D9D2C3] bg-white px-4 py-2 text-sm font-semibold text-brand hover:border-brand transition-colors"
          >
            {c.name}
          </Link>
        ))}
      </div>

      <h2 className="text-sm font-bold text-charcoal mb-3">
        {promoActive ? "Biggest savings right now" : "Popular pieces"}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
        {picks.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.category}/${p.id}`}
            className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
          >
            <div className="relative aspect-square bg-[#E3EADF]">
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 640px) 240px, 50vw"
                className="object-contain p-2"
              />
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold leading-snug line-clamp-2 min-h-[2.5em] text-charcoal">
                {p.name}
              </h3>
              <div className="mt-1">
                <PriceTag price={p.price} salePrice={p.salePrice} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-card">
        <div>
          <p className="font-bold text-charcoal">Looking for something?</p>
          <p className="text-sm text-stone">Ask us on WhatsApp and we&apos;ll help you find it.</p>
        </div>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1EBE5A] transition-colors"
        >
          <FaWhatsapp size={18} aria-hidden="true" /> WhatsApp
        </a>
      </div>
    </div>
  );
}

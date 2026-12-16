"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone, Truck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "./Breadcrumbs";
import SantaHat from "./SantaHat";
import ComboCard from "./ComboCard";
import MobileContactBar from "./MobileContactBar";
import { usePromotion } from "@/hooks/usePromotion";
import { ENQUIRY_EMAIL, PHONE_DISPLAY, PHONE_TEL, READY_IN, SITE_URL, buildWhatsAppMessageUrl } from "@/lib/contact";
import { PROMOTION, formatRupees, isPromotionActive } from "@/lib/promotion";
import {
  COMBO_HREF,
  comboName,
  comboPath,
  comboWarranty,
  comboWhatsAppMessage,
  combos,
  pieceSize,
  type Combo,
} from "@/lib/combos";

type View = "both" | 0 | 1;

/** A combo's own page: both pieces, what's included, the combo price and how to order. */
export default function ComboDetail({ combo }: { combo: Combo }) {
  const active = usePromotion();
  const [checked, setChecked] = useState(false);
  const [view, setView] = useState<View>("both");
  useEffect(() => setChecked(true), []);

  const [a, b] = combo.items;
  const name = comboName(combo);
  const pieceHref = (p: (typeof combo.items)[number]) => `/products/${p.category}/${p.id}`;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Combo deals", href: COMBO_HREF },
    { label: combo.short, href: comboPath(combo) },
  ];

  if (checked && !active && !isPromotionActive()) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="font-serif text-4xl font-semibold text-charcoal mt-8 mb-4">This combo deal has ended</h1>
        <p className="text-stone leading-relaxed mb-8">Both pieces are still available separately, made to order in our Piliyandala workshop.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {[a, b].map((p) => (
            <Link key={p.id} href={pieceHref(p)} className="inline-flex items-center gap-2 rounded-full border border-brand text-brand font-semibold px-5 py-2.5 hover:bg-brand hover:text-white transition-colors">
              {p.name} <ArrowRight size={16} />
            </Link>
          ))}
        </div>
      </section>
    );
  }

  const pageUrl = `${SITE_URL}${comboPath(combo)}`;
  const emailUrl =
    `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(`Combo enquiry: ${name}`)}` +
    `&body=${encodeURIComponent(`Hi Unisonic,\n\nI'm interested in the combo deal: ${name} for ${formatRupees(combo.price)}.\n${pageUrl}\n\n`)}`;
  const others = combos.filter((c) => c.id !== combo.id);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={breadcrumbs} backOnMobile />
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-10 items-start">
        {/* Photos */}
        <div>
          <div className="relative aspect-[5/4] rounded-2xl overflow-hidden bg-[#E3EADF]">
            {view === "both" ? (
              <div className="absolute inset-0 grid grid-cols-2">
                {[a, b].map((p) => (
                  <div key={p.id} className="relative">
                    <Image src={p.image} alt={p.name} fill priority sizes="(min-width: 1024px) 320px, 50vw" className="object-contain p-3 sm:p-5" />
                  </div>
                ))}
                <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-brand font-bold text-2xl flex items-center justify-center shadow-card">
                  +
                </span>
              </div>
            ) : (
              <Image src={combo.items[view].image} alt={combo.items[view].name} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-contain p-4" />
            )}
            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 rounded-full bg-[#B3261E] text-white text-xs sm:text-sm font-bold px-3 py-1.5">
              Save {formatRupees(combo.saving)}
              <SantaHat className="absolute rotate-[18deg] w-[30px] h-[24px] -right-[14px] -top-[15px]" />
            </span>
            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 rounded-full bg-brand-dark text-gold-light text-[10px] sm:text-[11px] font-extrabold tracking-[0.12em] px-2.5 py-1.5">
              🎁 COMBO
            </span>
          </div>
          {/* Thumbnails: both, or each piece alone */}
          <div className="mt-3 flex gap-2.5" role="group" aria-label="Choose a photo">
            {(["both", 0, 1] as View[]).map((v) => (
              <button
                key={String(v)}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                aria-label={v === "both" ? "Both pieces" : combo.items[v].name}
                className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#E3EADF] overflow-hidden border-2 transition-colors ${
                  view === v ? "border-brand" : "border-transparent hover:border-cream-300"
                }`}
              >
                {v === "both" ? (
                  <span className="absolute inset-0 grid grid-cols-2">
                    {[a, b].map((p) => (
                      <span key={p.id} className="relative">
                        <Image src={p.image} alt="" fill sizes="48px" className="object-contain p-1" />
                      </span>
                    ))}
                  </span>
                ) : (
                  <Image src={combo.items[v].image} alt="" fill sizes="96px" className="object-contain p-1.5" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="bg-white rounded-2xl shadow-card p-5 sm:p-7">
          <div className="text-[11px] uppercase tracking-[0.14em] font-bold text-brand-light">
            🎁 {combo.title} · {PROMOTION.name}
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-brand leading-tight mt-2">{name}</h1>
          <p className="text-[13px] text-stone mt-1">
            Codes <span className="font-semibold text-charcoal">{[a.code, b.code].filter(Boolean).join(" + ")}</span>
          </p>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5">
            <span className="text-sm text-stone">Both for</span>
            <span className="font-serif font-bold text-[#B3261E] text-3xl sm:text-4xl">{formatRupees(combo.price)}</span>
            <s className="text-stone" aria-label={`Separately ${formatRupees(combo.total)}`}>{formatRupees(combo.total)}</s>
          </div>
          <span className="relative inline-flex mt-2 mr-4 rounded-full border border-gold-light bg-[#FFF6E0] text-[#7A5A12] font-bold text-sm px-3 py-1.5">
            You save {formatRupees(combo.saving)} · until {PROMOTION.endLabel}
            <SantaHat className="absolute rotate-[18deg] w-[28px] h-[22px] -right-[14px] -top-[15px]" />
          </span>

          {/* What's included */}
          <div className="mt-5 rounded-xl border border-cream-300">
            <div className="px-4 py-2.5 border-b border-cream-300 text-[11px] uppercase tracking-[0.14em] font-bold text-stone">
              This combo includes
            </div>
            <ul>
              {[a, b].map((p) => (
                <li key={p.id} className="flex items-center gap-3 px-4 py-3 border-b last:border-b-0 border-cream-200">
                  <span className="relative shrink-0 w-14 h-14 rounded-lg bg-[#E3EADF] overflow-hidden">
                    <Image src={p.image} alt="" fill sizes="56px" className="object-contain p-1" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-sm text-charcoal">1 × {p.name}</span>
                    <span className="block text-xs text-stone">{[p.code, pieceSize(p)].filter(Boolean).join(" · ")}</span>
                    <span className="mt-0.5 flex items-baseline justify-between gap-2">
                      <Link href={pieceHref(p)} className="text-xs font-semibold text-brand-light underline underline-offset-2 hover:text-brand">
                        View piece
                      </Link>
                      <span className="text-sm text-stone">{formatRupees(p.price)}</span>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[`${READY_IN}`, "Free delivery within 25 km", comboWarranty(combo)].map((t, i) => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F6EC] text-[#14532D] text-xs sm:text-sm font-semibold px-3 py-1.5">
                {i === 0 && <Truck size={15} aria-hidden="true" />}
                {t}
              </span>
            ))}
          </div>

          <a
            href={buildWhatsAppMessageUrl(comboWhatsAppMessage(combo))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 w-full rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold py-3.5 transition-colors"
          >
            <FaWhatsapp size={20} aria-hidden="true" /> Enquire on WhatsApp
          </a>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <a href={PHONE_TEL} className="flex items-center justify-center gap-2 border border-brand text-brand py-3 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors">
              <Phone size={16} aria-hidden="true" /> Call<span className="hidden sm:inline"> {PHONE_DISPLAY}</span>
            </a>
            <a href={emailUrl} className="flex items-center justify-center gap-2 border border-brand text-brand py-3 rounded-xl text-sm font-medium hover:bg-brand-50 transition-colors">
              <Mail size={16} aria-hidden="true" /> Email<span className="hidden sm:inline"> Us</span>
            </a>
          </div>
          <p className="mt-4 text-xs text-stone">
            Combo price when both pieces are bought together, until {PROMOTION.endLabel}. Free delivery within about 25 km of our
            Kandana showroom or Piliyandala workshop. Not combined with other offers.
          </p>
        </div>
      </section>

      {others.length > 0 && (
        <section aria-labelledby="more-combos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
            <h2 id="more-combos" className="font-serif text-2xl sm:text-3xl font-semibold text-brand">More combo deals</h2>
            <Link href={COMBO_HREF} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-dark">
              All combo deals <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="-mx-4 sm:mx-0 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex sm:grid sm:grid-cols-3 gap-4 w-max sm:w-auto px-4 sm:px-0 pb-1">
              {others.map((c) => (
                <div key={c.id} className="snap-start w-[270px] sm:w-auto">
                  <ComboCard combo={c} compact />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Phones: price bar at the bottom, like product pages */}
      <MobileContactBar
        price={combo.price}
        wasPrice={combo.total}
        priceNote="for both"
        whatsappUrl={buildWhatsAppMessageUrl(comboWhatsAppMessage(combo))}
      />
    </>
  );
}

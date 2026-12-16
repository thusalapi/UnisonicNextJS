import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import SantaHat from "./SantaHat";
import { buildWhatsAppMessageUrl } from "@/lib/contact";
import { formatRupees } from "@/lib/promotion";
import { comboPath, comboWhatsAppMessage, pieceSize, type Combo } from "@/lib/combos";

type Props = {
  combo: Combo;
  /** Home page: small card; the whole card opens this combo on the combo deals page */
  compact?: boolean;
  /** Show a "Details" button to the combo's own page */
  showDetails?: boolean;
  /** Leave out the card's id (for repeated copies, e.g. in a scrolling row) */
  noId?: boolean;
};

/**
 * One combo deal, in the same style as the Seasonal Offers sale cards: both photos with a "+",
 * the red "Save Rs." badge with the Santa hat, each piece's size and price, the combo price and
 * a WhatsApp button that names the combo.
 */
export default function ComboCard({ combo, compact = false, showDetails = false, noId = false }: Props) {
  const [a, b] = combo.items;
  const href = (p: (typeof combo.items)[number]) => `/products/${p.category}/${p.id}`;
  const comboHref = comboPath(combo);

  if (compact) {
    return (
      <article className="group relative h-full flex flex-col bg-white text-charcoal rounded-2xl overflow-hidden shadow-card">
        <div className="relative grid grid-cols-2 bg-[#E3EADF] h-[130px] sm:h-[170px]">
          {[a, b].map((p) => (
            <div key={p.id} className="relative">
              <Image src={p.image} alt="" fill sizes="(min-width: 640px) 180px, 40vw" className="object-contain p-2" />
            </div>
          ))}
          <PlusSign />
        </div>
        <div className="flex-1 flex flex-col p-4">
          <div className="text-[10.5px] uppercase tracking-[0.14em] font-bold text-brand-light">🎁 {combo.title}</div>
          <h3 className="font-serif font-semibold text-brand leading-snug mt-1 mb-2 text-[15px]">
            {/* The link covers the whole card */}
            <Link
              href={comboHref}
              className="group-hover:underline underline-offset-2 after:absolute after:inset-0 after:content-['']"
            >
              {a.name} + {b.name}
            </Link>
          </h3>
          <div className="mt-auto pt-2">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-extrabold text-[#B3261E] text-lg">{formatRupees(combo.price)}</span>
              <s className="text-xs text-stone" aria-label={`Separately ${formatRupees(combo.total)}`}>
                {formatRupees(combo.total)}
              </s>
              <span className="text-xs text-stone">for both</span>
            </div>
            <span className="relative inline-flex mt-2 mr-3.5 rounded-full border border-gold-light bg-[#FFF6E0] text-[#7A5A12] font-bold text-xs px-2.5 py-1">
              You save {formatRupees(combo.saving)}
              <SantaHat className="absolute rotate-[18deg] w-[24px] h-[19px] -right-[12px] -top-[13px]" />
            </span>
            <div aria-hidden="true" className="mt-3 text-sm font-bold text-brand">
              See this combo <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      id={noId ? undefined : combo.id}
      className="relative h-full bg-white rounded-2xl overflow-hidden border border-cream-300 shadow-card hover:shadow-card-hover transition-shadow flex flex-col scroll-mt-36"
    >
      <div className="relative grid grid-cols-2 aspect-[5/4] bg-[#E3EADF]">
        {/* The photos open the combo's own page, with both pieces */}
        <Link href={comboHref} className="absolute inset-0 grid grid-cols-2" aria-label={`${a.name} + ${b.name} combo`}>
          {[a, b].map((p) => (
            <span key={p.id} className="relative block">
              <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 160px, (min-width: 640px) 22vw, 45vw" className="object-contain p-1" />
            </span>
          ))}
        </Link>
        <PlusSign />
        <span className="absolute top-3 left-2 sm:top-4 sm:left-3 rounded-full bg-[#B3261E] text-white text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 py-1">
          Save {formatRupees(combo.saving)}
          <SantaHat className="absolute rotate-[18deg] w-[28px] h-[22px] -right-[13px] -top-[14px]" />
        </span>
        <span className="absolute top-3 right-2 sm:top-4 sm:right-3 rounded-full bg-brand-dark text-gold-light text-[10px] font-extrabold tracking-[0.12em] px-2.5 py-1">
          🎁 COMBO
        </span>
      </div>
      <div className="p-4 sm:p-5 flex flex-col gap-1.5 flex-1">
        <h3 className="font-semibold text-charcoal leading-snug text-base sm:text-lg">
          <Link href={comboHref} className="hover:text-brand transition-colors">
            {a.name} + {b.name}
          </Link>
        </h3>
        <p className="text-xs text-stone">
          {[a.code, b.code].filter(Boolean).join(" + ")} · {combo.title}
        </p>
        <ul className="mt-1.5 space-y-2 text-[13px] text-stone">
          {[a, b].map((p) => (
            <li key={p.id} className="flex justify-between gap-3">
              <span className="min-w-0">
                <Link href={href(p)} className="text-charcoal underline decoration-cream-300 underline-offset-2 hover:text-brand hover:decoration-brand">
                  {p.name}
                </Link>
                {pieceSize(p) && <span className="block text-xs">{pieceSize(p)}</span>}
              </span>
              <span className="shrink-0">{formatRupees(p.price)}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-baseline gap-x-2 mt-auto pt-3">
          <span className="text-xs text-stone">Both for</span>
          <span className="font-serif font-bold text-[#B3261E] text-2xl">{formatRupees(combo.price)}</span>
          <s className="text-xs sm:text-sm text-stone" aria-label={`Separately ${formatRupees(combo.total)}`}>
            {formatRupees(combo.total)}
          </s>
        </div>
        <div className="flex gap-2 mt-2 sm:mt-3">
          <a
            href={buildWhatsAppMessageUrl(comboWhatsAppMessage(combo))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about the ${a.name} and ${b.name} combo on WhatsApp`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-[13px] sm:text-sm font-semibold py-2.5 transition-colors"
          >
            <FaWhatsapp aria-hidden="true" /> WhatsApp
          </a>
          {showDetails && (
            <Link
              href={comboHref}
              className="inline-flex items-center justify-center rounded-full border border-cream-300 text-sm font-semibold text-charcoal px-4 py-2.5 hover:border-brand hover:text-brand transition-colors"
            >
              Details
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function PlusSign() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-brand font-bold text-lg flex items-center justify-center shadow-card"
    >
      +
    </span>
  );
}

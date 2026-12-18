"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import logo from "../../public/logo.png";
import { PHONE_TEL, buildWhatsAppMessageUrl, SITE_URL } from "@/lib/contact";
import { getChatPrompt, getPageWhatsAppUrl, type ChatPrompt } from "@/lib/chatPrompts";
import { setPageWhatsAppUrl } from "@/lib/pageWhatsApp";
import { getConsent } from "@/lib/consent";
import { PROMOTION, formatRupees, getSalePrice } from "@/lib/promotion";
import { usePromotion } from "@/hooks/usePromotion";

/** Product pages (/products/<category>/<id>) and combo pages (/combo-deals/<id>) show their own dock with the price. */
const isProductPage = (path: string | null) =>
  /^\/(products\/[^/]+\/[^/]+|combo-deals\/[^/]+)\/?$/.test(path ?? "");

/** The chat card shows once per visit (browser tab session). */
const BUBBLE_SEEN_KEY = "unisonic-chat-bubble-seen";
const BUBBLE_VISIBLE_MS = 20000;
const TYPING_MS = 900;

type Props = {
  /** Product page only: its price ("" or 0 = price on request) and ready-made WhatsApp link */
  price?: number | string;
  whatsappUrl?: string;
  /** Product page: its own Seasonal Offer price, when it is set by hand */
  salePrice?: number;
  /** Combo pages: the price shown is already final; this is the price before the saving */
  wasPrice?: number;
  /** Words after the price, e.g. "for both" */
  priceNote?: string;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Slides the contact buttons away while the visitor scrolls down to read, and
 * brings them back when they scroll up or stop. Never hides with reduced motion.
 */
function useHideOnScrollDown() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let lastY = window.scrollY;
    let idle: ReturnType<typeof setTimeout> | undefined;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 120);
        lastY = y;
      }
      clearTimeout(idle);
      idle = setTimeout(() => setHidden(false), 900);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(idle);
    };
  }, []);

  return hidden;
}

type CardStage = "hidden" | "teaser" | "typing" | "shown";

/**
 * Runs the page's chat card, once per visit, never over the cookie bar or another popup:
 * - Pages with a teaser (home): a one-line greeting beside the button after a few
 *   seconds; tapping it, or scrolling past the hero, opens the full card.
 * - Other pages: the full card after its delay or once the visitor has scrolled part
 *   of the page. The full card starts with a moment of "typing" dots.
 */
function useChatCard(prompt: ChatPrompt | null) {
  const [stage, setStage] = useState<CardStage>("hidden");
  const controls = useRef<{ expand: () => void; close: () => void } | null>(null);

  useEffect(() => {
    setStage("hidden");
    controls.current = null;
    if (!prompt) return;
    const seenKey = prompt.seenKey ?? BUBBLE_SEEN_KEY;
    try {
      if (sessionStorage.getItem(seenKey)) return;
    } catch {
      return;
    }

    let phase: "waiting" | "teaser" | "full" | "closed" = "waiting";
    let retrying = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    // Wait while the cookie bar (no choice yet) or any popup dialog is on screen.
    const blocked = () => getConsent() === null || Boolean(document.querySelector("dialog[open]"));
    const markSeen = () => {
      try {
        sessionStorage.setItem(seenKey, "1");
      } catch {
        // Fine: it may show again on the next page.
      }
    };
    const retry = (fn: () => void) => {
      if (retrying) return;
      retrying = true;
      later(() => {
        retrying = false;
        fn();
      }, 2000);
    };
    const close = () => {
      phase = "closed";
      setStage("hidden");
    };

    const openFull = () => {
      if (phase === "full" || phase === "closed") return;
      if (blocked()) return retry(openFull);
      markSeen();
      phase = "full";
      if (prefersReducedMotion()) {
        setStage("shown");
      } else {
        setStage("typing");
        later(() => setStage("shown"), TYPING_MS);
      }
      later(close, BUBBLE_VISIBLE_MS);
    };

    const openTeaser = () => {
      if (phase !== "waiting") return;
      if (blocked()) return retry(openTeaser);
      markSeen();
      phase = "teaser";
      setStage("teaser");
      later(() => phase === "teaser" && close(), BUBBLE_VISIBLE_MS);
    };

    controls.current = { expand: openFull, close };
    if (prompt.teaser) later(openTeaser, prompt.teaserDelayMs ?? 3000);
    if (prompt.delayMs !== undefined) later(openFull, prompt.delayMs);

    const onScroll = () => {
      if (prompt.scrollScreens !== undefined) {
        if (window.scrollY >= window.innerHeight * prompt.scrollScreens) openFull();
        return;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= prompt.scrollShare) openFull();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      phase = "closed";
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
    };
  }, [prompt]);

  const close = () => (controls.current ? controls.current.close() : setStage("hidden"));
  const expand = () => controls.current?.expand();
  return [stage, close, expand] as const;
}

/**
 * Phone-only contact buttons (hidden from 768px up, where the floating side rail is shown).
 * - Product pages: a floating dock with the price, a call button and "Ask" on WhatsApp.
 * - Everywhere else: a round WhatsApp button that opens the chat in one tap, plus a
 *   chat card once per visit whose words fit the page (see lib/chatPrompts.ts).
 *   Calling stays one tap away in the header.
 */
export default function MobileContactBar({ price, salePrice, whatsappUrl, wasPrice, priceNote }: Props) {
  const pathname = usePathname();
  const promoActive = usePromotion();
  const forProduct = whatsappUrl !== undefined;
  const skip = !forProduct && isProductPage(pathname);
  const hidden = useHideOnScrollDown();
  const prompt = useMemo(
    () => (forProduct || skip ? null : getChatPrompt(pathname)),
    [forProduct, skip, pathname]
  );
  const [stage, closeCard, expandCard] = useChatCard(prompt);

  // Product pages: the desktop side rail's WhatsApp icon sends this product's message too
  useEffect(() => {
    if (!forProduct || !whatsappUrl) return;
    setPageWhatsAppUrl(whatsappUrl);
    return () => setPageWhatsAppUrl(null);
  }, [forProduct, whatsappUrl]);

  // The site-wide button steps aside on product pages, which render their own dock.
  if (skip) return null;

  const slide = `transition-all duration-300 ease-out motion-reduce:transition-none ${
    hidden ? "translate-y-[140%] opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
  }`;

  if (forProduct) {
    const hasPrice = Number(price) > 0;
    return (
      <>
        {/* Space at the end of the page so the dock never covers the footer */}
        <div className="h-[84px] md:hidden" aria-hidden="true" />
        <div
          role="region"
          aria-label={wasPrice ? "Contact Unisonic about this combo" : "Contact Unisonic about this product"}
          className={`md:hidden fixed inset-x-2.5 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-full bg-white/90 backdrop-blur-md border border-white/70 shadow-[0_8px_28px_rgba(0,0,0,0.22)] py-1.5 pr-1.5 pl-5 flex items-center gap-2 ${slide}`}
        >
          <div className="flex-1 min-w-0 leading-tight">
            {hasPrice && wasPrice ? (
              <>
                <div className="text-[17px] font-bold text-[#B3261E] whitespace-nowrap">
                  {formatRupees(price as number)}
                  {priceNote && <span className="ml-1.5 text-[11px] font-medium text-stone">{priceNote}</span>}
                </div>
                <div className="text-[11px] text-stone whitespace-nowrap">
                  <s>{formatRupees(wasPrice)}</s> · to {PROMOTION.endLabelShort}
                </div>
              </>
            ) : hasPrice ? (
              promoActive ? (
                <>
                  <div className="text-[17px] font-bold text-[#B3261E]">
                    {formatRupees(salePrice ?? getSalePrice(price as number | string))}
                  </div>
                  <div className="text-[11px] text-stone whitespace-nowrap">
                    <s>{formatRupees(price as number | string)}</s> · to {PROMOTION.endLabelShort}
                  </div>
                </>
              ) : (
                <div className="text-[17px] font-bold text-brand">{formatRupees(price as number | string)}</div>
              )
            ) : (
              <div className="text-sm font-semibold text-charcoal">Price on request</div>
            )}
          </div>
          <a
            href={PHONE_TEL}
            aria-label="Call Unisonic"
            className="w-11 h-11 shrink-0 rounded-full border border-cream-300 bg-white text-brand flex items-center justify-center"
          >
            <Phone size={19} aria-hidden="true" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={wasPrice ? "Ask about this combo on WhatsApp" : "Ask about this product on WhatsApp"}
            className="h-11 shrink-0 rounded-full bg-[#15803D] text-white px-5 flex items-center gap-2 font-bold text-[15px]"
          >
            <FaWhatsapp size={19} aria-hidden="true" />
            Ask
          </a>
        </div>
      </>
    );
  }

  const chatUrl = getPageWhatsAppUrl(pathname);
  const pageLink = `${SITE_URL}${pathname ?? ""}`;
  const waLink = (message: string) => buildWhatsAppMessageUrl(`${message} (${pageLink})`);

  return (
    <div className={`md:hidden fixed right-3.5 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 ${slide}`}>
      {prompt?.teaser && stage === "teaser" && (
        <div className="chat-card absolute right-[66px] bottom-2 flex items-center rounded-2xl rounded-br-md bg-white shadow-[0_6px_22px_rgba(0,0,0,0.22)] whitespace-nowrap">
          <button
            type="button"
            onClick={expandCard}
            className="py-2.5 pl-3.5 pr-1 text-[13.5px] font-semibold text-charcoal"
          >
            {prompt.teaser}
          </button>
          <button
            type="button"
            onClick={closeCard}
            aria-label="Close message"
            className="w-8 h-8 mr-0.5 rounded-full flex items-center justify-center text-stone"
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      )}
      {prompt && (stage === "typing" || stage === "shown") && (
        <div
          role="dialog"
          aria-label="Message from Unisonic"
          className={`chat-card absolute right-0 bottom-[72px] rounded-2xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] px-3 pt-2.5 pb-3 ${
            stage === "typing" ? "w-[150px]" : "w-[min(262px,calc(100vw-2.5rem))]"
          }`}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Image src={logo} alt="Unisonic" className="h-[15px] w-auto" sizes="72px" />
            {stage === "shown" && (
              <>
                <span className="flex items-center gap-1 text-[10.5px] font-semibold text-[#15803D]">
                  <span className="w-[7px] h-[7px] rounded-full bg-[#22C55E]" aria-hidden="true" />
                  on WhatsApp
                </span>
                <button
                  type="button"
                  onClick={closeCard}
                  aria-label="Close message"
                  className="ml-auto -mr-1 w-7 h-7 rounded-full flex items-center justify-center text-stone hover:bg-cream"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          {stage === "typing" ? (
            <div className="chat-typing inline-flex gap-1 rounded-[4px_14px_14px_14px] bg-[#E7F6EC] px-3.5 py-3" aria-label="Typing">
              <i /><i /><i />
            </div>
          ) : (
            <>
              <a
                href={waLink(prompt.message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeCard}
                className="chat-msg block rounded-[4px_14px_14px_14px] bg-[#E7F6EC] px-3 py-2.5 text-[13px] leading-snug text-[#1f2a22]"
              >
                <span className="block font-semibold text-[13.5px]">{prompt.title}</span>
                {prompt.text}
              </a>
              {prompt.choices ? (
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {prompt.choices.map((c) => (
                    <a
                      key={c.label}
                      href={waLink(c.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeCard}
                      className="rounded-full border border-[#15803D] text-[#15803D] text-xs font-semibold px-2.5 py-1.5 active:bg-[#E7F6EC]"
                    >
                      {c.label}
                    </a>
                  ))}
                </div>
              ) : (
                <a
                  href={waLink(prompt.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeCard}
                  className="mt-2.5 flex items-center justify-center gap-2 rounded-full bg-[#15803D] text-white text-[13px] font-bold px-3 py-2.5"
                >
                  <FaWhatsapp size={16} aria-hidden="true" />
                  {prompt.cta ?? "Chat with us"}
                </a>
              )}
            </>
          )}
          {/* Pointer down to the WhatsApp button */}
          <span className="absolute right-[22px] -bottom-[7px] w-3.5 h-3.5 bg-white rotate-45 rounded-[2px]" aria-hidden="true" />
        </div>
      )}
      <a
        href={chatUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Unisonic on WhatsApp"
        className="w-14 h-14 rounded-full bg-[#15803D] text-white flex items-center justify-center shadow-[0_8px_22px_rgba(21,128,61,0.45)]"
      >
        <FaWhatsapp size={30} aria-hidden="true" />
      </a>
    </div>
  );
}

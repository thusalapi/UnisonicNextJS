"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Snowfall from "./Snowfall";
import PriceTag from "./PriceTag";
import { products } from "@/constants";
import { usePromotion } from "@/hooks/usePromotion";
import { PROMOTION, formatRupees, salePriceOf } from "@/lib/promotion";
import { bestComboSaving } from "@/lib/combos";

// Offer pieces, biggest saving first
const saleItems = products
  .filter((p) => Number(p.price) > 0)
  .sort((a, b) => Number(b.price) - salePriceOf(b) - (Number(a.price) - salePriceOf(a)));

// The biggest saving this season, on a single piece or a combo, for the heading ("Save up to Rs. ...")
const bestSaving = Math.max(
  saleItems.length ? Number(saleItems[0].price) - salePriceOf(saleItems[0]) : 0,
  bestComboSaving
);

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

const GLIDE_SPEED = 28; // px per second
const RESUME_AFTER_TOUCH_MS = 2500;

/**
 * Moves the row slowly and endlessly to the left (two copies of the cards, wrapped
 * exactly at one copy's width, so the loop has no jump). Pauses while a mouse,
 * finger or keyboard focus is on it, lets a finger drag it, and only runs while
 * the strip is on screen. Returns false for visitors who ask for reduced motion.
 */
function useGlide(track: React.RefObject<HTMLDivElement>, enabled: boolean) {
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!enabled || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setMoving(true);

    let x = 0;
    let last = performance.now();
    let paused = false;
    let onScreen = true;
    let frame = 0;
    let resume: ReturnType<typeof setTimeout> | undefined;
    let touchX: number | null = null;
    let dragged = 0;

    // Width of one copy: where the second copy starts
    const period = () => {
      const half = el.children.length / 2;
      const second = el.children[half] as HTMLElement | undefined;
      return second ? second.offsetLeft - (el.children[0] as HTMLElement).offsetLeft : 0;
    };
    const wrap = () => {
      const w = period();
      if (w > 0) {
        while (-x >= w) x += w;
        while (x > 0) x -= w;
      }
    };
    const draw = () => {
      el.style.transform = `translate3d(${x}px,0,0)`;
    };

    const loop = (now: number) => {
      const dt = Math.min(now - last, 64); // no jump after a hidden tab
      last = now;
      if (!paused && onScreen && touchX === null) {
        x -= (GLIDE_SPEED * dt) / 1000;
        wrap();
        draw();
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const pause = () => {
      clearTimeout(resume);
      paused = true;
    };
    const resumeSoon = (ms: number) => {
      clearTimeout(resume);
      resume = setTimeout(() => (paused = false), ms);
    };

    const onEnter = () => pause();
    const onLeave = () => resumeSoon(0);
    const onTouchStart = (e: TouchEvent) => {
      pause();
      touchX = e.touches[0].clientX;
      dragged = 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchX === null) return;
      const dx = e.touches[0].clientX - touchX;
      touchX = e.touches[0].clientX;
      dragged += Math.abs(dx);
      x += dx;
      wrap();
      draw();
    };
    const onTouchEnd = () => {
      touchX = null;
      resumeSoon(RESUME_AFTER_TOUCH_MS);
    };
    // A drag is not a tap: don't open the product the finger started on
    const onClick = (e: MouseEvent) => {
      if (dragged > 8) {
        e.preventDefault();
        dragged = 0;
      }
    };

    const io = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting));
    io.observe(el);

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("focusin", onEnter);
    el.addEventListener("focusout", onLeave);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    el.addEventListener("click", onClick, true);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(resume);
      io.disconnect();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("focusin", onEnter);
      el.removeEventListener("focusout", onLeave);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("click", onClick, true);
      el.style.transform = "";
    };
  }, [track, enabled]);

  return moving;
}

/**
 * Home-page panel under the hero while the Seasonal Offers run: countdown and the
 * best deals (swipe on phones, a row of four on desktop). Hides itself afterwards.
 */
export default function SeasonalOffersStrip() {
  const active = usePromotion();
  const left = useTimeLeft();
  const trackRef = useRef<HTMLDivElement>(null);
  const moving = useGlide(trackRef, active);
  if (!active) return null;

  // Gliding: two copies of the cards (the second hidden from screen readers and
  // the keyboard). Reduced motion: one copy in a row that can be swiped by hand.
  const cards = moving ? [...saleItems.slice(0, 8), ...saleItems.slice(0, 8)] : saleItems.slice(0, 8);

  return (
    <section
      aria-labelledby="offers-strip-title"
      className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-[#123524] to-brand text-white"
    >
      <Snowfall />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-5">
          <div>
            <div className="text-[11px] uppercase tracking-widest font-bold text-gold-light mb-1.5">
              🎄 {PROMOTION.name} · until {PROMOTION.endLabel}
            </div>
            <h2 id="offers-strip-title" className="font-serif text-2xl sm:text-3xl font-semibold">
              Save up to {formatRupees(bestSaving)} this season
            </h2>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            {left && (
              <div aria-label="Time left in the offers" className="flex gap-1.5">
                {[
                  { v: left.days, l: "days" },
                  { v: left.hours, l: "hrs" },
                  { v: left.mins, l: "min" },
                ].map(({ v, l }) => (
                  <div
                    key={l}
                    className="min-w-[46px] text-center rounded-lg border border-gold-light/60 bg-white/[0.06] px-2 py-1"
                  >
                    <div className="font-serif text-lg font-semibold leading-none text-gold-light tabular-nums">
                      {String(v).padStart(2, "0")}
                    </div>
                    <div className="text-[9px] uppercase tracking-widest text-[#CFE3D6] mt-0.5">{l}</div>
                  </div>
                ))}
              </div>
            )}
            <Link
              href={PROMOTION.shopHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold text-gold-light hover:text-white transition-colors"
            >
              See all {saleItems.length} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* A slow endless glide of the best deals */}
        <div
          className={`-mx-4 sm:-mx-6 lg:-mx-8 ${
            moving
              ? "overflow-hidden"
              : "overflow-x-auto snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }`}
        >
          <div
            ref={trackRef}
            className="flex w-max gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 pb-1 will-change-transform"
          >
            {cards.map((p, i) => {
              const copy = i >= 8;
              return (
                <Link
                  key={`${p.id}-${i}`}
                  href={`/products/${p.category}/${p.id}`}
                  aria-hidden={copy || undefined}
                  tabIndex={copy ? -1 : undefined}
                  draggable={false}
                  className="snap-start shrink-0 w-[150px] sm:w-[200px] lg:w-[240px] bg-white text-charcoal rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow select-none"
                >
                  <div className="relative aspect-square bg-[#E3EADF]">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      draggable={false}
                      sizes="(min-width: 1024px) 240px, (min-width: 640px) 200px, 150px"
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold leading-snug line-clamp-2 min-h-[2.5em]">{p.name}</h3>
                    <div className="mt-1">
                      <PriceTag price={p.price} salePrice={p.salePrice} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

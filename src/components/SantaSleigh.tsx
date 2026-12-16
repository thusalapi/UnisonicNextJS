"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePromotion } from "@/hooks/usePromotion";

/** Pixels per second: phones a little slower, wider screens a little quicker */
const SPEED_PHONE = 58;
const SPEED_WIDE = 70;
/** First pass after the page opens, and the pause between passes */
const FIRST_DELAY_MS = 3000;
const PAUSE_MS = 11000;

/**
 * Santa's sleigh flies along the green Seasonal Offers banner (rendered inside
 * PromoBanner, under its words). He moves at a steady speed, so a pass takes about
 * 9 seconds on a phone and longer on wider screens, with a pause between passes.
 * Two layers (sleigh, reindeer) move at their own rhythm so it feels alive. It never
 * blocks a tap and is hidden for visitors who ask for reduced motion.
 */
export default function SantaSleigh() {
  const active = usePromotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!active || !el || typeof el.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let flight: Animation | undefined;
    let stopped = false;

    const fly = () => {
      if (stopped) return;
      const w = el.offsetWidth;
      const from = -w * 1.1;
      const to = window.innerWidth + w * 0.1;
      const speed = window.innerWidth < 768 ? SPEED_PHONE : SPEED_WIDE;
      const duration = ((to - from) / speed) * 1000;
      flight = el.animate(
        [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }],
        { duration, easing: "linear" }
      );
      flight.onfinish = () => {
        timer = setTimeout(fly, PAUSE_MS);
      };
    };

    timer = setTimeout(fly, FIRST_DELAY_MS);
    return () => {
      stopped = true;
      clearTimeout(timer);
      flight?.cancel();
    };
  }, [active]);

  if (!active) return null;
  return (
    <div ref={ref} className="santa-fly" aria-hidden="true">
      <div className="santa-fly__layer santa-fly__sleigh">
        <Image src="/christmas/santa-sleigh.webp" alt="" fill unoptimized sizes="120px" />
      </div>
      <div className="santa-fly__layer santa-fly__reindeer">
        <Image src="/christmas/santa-reindeer.webp" alt="" fill unoptimized sizes="120px" />
      </div>
    </div>
  );
}

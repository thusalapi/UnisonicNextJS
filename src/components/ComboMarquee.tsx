"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import ComboCard from "./ComboCard";
import type { Combo } from "@/lib/combos";

/** Seconds each card takes to pass by: slow enough to read */
const SECONDS_PER_CARD = 7;
/** After a finger lets go, wait this long before moving again */
const RESUME_AFTER_TOUCH_MS = 3500;

/**
 * Seasonal Offers page: the combo deals glide slowly past in an endless loop.
 * It pauses while the pointer is over it, while it is touched, and while a card
 * has keyboard focus; the button beside it stops or starts it. Visitors who ask
 * for less motion get the still layout instead.
 */
export default function ComboMarquee({ combos }: { combos: Combo[] }) {
  const [reduced, setReduced] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [touched, setTouched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      clearTimeout(timer.current);
    };
  }, []);

  // The second copy is only for the loop: keep it out of reach of keyboards and screen readers
  useEffect(() => {
    trackRef.current?.querySelectorAll("[data-copy]").forEach((el) => el.setAttribute("inert", ""));
  }, [reduced, combos]);

  if (reduced || combos.length < 2) {
    return (
      <div className="flex flex-wrap justify-center gap-5">
        {combos.map((c) => (
          <div key={c.id} className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]">
            <ComboCard combo={c} showDetails />
          </div>
        ))}
      </div>
    );
  }

  const holdForTouch = () => {
    clearTimeout(timer.current);
    setTouched(true);
  };
  const releaseTouch = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setTouched(false), RESUME_AFTER_TOUCH_MS);
  };
  const paused = stopped || touched;

  // The list twice in a row; moving left by one list's width loops without a jump
  const row = (copy: boolean) =>
    combos.map((c) => (
      <div key={`${copy ? "b" : "a"}-${c.id}`} className="shrink-0 w-[280px] sm:w-[300px] pr-4 sm:pr-5" aria-hidden={copy || undefined} data-copy={copy || undefined}>
        <ComboCard combo={c} showDetails noId={copy} />
      </div>
    ));

  return (
    <div>
      <div
        className="combo-marquee -mx-4 sm:mx-0 overflow-hidden py-1"
        onTouchStart={holdForTouch}
        onTouchEnd={releaseTouch}
        onTouchCancel={releaseTouch}
      >
        <div
          ref={trackRef}
          className={`combo-marquee__track flex w-max items-stretch pl-4 sm:pl-0 ${paused ? "is-paused" : ""}`}
          style={{ animationDuration: `${combos.length * SECONDS_PER_CARD}s` }}
        >
          {row(false)}
          {row(true)}
        </div>
      </div>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setStopped((v) => !v)}
          aria-pressed={stopped}
          className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-white px-3 py-1.5 text-xs font-semibold text-brand hover:bg-cream transition-colors"
        >
          {stopped ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          {stopped ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}

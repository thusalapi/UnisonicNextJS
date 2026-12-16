"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import logo from "../../public/logo.png";

const SEEN_KEY = "unisonic-loader-seen";
const FOUNDED = 1995;
const MIN_MS = 1650; // halves snap together, years counter, glint, seam and handles play in this time
const MAX_MS = 1650; // the doors always open on time (about 2.5 s in total), even if images are still loading
const LEAVE_MS = 850; // doors unlatch and swing open while the logo flies into the navbar

/**
 * Loading screen shown once per visit, about 2.5 seconds in total. The Unisonic logo's grey and green halves slide in
 * and snap together at the slash, a gold glint passes over it, and the years since 1995
 * count up underneath. Then a gold seam and handles appear, the cream screen unlatches and
 * swings open like two wardrobe doors, and the logo flies up into the navbar logo's place.
 *
 * The inline script runs before the page is drawn: if the loader was already shown in this
 * visit it adds `ul-seen` to <html>, which hides it with no flash. The counter is pure CSS,
 * so it runs from the first frame, before the page's JavaScript is ready.
 */
export default function PageLoader() {
  const [state, setState] = useState<"show" | "leaving" | "gone">("show");
  const markRef = useRef<HTMLDivElement>(null);
  const years = new Date().getFullYear() - FOUNDED;

  useEffect(() => {
    // Decided once, before the page was drawn, by the inline script below
    // (reading storage here instead would break when React runs effects twice in development)
    const seen = document.documentElement.classList.contains("ul-seen");
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage unavailable: it will simply show again next time
    }
    if (seen) {
      setState("gone");
      return;
    }

    let finished = false;
    const timers: number[] = [];
    let frame = 0;
    let target: HTMLElement | null = null;

    const finish = () => {
      if (finished) return;
      finished = true;
      const mark = markRef.current;
      target = document.querySelector<HTMLElement>("[data-site-logo]");
      const to = target?.getBoundingClientRect();
      const from = mark?.getBoundingClientRect();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (mark && target && to && from && to.width > 0 && from.width > 0 && !reduced) {
        // Fly: move and shrink the loader's logo onto the navbar logo. The navbar logo is
        // measured again on every frame, so the logo still lands exactly if the navbar moves
        // during the flight (e.g. the Christmas banner pushing it down on a slow phone).
        const logoEl = target;
        logoEl.style.visibility = "hidden";
        mark.style.transformOrigin = "0 0";
        const flyStart = performance.now() + 60;
        const flyMs = LEAVE_MS - 100;
        const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        const step = () => {
          const t = Math.min(1, Math.max(0, (performance.now() - flyStart) / flyMs));
          const p = ease(t);
          const now = logoEl.getBoundingClientRect();
          const scale = 1 + (now.width / from.width - 1) * p;
          mark.style.transform = `translate(${(now.left - from.left) * p}px, ${(now.top - from.top) * p}px) scale(${scale})`;
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      }
      setState("leaving");
      timers.push(
        window.setTimeout(() => {
          if (target) target.style.visibility = "";
          setState("gone");
        }, LEAVE_MS + 50)
      );
    };

    // The inline script stamps the moment the loader started playing (on screen, not in a
    // background tab). Wait for the animation and the page load, up to MAX_MS from then.
    const since = () =>
      performance.now() - ((window as Window & { __ulStart?: number }).__ulStart ?? performance.now());
    const afterAnimation = () =>
      timers.push(window.setTimeout(finish, Math.max(0, MIN_MS - since())));
    const arm = () => {
      if (document.readyState === "complete") afterAnimation();
      else window.addEventListener("load", afterAnimation, { once: true });
      timers.push(window.setTimeout(finish, Math.max(0, MAX_MS - since())));
    };
    // Opened in a background tab: the CSS animation is paused (see the inline script), so
    // only start the clock once the visitor actually looks at the tab.
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", onVisible);
      arm();
    };
    if (document.documentElement.classList.contains("ul-wait")) {
      document.addEventListener("visibilitychange", onVisible);
    } else {
      arm();
    }

    return () => {
      window.removeEventListener("load", afterAnimation);
      document.removeEventListener("visibilitychange", onVisible);
      timers.forEach(clearTimeout);
      cancelAnimationFrame(frame);
      if (target) target.style.visibility = "";
    };
  }, []);

  if (state === "gone") return null;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var d=document,h=d.documentElement;window.__ulStart=performance.now();try{if(sessionStorage.getItem("${SEEN_KEY}")==="1")h.classList.add("ul-seen")}catch(e){}if(d.visibilityState==="hidden"){h.classList.add("ul-wait");d.addEventListener("visibilitychange",function f(){if(d.visibilityState==="visible"){d.removeEventListener("visibilitychange",f);window.__ulStart=performance.now();h.classList.remove("ul-wait")}})}})()`,
        }}
      />
      <div className={`ul-loader${state === "leaving" ? " ul-leaving" : ""}`} aria-hidden="true">
        <div className="ul-door ul-door-left">
          <i className="ul-handle" />
        </div>
        <div className="ul-door ul-door-right">
          <i className="ul-handle" />
        </div>
        <div className="ul-seam" />
        <div className="ul-center">
          <div className="ul-mark" ref={markRef}>
            <div className="ul-snap">
              <Image src={logo} alt="" priority className="ul-ghost" />
              <Image src={logo} alt="" priority className="ul-half ul-left" />
              <Image src={logo} alt="" priority className="ul-half ul-right" />
              <span className="ul-shine" />
            </div>
          </div>
          <p className="ul-years">
            <span
              className="ul-count"
              style={{ "--ul-years": years } as React.CSSProperties}
              suppressHydrationWarning
            />{" "}
            years of craftsmanship &middot; since {FOUNDED}
          </p>
        </div>
      </div>
    </>
  );
}

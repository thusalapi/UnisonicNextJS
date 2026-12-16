"use client";

import { useEffect, useRef } from "react";

// Gold line drawings of our pieces, drawn along the bottom of the footer.
// x positions are for the desktop row; phones show three pieces, re-spaced.
const Wardrobe = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="0" y="14" width="110" height="110" rx="2" />
    <line x1="37" y1="14" x2="37" y2="124" />
    <line x1="73" y1="14" x2="73" y2="124" />
    <line x1="30" y1="60" x2="30" y2="74" />
    <line x1="44" y1="60" x2="44" y2="74" />
    <line x1="80" y1="60" x2="80" y2="74" />
  </g>
);
const Bookshelf = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="0" y="20" width="70" height="104" rx="2" />
    <line x1="0" y1="46" x2="70" y2="46" />
    <line x1="0" y1="72" x2="70" y2="72" />
    <line x1="0" y1="98" x2="70" y2="98" />
    <line x1="12" y1="28" x2="12" y2="46" />
    <line x1="20" y1="31" x2="20" y2="46" />
    <line x1="28" y1="26" x2="28" y2="46" />
  </g>
);
const TvUnit = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="0" y="34" width="200" height="56" rx="2" />
    <rect x="25" y="96" width="150" height="28" rx="2" />
    <line x1="100" y1="96" x2="100" y2="124" />
    <circle cx="90" cy="110" r="1.5" />
    <circle cx="110" cy="110" r="1.5" />
  </g>
);
const Desk = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M0 84 H150 M6 84 V124 M144 84 V124" />
    <rect x="106" y="88" width="34" height="36" rx="1" />
    <line x1="106" y1="100" x2="140" y2="100" />
    <line x1="106" y1="112" x2="140" y2="112" />
    <path d="M40 84 V56 H90 V84 M60 56 V48" />
  </g>
);
const Pantry = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="0" y="10" width="90" height="114" rx="2" />
    <line x1="45" y1="10" x2="45" y2="124" />
    <line x1="0" y1="70" x2="90" y2="70" />
    <line x1="38" y1="36" x2="38" y2="48" />
    <line x1="52" y1="36" x2="52" y2="48" />
    <line x1="38" y1="88" x2="38" y2="100" />
    <line x1="52" y1="88" x2="52" y2="100" />
  </g>
);
const DressingTable = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M0 124 V86 H80 V124" />
    <path d="M15 86 V40 A25 25 0 0 1 65 40 V86" />
    <line x1="0" y1="100" x2="80" y2="100" />
  </g>
);

const STAGGER = 0.9; // s between pieces
const DRAW = 1.4; // s to draw one line
const HOLD = 5000; // ms the finished drawing stays
const FADE = 800; // ms

/**
 * Draws the pieces one by one, holds, fades and draws again, only while the
 * footer is on screen. Visitors who ask for reduced motion see the finished drawing.
 */
export default function FooterScene() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = wrap.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const svgs = Array.from(root.querySelectorAll("svg"));
    const shapes = (g: Element) =>
      Array.from(g.querySelectorAll<SVGGeometryElement>("rect, line, path, circle"));

    // Hide every line by dashing it to its own length
    svgs.forEach((svg) =>
      svg.querySelectorAll<SVGGeometryElement>("g rect, g line, g path, g circle").forEach((el) => {
        const len = Math.ceil(el.getTotalLength()) + 1;
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      })
    );

    let timer: ReturnType<typeof setTimeout> | undefined;
    let raf = 0;
    let running = false;

    const reset = () => {
      svgs.forEach((svg) =>
        svg.querySelectorAll<SVGGElement>(":scope > g").forEach((g) => {
          g.style.transition = "none";
          g.style.opacity = "1";
          shapes(g).forEach((el) => {
            el.style.transition = "none";
            el.style.strokeDashoffset = el.style.strokeDasharray;
          });
        })
      );
    };

    const cycle = () => {
      reset();
      let pieces = 0;
      raf = requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          svgs.forEach((svg) => {
            const groups = Array.from(svg.querySelectorAll<SVGGElement>(":scope > g"));
            pieces = Math.max(pieces, groups.length);
            groups.forEach((g, i) =>
              shapes(g).forEach((el, j) => {
                el.style.transition = `stroke-dashoffset ${DRAW}s ease ${i * STAGGER + j * 0.08}s`;
                el.style.strokeDashoffset = "0";
              })
            );
          });
          timer = setTimeout(() => {
            svgs.forEach((svg) =>
              svg.querySelectorAll<SVGGElement>(":scope > g").forEach((g) => {
                g.style.transition = `opacity ${FADE}ms ease`;
                g.style.opacity = "0";
              })
            );
            timer = setTimeout(() => running && cycle(), FADE + 400);
          }, (pieces * STAGGER + DRAW) * 1000 + HOLD);
        })
      );
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        cycle();
      } else if (!entry.isIntersecting && running) {
        running = false;
        clearTimeout(timer);
        cancelAnimationFrame(raf);
        reset();
      }
    });
    io.observe(root);

    return () => {
      running = false;
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  const lines =
    "[&_g_*]:fill-none [&_g_*]:stroke-gold-light [&_g_*]:[stroke-width:1.6] [&_g_*]:[stroke-linecap:round] [&_g_*]:[stroke-linejoin:round] opacity-80";

  return (
    <div ref={wrap} aria-hidden="true" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 select-none pointer-events-none">
      {/* Desktop and tablet: six pieces */}
      <svg viewBox="0 0 1000 126" className={`hidden sm:block w-full h-auto max-h-[130px] ${lines}`}>
        <line x1="0" y1="124.5" x2="1000" y2="124.5" stroke="rgba(255,255,255,0.15)" />
        <Wardrobe x={40} />
        <Bookshelf x={200} />
        <TvUnit x={320} />
        <Desk x={570} />
        <Pantry x={770} />
        <DressingTable x={900} />
      </svg>
      {/* Phones: three pieces, bigger */}
      <svg viewBox="0 0 470 126" className={`sm:hidden w-full h-auto max-h-[105px] ${lines}`}>
        <line x1="0" y1="124.5" x2="470" y2="124.5" stroke="rgba(255,255,255,0.15)" />
        <Wardrobe x={10} />
        <TvUnit x={140} />
        <Pantry x={370} />
      </svg>
    </div>
  );
}

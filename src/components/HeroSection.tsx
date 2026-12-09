"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import ImageSkeleton from "./ImageSkeleton";

import slide1 from "../assets/images/hero/hero-1.jpg";
import slide2 from "../assets/images/hero/hero-2.jpg";
import slide3 from "../assets/images/hero/hero-3.jpg";

const slides = [
  {
    image: slide1,
    eyebrow: "Office & Workspace",
    title: "Where Productivity\nMeets Design",
    description: "Precision-crafted office furniture built to inspire.",
    cta: { label: "Shop Office", href: "/products/office" },
  },
  {
    image: slide2,
    eyebrow: "Pantry & Kitchen",
    title: "Your Kitchen,\nPerfectly Organised",
    description: "Custom pantry cupboards tailored to your space.",
    cta: { label: "Shop Pantry", href: "/products/pantry-cupboard" },
  },
  {
    image: slide3,
    eyebrow: "Bespoke Creations",
    title: "Crafted to Your\nExact Vision",
    description: "Completely custom furniture made to order.",
    cta: { label: "Explore Custom", href: "/products/custom-made" },
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [loadedImages, setLoadedImages] = useState<boolean[]>(
    new Array(slides.length).fill(false)
  );

  const goTo = (index: number) => {
    if (animating || index === current) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 600);
  };

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = () => goTo((current + 1) % slides.length);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => {
      const arr = [...prev];
      arr[index] = true;
      return arr;
    });
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-charcoal-900">
      {/* Slides */}
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div key={i} className="relative w-full h-full flex-shrink-0">
            {!loadedImages[i] && (
              <ImageSkeleton className="absolute inset-0 w-full h-full" />
            )}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className={`object-cover transition-opacity duration-500 ${
                loadedImages[i] ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => handleImageLoad(i)}
              priority={i === 0}
            />
            {/* Gradient overlay — premium dark tint */}
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/80 via-charcoal-900/50 to-transparent" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div
            key={current}
            className="max-w-xl animate-fade-in-up"
          >
            <div className="text-gold text-xs uppercase tracking-widest font-semibold mb-4">
              {slides[current].eyebrow}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-5 whitespace-pre-line">
              {slides[current].title}
            </h1>
            <p className="text-white/70 text-base sm:text-lg mb-8 max-w-sm leading-relaxed">
              {slides[current].description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={slides[current].cta.href}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-charcoal font-semibold text-sm rounded-full hover:bg-cream-200 transition-colors"
              >
                {slides[current].cta.label}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/products/all"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/40 text-white font-medium text-sm rounded-full hover:bg-white/10 transition-colors"
              >
                All Collections
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-4 min-[521px]:right-[calc(clamp(0.75rem,2.5vw,3rem)+clamp(2.75rem,3.2vw,3.5rem)+1.5rem)] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight size={20} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-20 min-[521px]:bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? "w-8 h-2 bg-gold"
                : "w-2 h-2 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-20 right-6 min-[521px]:bottom-8 min-[521px]:right-8 text-white/40 text-xs font-mono">
        {String(current + 1).padStart(2, "0")} /{" "}
        {String(slides.length).padStart(2, "0")}
      </div>
    </div>
  );
};

export default HeroSection;

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { getConsent, setConsent } from "@/lib/consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show the banner if the visitor hasn't made a choice yet.
    if (getConsent() === null) setVisible(true);
  }, []);

  const handleChoice = (value: "granted" | "denied") => {
    setConsent(value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-[76px] md:bottom-0 z-[100] p-3 sm:p-6"
    >
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-cream-300 shadow-card-hover p-3.5 sm:p-6">
        <div className="flex flex-row items-center gap-3 sm:gap-5">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="hidden sm:flex w-10 h-10 rounded-xl bg-brand/10 items-center justify-center flex-shrink-0">
              <Cookie size={18} className="text-brand" />
            </div>
            <p className="text-xs sm:text-sm text-stone leading-relaxed">
              <span className="sm:hidden">We use cookies to measure our site and ads. </span>
              <span className="hidden sm:inline">
                We use cookies to understand how visitors use our site, to measure
                our Facebook and Instagram ads, and to improve your experience.
                These cookies are only set if you accept. Read our{" "}
              </span>
              <Link
                href="/privacy-policy"
                className="text-brand font-semibold underline underline-offset-2 hover:text-gold transition-colors"
              >
                <span className="sm:hidden">Privacy</span>
                <span className="hidden sm:inline">Privacy &amp; Cookie Policy</span>
              </Link>
              <span className="hidden sm:inline">.</span>
            </p>
          </div>
          <div className="flex gap-2 sm:gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              className="px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full border border-cream-300 text-xs sm:text-sm font-semibold text-charcoal hover:bg-cream transition-colors"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => handleChoice("granted")}
              className="px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full bg-brand text-white text-xs sm:text-sm font-semibold hover:bg-brand-dark transition-colors"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

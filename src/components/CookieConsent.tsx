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
      className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6"
    >
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-cream-300 shadow-card-hover p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="flex items-start gap-3 flex-1">
            <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0">
              <Cookie size={18} className="text-brand" />
            </div>
            <p className="text-sm text-stone leading-relaxed">
              We use cookies to understand how visitors use our site and to
              improve your experience. Analytics cookies are only set if you
              accept. Read our{" "}
              <Link
                href="/privacy-policy"
                className="text-brand font-semibold underline underline-offset-2 hover:text-gold transition-colors"
              >
                Privacy &amp; Cookie Policy
              </Link>
              .
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              className="px-5 py-2.5 rounded-full border border-cream-300 text-sm font-semibold text-charcoal hover:bg-cream transition-colors"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => handleChoice("granted")}
              className="px-5 py-2.5 rounded-full bg-brand text-white text-sm font-semibold hover:bg-brand-dark transition-colors"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

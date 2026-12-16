"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCw } from "lucide-react";
import { PHONE_DISPLAY, buildWhatsAppMessageUrl } from "@/lib/contact";

/**
 * Shown when a page fails while loading. Kept free of the menu and footer, so it
 * still works if one of those is what failed.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <header className="bg-white border-b border-[#EEE] px-4 sm:px-8 py-4">
        <Link href="/" aria-label="Unisonic home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Unisonic" className="h-9 w-auto" />
        </Link>
      </header>
      <main className="flex-grow flex items-center justify-center px-6 py-16">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand">
            <RotateCw size={28} aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-brand mb-3">Something went wrong</h1>
          <p className="text-stone mb-7">
            Sorry, this page didn&apos;t load properly. Please try again. If it keeps happening, message
            us and we&apos;ll help.
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-xl bg-brand px-6 py-3.5 font-bold text-white hover:bg-brand-light transition-colors"
            >
              Try again
            </button>
            <Link
              href="/"
              className="rounded-xl border-2 border-brand px-6 py-3 font-bold text-brand hover:bg-brand hover:text-white transition-colors"
            >
              Go to homepage
            </Link>
          </div>
          <p className="mt-7 text-sm text-stone">
            WhatsApp us:{" "}
            <a
              href={buildWhatsAppMessageUrl("Hello Unisonic, a page on your website didn't load. Can you help me?")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand hover:underline"
            >
              {PHONE_DISPLAY}
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}

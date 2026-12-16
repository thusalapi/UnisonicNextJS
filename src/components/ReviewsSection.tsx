"use client";

import { useEffect, useRef, useState } from "react";
import { Star, ArrowUpRight, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import {
  customerReviews,
  GOOGLE_RATING,
  GOOGLE_REVIEWS_URL,
  type CustomerReview,
} from "@/constants/reviews";

function Stars({ value, size = 14 }: { value: number; size?: number }) {
  // Gold stars filled to `value` out of 5 (supports part stars, e.g. 4.6)
  const pct = Math.max(0, Math.min(5, value)) * 20;
  return (
    <span className="relative inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
      <span className="flex gap-0.5 text-gold/25">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
        ))}
      </span>
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${pct}%` }}>
        <span className="flex gap-0.5 text-gold w-max">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
          ))}
        </span>
      </span>
    </span>
  );
}

function ReviewCard({
  review,
  copy,
  onOpen,
}: {
  review: CustomerReview;
  copy?: boolean;
  onOpen: (review: CustomerReview) => void;
}) {
  return (
    <li aria-hidden={copy ? true : undefined} className="w-[280px] sm:w-[340px] shrink-0 mr-5 snap-start">
      <button
        type="button"
        onClick={() => onOpen(review)}
        tabIndex={copy ? -1 : undefined}
        aria-label={copy ? undefined : `Read the full review from ${review.name}`}
        className="w-full h-full text-left bg-white text-charcoal rounded-2xl p-5 sm:p-6 flex flex-col gap-3 shadow-card hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand transition-shadow cursor-pointer"
      >
        <span className="flex items-center justify-between w-full">
          <Stars value={review.stars} />
          <FcGoogle size={18} aria-hidden="true" className="flex-shrink-0" />
        </span>
        <span className="text-sm leading-relaxed text-charcoal-700 line-clamp-4">
          &ldquo;{review.text}&rdquo;
        </span>
        <span className="flex items-center gap-3 mt-auto pt-1 min-w-0 w-full">
          <span
            className="w-8 h-8 rounded-full bg-brand text-white text-xs font-semibold flex items-center justify-center flex-shrink-0"
            aria-hidden="true"
          >
            {review.name.charAt(0)}
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-charcoal truncate">{review.name}</span>
            <span className="block text-xs text-stone truncate">{review.work}</span>
          </span>
        </span>
      </button>
    </li>
  );
}

/**
 * One row of the moving wall. The cards are repeated so the loop is seamless;
 * screen readers get each review once (the repeats are hidden from them). The row pauses on hover, touch and
 * keyboard focus, and stands still (swipeable) for visitors who prefer reduced motion.
 * Styles: "reviews-*" in globals.css.
 */
function ReviewRow({
  reviews,
  reverse,
  onOpen,
}: {
  reviews: CustomerReview[];
  reverse?: boolean;
  onOpen: (review: CustomerReview) => void;
}) {
  // Each half of the loop must be wider than the widest screen, so short rows are
  // repeated until a half holds at least 8 cards (8 x 360px = 2880px).
  const half: CustomerReview[] = [];
  while (reviews.length > 0 && half.length < 8) half.push(...reviews);
  const cards = [...half, ...half];

  return (
    <div className="reviews-row">
      <ul
        className={`reviews-track${reverse ? " reviews-track--reverse" : ""}`}
        style={{ ["--reviews-duration" as string]: `${half.length * 12}s` }}
      >
        {cards.map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} copy={i >= reviews.length} onOpen={onOpen} />
        ))}
      </ul>
    </div>
  );
}

/** "Loved by homes and offices": real Google reviews on the home page, as a gently moving wall. */
export default function ReviewsSection() {
  // Newest reviews start both rows: 1st, 3rd, 5th... on top; 2nd, 4th, 6th... below
  const topRow = customerReviews.filter((_, i) => i % 2 === 0);
  const bottomRow = customerReviews.filter((_, i) => i % 2 === 1);

  // The review shown in the popup (null = closed)
  const [open, setOpen] = useState<CustomerReview | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    // Stop the page scrolling behind the popup
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <section
      className={`bg-[#F3EDE2] text-charcoal overflow-hidden${open ? " reviews-paused" : ""}`}
      aria-labelledby="reviews-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="text-xs text-gold-dark uppercase tracking-widest font-semibold mb-3">
              Customer reviews
            </div>
            <h2 id="reviews-title" className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-3">
              Loved by homes and offices
            </h2>
            <p className="text-stone text-sm max-w-xl leading-relaxed">
              Words from families and businesses we have designed and built for, taken
              from our Google reviews.
            </p>
          </div>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group self-start md:self-auto flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-card hover:shadow-card-hover transition-shadow"
          >
            <FcGoogle size={30} aria-hidden="true" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-semibold text-charcoal leading-none">
                  {GOOGLE_RATING.toFixed(1)}
                </span>
                <Stars value={GOOGLE_RATING} size={15} />
              </div>
              <div className="mt-1 text-xs text-stone flex items-center gap-1 group-hover:text-brand transition-colors">
                Read all reviews on Google <ArrowUpRight size={13} />
              </div>
            </div>
          </a>
        </div>
      </div>

      <div className="space-y-5 pb-16 lg:pb-20">
        <ReviewRow reviews={topRow} onOpen={setOpen} />
        <ReviewRow reviews={bottomRow} reverse onOpen={setOpen} />
      </div>

      {/* Full review popup: closes with the X, Esc, or a tap outside the box */}
      <dialog
        ref={dialogRef}
        aria-labelledby="review-dialog-name"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        className="reviews-dialog p-0 bg-transparent max-w-none max-h-none w-full h-full"
      >
        {open && (
          <div className="min-h-full flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
            <div className="relative w-full max-w-lg bg-white text-charcoal rounded-3xl p-7 sm:p-9 shadow-card-hover">
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close review"
                className="absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center text-stone hover:bg-cream hover:text-charcoal transition-colors"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-3 mb-5">
                <Stars value={open.stars} size={18} />
                <span className="text-xs text-stone flex items-center gap-1.5">
                  <FcGoogle size={16} aria-hidden="true" /> Google review
                </span>
              </div>
              <p className="font-serif text-lg sm:text-xl leading-relaxed text-charcoal mb-7">
                &ldquo;{open.text}&rdquo;
              </p>
              <div className="flex items-center justify-between gap-4 pt-5 border-t border-cream-300">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-10 h-10 rounded-full bg-brand text-white text-sm font-semibold flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    {open.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <div id="review-dialog-name" className="font-semibold text-charcoal">
                      {open.name}
                    </div>
                    <div className="text-xs text-stone">{open.work}</div>
                  </div>
                </div>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-brand hover:text-gold-dark flex items-center gap-1 flex-shrink-0"
                >
                  All reviews <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

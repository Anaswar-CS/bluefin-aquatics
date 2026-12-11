"use client";

import { CheckCircle2, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import { FadeInUp } from "@/components/ui/MotionPrimitives";
import { reviews } from "@/lib/data";

export default function ReviewsCarousel() {
  const [startIndex, setStartIndex] = useState(0);

  const prev = () =>
    setStartIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setStartIndex((i) => (i + 1) % reviews.length);

  // Show 3 cards in a circular window on desktop, 1 on mobile via CSS
  const visible = [
    reviews[startIndex % reviews.length],
    reviews[(startIndex + 1) % reviews.length],
    reviews[(startIndex + 2) % reviews.length],
  ];

  return (
    <section className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
      <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Happy Aquarists
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy mt-1">
            Customer Reviews
          </h2>
          <p className="text-sm sm:text-base text-navy/70 mt-1">
            Rated 4.9/5 across hundreds of oxygen-packed live fish deliveries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="w-11 h-11 rounded-xl border border-navy/15 bg-white hover:bg-aqua-soft text-navy flex items-center justify-center transition-colors shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="w-11 h-11 rounded-xl border border-navy/15 bg-white hover:bg-aqua-soft text-navy flex items-center justify-center transition-colors shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </FadeInUp>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {visible.map((review, idx) => (
          <article
            key={`${review.id}-${idx}`}
            className={`rounded-3xl bg-white border border-navy/10 p-6 shadow-card flex flex-col justify-between gap-4 ${
              idx > 0 ? "hidden md:flex" : "flex"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className="flex items-center gap-0.5 text-amber-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-4 h-4 ${
                        starIdx < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-200"
                      }`}
                    />
                  ))}
                </div>
                {review.verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal bg-aqua-soft px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Buyer
                  </span>
                )}
              </div>

              <p className="text-sm text-navy/85 leading-relaxed">
                “{review.comment}”
              </p>
            </div>

            <div className="pt-3 border-t border-navy/10 flex items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-heading font-bold text-sm text-navy">
                  {review.name}
                </p>
                <p className="text-navy/60">{review.city}</p>
              </div>
              <span className="text-right text-teal font-medium max-w-[140px] truncate">
                {review.fishPurchased}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {reviews.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setStartIndex(i)}
            aria-label={`Show review ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === startIndex ? "w-7 bg-teal" : "w-2.5 bg-navy/20"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

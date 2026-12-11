"use client";

import { Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/data";

export default function DailyBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (!siteConfig.dailyBanner.enabled || dismissed) {
    return null;
  }

  return (
    <div className="relative bg-gradient-to-r from-navy-dark via-teal-dark to-navy-dark text-white text-xs sm:text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-1 pr-8 text-center">
        <span className="inline-flex items-center gap-1 rounded-full bg-aqua/20 border border-aqua/40 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-aqua-glow shrink-0">
          <Sparkles className="w-3 h-3" />
          {siteConfig.dailyBanner.badge}
        </span>
        <span className="font-medium text-white/95">
          {siteConfig.dailyBanner.text}
        </span>
        <Link
          href={siteConfig.dailyBanner.linkHref}
          className="underline decoration-aqua hover:text-aqua-glow font-semibold shrink-0 ml-1"
        >
          {siteConfig.dailyBanner.linkText} →
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white min-w-[32px] min-h-[32px] flex items-center justify-center"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

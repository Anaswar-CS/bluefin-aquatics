import { BellRing, Droplets, Smartphone, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/data";

export default function AppDownloadSection() {
  return (
    <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-navy via-teal-dark to-teal text-white p-8 sm:p-12 shadow-xl">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-aqua/20 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-xs font-semibold text-aqua-glow">
              <Smartphone className="w-4 h-4" />
              <span>Mobile Companion App</span>
            </span>

            <h2 className="font-heading font-bold text-2xl sm:text-4xl leading-tight">
              Get Restock Alerts & Water Change Reminders in Your Pocket
            </h2>

            <p className="text-sm sm:text-base text-white/85 max-w-xl">
              Track tank parameters, receive instant pings when exotic Discus or
              Betta imports clear quarantine, and reorder fish food in two taps
              with the upcoming {siteConfig.storeName} App.
            </p>

            {/* App Store & Google Play Placeholders */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="min-h-[52px] px-5 py-2.5 rounded-2xl bg-navy-dark hover:bg-black border border-white/20 flex items-center gap-3 transition-colors"
              >
                <span className="text-2xl leading-none" aria-hidden="true">
                  
                </span>
                <div className="text-left leading-tight">
                  <span className="block text-[10px] uppercase tracking-wider text-white/70">
                    Coming Soon on
                  </span>
                  <span className="font-heading font-bold text-sm">
                    App Store
                  </span>
                </div>
              </Link>

              <Link
                href="/contact"
                className="min-h-[52px] px-5 py-2.5 rounded-2xl bg-navy-dark hover:bg-black border border-white/20 flex items-center gap-3 transition-colors"
              >
                <span className="text-lg leading-none text-aqua-glow" aria-hidden="true">
                  ▶
                </span>
                <div className="text-left leading-tight">
                  <span className="block text-[10px] uppercase tracking-wider text-white/70">
                    Coming Soon on
                  </span>
                  <span className="font-heading font-bold text-sm">
                    Google Play
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Stylized Phone Feature Preview */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-xs rounded-[28px] bg-navy-dark/85 border border-white/20 p-5 shadow-2xl space-y-3.5">
              <div className="flex items-center justify-between text-xs text-white/70 border-b border-white/10 pb-2.5">
                <span className="font-heading font-bold text-white">
                  {siteConfig.storeName} App
                </span>
                <span className="text-aqua-glow font-semibold">Preview</span>
              </div>

              <div className="rounded-2xl bg-white/10 p-3 flex items-center gap-3">
                <BellRing className="w-5 h-5 text-aqua-glow shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-white">
                    New Quarantine Batch Ready
                  </p>
                  <p className="text-white/70">8 German Discus cleared today</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/10 p-3 flex items-center gap-3">
                <Droplets className="w-5 h-5 text-aqua-glow shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-white">
                    60L Planted Tank Check
                  </p>
                  <p className="text-white/70">
                    25°C • pH 6.8 • Next water change Sat
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-coral/90 p-3 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-white shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-white">
                    1-Tap Oxygen Express Reorder
                  </p>
                  <p className="text-white/85">Free above ₹1,499</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

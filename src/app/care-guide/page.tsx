import { ArrowRight, BookOpen, Clock, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { guides, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Aquarium Care Guide",
  description: `Beginner-friendly aquarium guides on starting a tank, nitrogen cycling, smart feeding, disease prevention, and compatible tank mates from ${siteConfig.storeName}.`,
};

export default function CareGuidePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-navy via-navy-dark to-teal-dark text-white p-8 sm:p-12 shadow-lg">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua/20 border border-aqua/30 px-3 py-1 text-xs font-semibold text-aqua-glow mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Aquarist Knowledge Base</span>
        </span>
        <h1 className="font-heading font-bold text-3xl sm:text-4xl">
          Aquarium Care Guide
        </h1>
        <p className="text-sm sm:text-base text-white/80 mt-2 max-w-2xl">
          Whether you are setting up your very first planted nano tank or
          acclimating delicate Discus, these step-by-step guides keep your
          water crystal clear and your fish thriving.
        </p>
      </div>

      {/* Quick Water Parameter Cheat Sheet */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-3xl bg-white border border-navy/10 p-6 shadow-card">
          <h2 className="font-heading font-bold text-lg text-navy">
            Tropical Freshwater
          </h2>
          <p className="text-xs text-teal font-semibold mt-0.5">
            Tetras, Bettas, Angels, Discus
          </p>
          <ul className="mt-4 space-y-2 text-sm text-navy/80">
            <li>Temperature: 24°C – 28°C (Discus 28°C–30°C)</li>
            <li>pH: 6.4 – 7.4 • Ammonia & Nitrite: 0 ppm</li>
            <li>Weekly Water Change: 25%–30% dechlorinated</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white border border-navy/10 p-6 shadow-card">
          <h2 className="font-heading font-bold text-lg text-navy">
            Coldwater Goldfish & Koi
          </h2>
          <p className="text-xs text-teal font-semibold mt-0.5">
            Oranda, Ranchu, Kohaku Koi
          </p>
          <ul className="mt-4 space-y-2 text-sm text-navy/80">
            <li>Temperature: 18°C – 23°C (Unheated indoors)</li>
            <li>pH: 7.0 – 7.8 • High Dissolved Oxygen</li>
            <li>Weekly Water Change: 30%–40% with strong biofilter</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white border border-navy/10 p-6 shadow-card">
          <h2 className="font-heading font-bold text-lg text-navy">
            Marine & Reef Tanks
          </h2>
          <p className="text-xs text-teal font-semibold mt-0.5">
            Ocellaris Clownfish, Tangs, Firefish
          </p>
          <ul className="mt-4 space-y-2 text-sm text-navy/80">
            <li>Temperature: 24.5°C – 26°C • Salinity: 1.024–1.026</li>
            <li>pH: 8.1 – 8.4 • Nitrate: under 10 ppm</li>
            <li>Use RO/DI water + quality marine salt mix</li>
          </ul>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="group rounded-[24px] bg-white border border-navy/10 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
          >
            <Link
              href={`/care-guide/${guide.slug}`}
              className="relative aspect-[16/10] bg-navy-dark overflow-hidden"
            >
              <ImageWithSkeleton
                src={guide.image}
                alt={guide.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                wrapperClassName="w-full h-full"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-navy-dark/80 backdrop-blur-sm text-aqua-glow text-xs font-semibold px-3 py-1">
                {guide.category}
              </span>
            </Link>

            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 text-xs text-navy/60 font-medium mb-2">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-teal" />
                    {guide.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal" />
                    {guide.difficulty}
                  </span>
                </div>
                <Link href={`/care-guide/${guide.slug}`}>
                  <h2 className="font-heading font-bold text-xl text-navy group-hover:text-teal transition-colors">
                    {guide.title}
                  </h2>
                </Link>
                <p className="text-sm text-navy/75 mt-2 leading-relaxed">
                  {guide.summary}
                </p>
              </div>

              <Link
                href={`/care-guide/${guide.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-coral hover:text-coral-hover min-h-[44px]"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

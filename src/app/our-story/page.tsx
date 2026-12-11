import { Award, CheckCircle2, Droplets, HeartHandshake, ShieldCheck, Truck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Story & Quarantine Standards",
  description: `Discover how ${siteConfig.storeName} in ${siteConfig.location} quarantines, conditions, and oxygen-packs ornamental aquarium fish.`,
};

const QUARANTINE_STEPS = [
  {
    step: "Day 1–3",
    title: "Drip Acclimation & Stress Recovery",
    desc: "New arrivals enter dimly lit, temperature-matched quarantine bays with gentle sponge aeration and botanical tannins.",
  },
  {
    step: "Day 4–10",
    title: "Microscopic Screening & Prepared Diet",
    desc: "Every batch is observed for clean fins, steady breathing, and weaned onto colour-enhancing pellets and freeze-dried treats.",
  },
  {
    step: "Day 11–14",
    title: "Final Health Sign-Off",
    desc: "Only active, bright, eagerly feeding specimens move to our showroom display tanks and become available for online orders.",
  },
  {
    step: "Dispatch",
    title: "Medical O₂ & Thermal Packaging",
    desc: "Fish are fasted 24h before travel, double-bagged with pure oxygen, Ammonia-lock drops, and insulated thermal foam boxes.",
  },
];

export default function OurStoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      {/* Intro Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua-soft text-teal-dark px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Our Story • {siteConfig.location}</span>
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-navy leading-tight">
            Built by Aquarists Who Care About Every Fin & Leaf
          </h1>
          <p className="text-sm sm:text-base text-navy/80 leading-relaxed">
            {siteConfig.storeName} started with a simple frustration: too many
            new hobbyists gave up on fishkeeping after buying stressed,
            unquarantined fish from crowded pet shops. We set out to build a
            modern ornamental aquarium studio where fish health comes first.
          </p>
          <p className="text-sm sm:text-base text-navy/80 leading-relaxed">
            Every tank in our {siteConfig.location} showroom runs on dedicated
            biological filtration, RO-remineralized water, and strict quarantine
            protocols—so the Betta, Discus, Koi, or Clownfish that enters your
            home aquarium thrives for years.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/shop"
              className="min-h-[48px] px-6 rounded-xl bg-coral hover:bg-coral-hover text-white font-heading font-bold text-sm inline-flex items-center"
            >
              Explore Quarantined Fish
            </Link>
            <Link
              href="/contact"
              className="min-h-[48px] px-6 rounded-xl border border-navy/20 bg-white hover:bg-aqua-soft text-navy font-heading font-semibold text-sm inline-flex items-center"
            >
              Visit Our Showroom
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[16/10] rounded-[28px] overflow-hidden shadow-xl border border-navy/10 bg-navy-dark">
          <ImageWithSkeleton
            src="/images/store-quarantine.webp"
            alt={`${siteConfig.storeName} spotless ornamental fishroom and quarantine tanks`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            wrapperClassName="w-full h-full"
            className="object-cover"
          />
        </div>
      </div>

      {/* Quarantine Timeline */}
      <section className="rounded-[28px] bg-white border border-navy/10 p-7 sm:p-10 shadow-card space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            14-Day Quarantine Protocol
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy mt-1">
            How We Keep Your Home Tank Safe
          </h2>
          <p className="text-sm sm:text-base text-navy/70 mt-2">
            We never flip newly arrived fish the same week. Here is every step
            before a specimen reaches your aquarium.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {QUARANTINE_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-aqua-soft/45 border border-teal/15 p-5 space-y-2.5"
            >
              <span className="inline-block rounded-full bg-navy text-aqua-glow text-xs font-bold px-3 py-1">
                {item.step}
              </span>
              <h3 className="font-heading font-bold text-lg text-navy">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-navy/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery & Promises */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden shadow-card border border-navy/10 bg-navy-dark">
          <ImageWithSkeleton
            src="/images/hero-planted-tank.webp"
            alt="Showroom planted aquascape display at BlueFin Aquatics"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            wrapperClassName="w-full h-full"
            className="object-cover"
          />
        </div>

        <div className="rounded-[24px] bg-navy text-white p-7 sm:p-9 space-y-5">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl">
            Our Promise to Every Aquarist
          </h2>
          <ul className="space-y-3 text-sm text-white/85">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-aqua-glow shrink-0 mt-0.5" />
              <span>
                Ornamental display species only — sustainably tank-bred whenever
                available.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Droplets className="w-5 h-5 text-aqua-glow shrink-0 mt-0.5" />
              <span>
                Free water testing when you bring a sample to our{" "}
                {siteConfig.location} store.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Truck className="w-5 h-5 text-aqua-glow shrink-0 mt-0.5" />
              <span>
                Temperature-buffered oxygen express shipping with real-time
                WhatsApp updates.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-aqua-glow shrink-0 mt-0.5" />
              <span>
                100% Live Arrival Guarantee — backed by instant replacement or
                refund credit.
              </span>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              href="/care-guide"
              className="inline-flex items-center gap-2 text-sm font-bold text-aqua-glow hover:underline"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Read Our Beginner Care Guides →</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

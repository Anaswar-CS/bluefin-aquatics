"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppLink, siteConfig } from "@/lib/data";

const BUBBLES = [
  { left: "8%", size: 10, dur: "11s", delay: "0s" },
  { left: "18%", size: 16, dur: "14s", delay: "2s" },
  { left: "32%", size: 8, dur: "9s", delay: "4s" },
  { left: "48%", size: 14, dur: "13s", delay: "1s" },
  { left: "64%", size: 11, dur: "10s", delay: "3s" },
  { left: "77%", size: 18, dur: "15s", delay: "5s" },
  { left: "88%", size: 9, dur: "12s", delay: "2.5s" },
  { left: "94%", size: 13, dur: "11s", delay: "6s" },
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const whatsappHref = buildWhatsAppLink(
    `Hi ${siteConfig.storeName}! I'm looking to buy aquarium fish and would love some recommendations.`
  );

  return (
    <section className="relative overflow-hidden bg-navy-dark text-white min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex items-center">
      {/* Background Planted Aquarium Photo */}
      <Image
        src="/images/hero-planted-tank.webp"
        alt="Colourful planted freshwater aquarium with cardinal tetras and angelfish"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Gradient Overlay for WCAG Text Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-navy-dark/30"
      />

      {/* Subtle Underwater Floating Bubbles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="bubble-rise absolute -bottom-8 rounded-full border border-aqua/40 bg-aqua/15 backdrop-blur-[1px]"
            style={
              {
                left: b.left,
                width: `${b.size}px`,
                height: `${b.size}px`,
                "--dur": b.dur,
                "--delay": b.delay,
              } as React.CSSProperties
            }
          />
        ))}

        {/* Slow Swimming Fish Silhouettes (hidden under prefers-reduced-motion via CSS) */}
        <svg
          viewBox="0 0 80 40"
          className="fish-swim absolute top-[22%] left-0 w-16 h-8 text-aqua/20 fill-current"
          style={
            { "--dur": "32s", "--delay": "0s" } as React.CSSProperties
          }
        >
          <path d="M62 20c-8-10-21-14-33-9-4 1.6-7.5 4.4-10 7.7L9 13v14l10-5.7c2.5 3.3 6 6.1 10 7.7 12 5 25 1 33-9Z" />
        </svg>
        <svg
          viewBox="0 0 80 40"
          className="fish-swim-reverse absolute top-[62%] left-0 w-12 h-6 text-white/15 fill-current"
          style={
            { "--dur": "38s", "--delay": "6s" } as React.CSSProperties
          }
        >
          <path d="M62 20c-8-10-21-14-33-9-4 1.6-7.5 4.4-10 7.7L9 13v14l10-5.7c2.5 3.3 6 6.1 10 7.7 12 5 25 1 33-9Z" />
        </svg>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14 sm:py-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-teal/35 border border-aqua/40 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-medium text-aqua-glow">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              {siteConfig.storeName} • {siteConfig.location}
            </span>
          </div>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-white">
            Every Aquarium Fish Under One Roof
          </h1>

          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
            Vibrant, quarantined ornamental fish, lush snail-free aquatic plants,
            and crystal-clear aquariums—packed with pure oxygen and delivered
            safely to your doorstep.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/shop"
              className="min-h-[50px] px-7 rounded-2xl bg-coral hover:bg-coral-hover text-white font-heading font-bold text-base inline-flex items-center gap-2 shadow-lg shadow-coral/30 transition-all hover:scale-[1.02]"
            >
              <span>Buy Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[50px] px-6 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md text-white font-heading font-semibold text-base inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-aqua-glow" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-aqua-glow" />
              14-Day Quarantined Stock
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-aqua-glow" />
              100% Live Arrival Guarantee
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

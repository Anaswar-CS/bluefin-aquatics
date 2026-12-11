"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { FadeInUp } from "@/components/ui/MotionPrimitives";
import { categories } from "@/lib/data";

export default function CategoriesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-14 sm:py-16 bg-white border-y border-navy/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeInUp className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Explore Our Aisles
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy mt-1">
            Browse Categories
          </h2>
          <p className="text-sm sm:text-base text-navy/70 mt-2">
            From peaceful freshwater community swimmers to vibrant reef clowns,
            live plants, and whisper-quiet hardware.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group relative block rounded-[20px] overflow-hidden aspect-[4/3] sm:aspect-square bg-navy-dark shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <ImageWithSkeleton
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  wrapperClassName="w-full h-full"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/35 to-transparent"
                />
                <span className="absolute top-3 left-3 rounded-full bg-navy-dark/85 backdrop-blur-md border border-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-aqua-glow shadow-sm">
                  {cat.badge}
                </span>
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-white">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-white/75 line-clamp-1 hidden sm:block">
                      {cat.description}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-coral text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

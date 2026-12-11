"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { FadeInUp } from "@/components/ui/MotionPrimitives";
import { useCart } from "@/context/CartContext";
import { formatPrice, getFeaturedFish } from "@/lib/data";

export default function FeaturedFishSection() {
  const featured = getFeaturedFish();
  const { addItem } = useCart();

  return (
    <section className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
      <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Showpiece Specimens
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy mt-1">
            Featured Fish
          </h2>
          <p className="text-sm sm:text-base text-navy/70 mt-1">
            Betta, Angelfish, Discus, Goldfish, Koi & Clownfish — hand-picked
            centrepieces for every tank.
          </p>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-teal hover:text-navy transition-colors min-h-[44px]"
        >
          <span>Explore All Fish</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </FadeInUp>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {featured.map((fish) => (
          <div
            key={fish.id}
            className="group rounded-[20px] bg-white border border-navy/10 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
          >
            <Link
              href={`/shop/${fish.slug}`}
              className="relative aspect-square bg-navy-dark overflow-hidden"
            >
              <ImageWithSkeleton
                src={fish.images[0]}
                alt={fish.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                wrapperClassName="w-full h-full"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {fish.featuredLabel && (
                <span className="absolute top-2.5 left-2.5 rounded-full bg-navy-dark/80 backdrop-blur-sm border border-white/20 px-2.5 py-0.5 text-[11px] font-bold text-aqua-glow">
                  {fish.featuredLabel}
                </span>
              )}
            </Link>

            <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
              <div>
                <Link href={`/shop/${fish.slug}`}>
                  <h3 className="font-heading font-bold text-sm text-navy group-hover:text-teal line-clamp-1">
                    {fish.name}
                  </h3>
                </Link>
                <p className="text-[11px] text-navy/60 italic line-clamp-1">
                  {fish.scientificName}
                </p>
              </div>

              <div className="flex items-center justify-between gap-1.5 pt-1">
                <span className="font-heading font-bold text-sm text-navy">
                  {formatPrice(fish.price)}
                </span>
                <button
                  type="button"
                  onClick={() => addItem(fish, fish.defaultSize, 1)}
                  aria-label={`Add ${fish.name} to cart`}
                  className="min-w-[40px] min-h-[40px] px-2.5 rounded-xl bg-coral hover:bg-coral-hover text-white text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

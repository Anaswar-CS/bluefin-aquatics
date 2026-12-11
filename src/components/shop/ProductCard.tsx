"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShoppingBag, Sparkles } from "lucide-react";
import Link from "next/link";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  showDealBadge?: boolean;
}

export default function ProductCard({
  product,
  showDealBadge = false,
}: ProductCardProps) {
  const { addItem } = useCart();
  const shouldReduceMotion = useReducedMotion();

  const discountPct =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : null;

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group relative flex flex-col rounded-[20px] bg-white border border-navy/10 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      {/* Image Area */}
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-square bg-navy-dark overflow-hidden"
      >
        <ImageWithSkeleton
          src={product.images[0]}
          alt={`${product.name} (${product.scientificName})`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          wrapperClassName="w-full h-full"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center rounded-full bg-navy-dark/80 backdrop-blur-sm text-aqua-glow text-[11px] font-semibold px-2.5 py-1 border border-white/15">
            {product.categoryName}
          </span>

          {discountPct && showDealBadge ? (
            <span className="inline-flex items-center rounded-full bg-coral text-white text-[11px] font-bold px-2.5 py-1 shadow">
              -{discountPct}%
            </span>
          ) : !product.inStock ? (
            <span className="inline-flex items-center rounded-full bg-slate-900/85 text-white/90 text-[11px] font-semibold px-2.5 py-1">
              Sold Out
            </span>
          ) : product.isNewArrival ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-teal text-white text-[11px] font-semibold px-2.5 py-1 shadow">
              <Sparkles className="w-3 h-3" />
              New
            </span>
          ) : null}
        </div>

        {/* Desktop Quick Add on Hover */}
        {product.inStock && (
          <div className="hidden md:flex absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                addItem(product, product.defaultSize, 1);
              }}
              className="w-full min-h-[44px] rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Quick Add</span>
            </button>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-teal mb-1">
            <span>Size: {product.sizeLabel}</span>
            <span
              className={
                product.inStock ? "text-emerald-700 font-semibold" : "text-red-600"
              }
            >
              {product.inStock ? "In Stock" : "Sold Out"}
            </span>
          </div>
          <Link href={`/shop/${product.slug}`}>
            <h3 className="font-heading font-bold text-base text-navy group-hover:text-teal transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-navy/65 mt-1 line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-2 border-t border-navy/5 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-heading font-bold text-lg text-navy">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-xs text-navy/45 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-navy/55">per piece / pack</span>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addItem(product, product.defaultSize, 1)}
            aria-label={`Add ${product.name} to cart`}
            className="min-h-[44px] min-w-[44px] px-3.5 rounded-xl bg-coral hover:bg-coral-hover disabled:bg-slate-200 disabled:text-slate-500 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{product.inStock ? "Add" : "Sold Out"}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

"use client";

import {
  ArrowLeft,
  Droplets,
  Gauge,
  HeartHandshake,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Thermometer,
  Utensils,
  Waves,
  ZoomIn,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ProductCard from "@/components/shop/ProductCard";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { useCart } from "@/context/CartContext";
import {
  buildWhatsAppLink,
  formatPrice,
  getSizeAdjustedPrice,
  siteConfig,
} from "@/lib/data";
import type { Product, ProductSize } from "@/types";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.defaultSize
  );
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");

  const activePrice = getSizeAdjustedPrice(product.price, selectedSize);
  const activeOldPrice = product.oldPrice
    ? getSizeAdjustedPrice(product.oldPrice, selectedSize)
    : null;

  const whatsappOrderUrl = buildWhatsAppLink(
    `Hi ${siteConfig.storeName}! I'd like to order:\n• ${product.name} (Size: ${selectedSize}) × ${quantity}\n• Price: ${formatPrice(activePrice * quantity)}\nPlease confirm availability and delivery slot.`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  const careRows = [
    {
      icon: Gauge,
      label: "Care Difficulty",
      value: product.care.difficulty,
    },
    {
      icon: Waves,
      label: "Minimum Tank Size",
      value: product.care.minTankSize,
    },
    {
      icon: Thermometer,
      label: "Water Temperature",
      value: product.care.waterTemp,
    },
    {
      icon: Droplets,
      label: "Ideal pH / Specs",
      value: product.care.phRange,
    },
    {
      icon: Utensils,
      label: "Diet / Nutrition",
      value: product.care.diet,
    },
    {
      icon: HeartHandshake,
      label: "Temperament",
      value: product.care.temperament,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-teal hover:text-navy font-semibold min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </Link>
        <span className="text-navy/40">/</span>
        <Link
          href={`/shop?category=${product.categorySlug}`}
          className="text-navy/70 hover:text-navy"
        >
          {product.categoryName}
        </Link>
        <span className="text-navy/40">/</span>
        <span className="text-navy font-semibold truncate">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* 3-Image Gallery with Zoom */}
        <div className="lg:col-span-6 space-y-4">
          <div
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
            onClick={() => setIsZoomed((z) => !z)}
            className="relative aspect-square rounded-[24px] overflow-hidden bg-navy-dark shadow-card border border-navy/10 cursor-zoom-in"
          >
            <ImageWithSkeleton
              src={product.images[activeImage]}
              alt={`${product.name} — view ${activeImage + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              wrapperClassName="w-full h-full"
              className="object-cover transition-transform duration-300 ease-out"
              style={{
                transform: isZoomed ? "scale(1.75)" : "scale(1)",
                transformOrigin: zoomOrigin,
              }}
            />

            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy-dark/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 border border-white/15 pointer-events-none">
              <ZoomIn className="w-3.5 h-3.5 text-aqua-glow" />
              <span>{isZoomed ? "Zoomed (Tap to reset)" : "Hover or tap to zoom"}</span>
            </span>
          </div>

          {/* 3 Thumbnails */}
          <div className="grid grid-cols-3 gap-3">
            {product.images.slice(0, 3).map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => {
                  setActiveImage(idx);
                  setIsZoomed(false);
                }}
                aria-label={`View photo ${idx + 1} of ${product.name}`}
                className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                  activeImage === idx
                    ? "border-teal ring-2 ring-aqua/40"
                    : "border-navy/10 opacity-75 hover:opacity-100"
                }`}
              >
                <ImageWithSkeleton
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  fill
                  sizes="180px"
                  wrapperClassName="w-full h-full"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info & Purchase Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-aqua-soft text-teal-dark text-xs font-bold px-3 py-1">
                {product.categoryName}
              </span>
              <span
                className={`rounded-full text-xs font-bold px-3 py-1 ${
                  product.inStock
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {product.inStock
                  ? `In Stock (${product.stockCount} available)`
                  : "Currently Sold Out"}
              </span>
            </div>

            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-navy">
              {product.name}
            </h1>
            <p className="text-sm italic text-navy/60">
              {product.scientificName} • {product.sizeLabel}
            </p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-heading font-bold text-3xl sm:text-4xl text-navy">
              {formatPrice(activePrice)}
            </span>
            {activeOldPrice && (
              <span className="text-lg text-navy/45 line-through">
                {formatPrice(activeOldPrice)}
              </span>
            )}
            <span className="text-xs text-navy/60 font-medium">
              (Size {selectedSize})
            </span>
          </div>

          <p className="text-sm sm:text-base text-navy/80 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selector (S / M / L) */}
          <div className="space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-navy/70">
              Select Size
            </span>
            <div className="flex items-center gap-3">
              {product.sizeOptions.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[56px] min-h-[44px] px-4 rounded-xl font-heading font-bold text-sm border transition-all ${
                    selectedSize === size
                      ? "bg-navy text-white border-navy shadow-sm"
                      : "bg-white text-navy border-navy/20 hover:bg-aqua-soft/60"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              {/* Quantity */}
              <div className="inline-flex items-center rounded-2xl border border-navy/20 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-12 h-12 flex items-center justify-center text-navy hover:bg-aqua-soft/60 rounded-l-2xl"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-heading font-bold text-base text-navy">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-12 h-12 flex items-center justify-center text-navy hover:bg-aqua-soft/60 rounded-r-2xl"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => addItem(product, selectedSize, quantity)}
                className="flex-1 min-w-[180px] min-h-[48px] px-6 rounded-2xl bg-coral hover:bg-coral-hover disabled:bg-slate-200 disabled:text-slate-500 text-white font-heading font-bold text-base inline-flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </span>
              </button>
            </div>

            {/* Order on WhatsApp */}
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] px-6 rounded-2xl bg-[#128C7E] hover:bg-[#075E54] text-white font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Care Info Box */}
          <div className="rounded-3xl bg-white border border-navy/10 p-5 sm:p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-lg text-navy">
                Aquarium Care Profile
              </h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal bg-aqua-soft px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                {product.care.difficulty}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {careRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.label}
                    className="rounded-2xl bg-slate-50 border border-navy/5 p-3 flex items-start gap-2.5"
                  >
                    <Icon className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="block text-navy/55 font-medium">
                        {row.label}
                      </span>
                      <span className="font-semibold text-navy">
                        {row.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-aqua-soft/60 border border-teal/15 p-3.5 text-xs text-navy">
              <strong className="text-teal-dark">Compatible Tank Mates:</strong>{" "}
              {product.care.compatibility}
            </div>
          </div>
        </div>
      </div>

      {/* Related Fish */}
      <section className="pt-6 border-t border-navy/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-bold text-2xl text-navy">
            Compatible & Related Picks
          </h2>
          <Link
            href="/shop"
            className="text-sm font-bold text-teal hover:text-navy"
          >
            Browse All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

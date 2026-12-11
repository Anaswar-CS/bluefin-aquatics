"use client";

import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/shop/ProductCard";
import { categories, formatPrice, products } from "@/lib/data";

type SortOption = "featured" | "price-asc" | "price-desc" | "new";

export default function ShopCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const initialQuery = searchParams.get("q") ?? "";
  const initialSort = (searchParams.get("sort") as SortOption) ?? "featured";

  const maxCatalogPrice = useMemo(
    () => Math.max(...products.map((p) => p.price)),
    []
  );

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [maxPrice, setMaxPrice] = useState(maxCatalogPrice);
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") ?? "all");
    setSearchQuery(searchParams.get("q") ?? "");
    const paramSort = searchParams.get("sort") as SortOption | null;
    if (paramSort) setSortBy(paramSort);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) {
        return false;
      }
      if (inStockOnly && !p.inStock) {
        return false;
      }
      if (p.price > maxPrice) {
        return false;
      }
      if (q) {
        const haystack =
          `${p.name} ${p.scientificName} ${p.categoryName} ${p.shortDescription}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "new") {
      return [...list].sort(
        (a, b) => Number(b.isNewArrival) - Number(a.isNewArrival)
      );
    }
    return [...list].sort(
      (a, b) => Number(b.isFeatured) - Number(a.isFeatured)
    );
  }, [selectedCategory, searchQuery, sortBy, maxPrice, inStockOnly]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");
    setMaxPrice(maxCatalogPrice);
    setInStockOnly(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      {/* Page Header */}
      <div className="rounded-3xl bg-gradient-to-r from-navy via-navy-dark to-teal-dark text-white p-7 sm:p-10 shadow-lg">
        <span className="text-xs font-bold uppercase tracking-widest text-aqua-glow">
          Ornamental Fish & Aquascaping
        </span>
        <h1 className="font-heading font-bold text-3xl sm:text-4xl mt-1">
          Shop Live Fish, Plants & Gear
        </h1>
        <p className="text-sm sm:text-base text-white/80 mt-2 max-w-2xl">
          Every fish is quarantined for 14 days and packed with pure medical-grade
          oxygen. Filter by water type, price, or search by species.
        </p>
      </div>

      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Product categories"
        className="flex items-center gap-2 overflow-x-auto pb-2"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`min-h-[44px] px-4 rounded-full text-sm font-semibold whitespace-nowrap transition-colors border ${
            selectedCategory === "all"
              ? "bg-navy text-white border-navy shadow-sm"
              : "bg-white text-navy border-navy/15 hover:bg-aqua-soft/60"
          }`}
        >
          All ({products.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={`min-h-[44px] px-4 rounded-full text-sm font-semibold whitespace-nowrap transition-colors border ${
              selectedCategory === cat.slug
                ? "bg-teal text-white border-teal shadow-sm"
                : "bg-white text-navy border-navy/15 hover:bg-aqua-soft/60"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filter & Sort Controls */}
      <div className="rounded-3xl bg-white border border-navy/10 p-4 sm:p-5 shadow-card grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Search */}
        <div className="md:col-span-4 relative">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Betta, Discus, Koi, Canister..."
            aria-label="Filter products by keyword"
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-navy/15 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
          />
          <Search className="w-4 h-4 text-navy/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Price Range */}
        <div className="md:col-span-4 flex flex-col gap-1 px-1">
          <div className="flex items-center justify-between text-xs font-semibold text-navy">
            <span className="inline-flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-teal" />
              Max Price
            </span>
            <span className="text-teal font-bold">{formatPrice(maxPrice)}</span>
          </div>
          <input
            type="range"
            min={200}
            max={maxCatalogPrice}
            step={50}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="Maximum price filter"
            className="w-full accent-teal cursor-pointer"
          />
        </div>

        {/* Sort */}
        <div className="md:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="w-full min-h-[44px] px-3 rounded-xl border border-navy/15 bg-white text-sm font-medium text-navy focus:outline-none focus:ring-2 focus:ring-teal"
          >
            <option value="featured">Sort: Featured</option>
            <option value="new">New Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* In Stock & Reset */}
        <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer min-h-[44px]">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="w-4 h-4 accent-teal rounded"
            />
            <span>In Stock</span>
          </label>
          <button
            type="button"
            onClick={resetFilters}
            title="Reset all filters"
            aria-label="Reset all filters"
            className="min-w-[44px] min-h-[44px] rounded-xl border border-navy/15 hover:bg-aqua-soft flex items-center justify-center text-navy"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-navy/70">
        <p>
          Showing <strong className="text-navy">{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </p>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-navy/10 p-12 text-center space-y-4">
          <p className="font-heading font-bold text-xl text-navy">
            No matching fish or supplies found
          </p>
          <p className="text-sm text-navy/65">
            Try clearing your search or widening the price range.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[44px] px-6 rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showDealBadge={product.isDealOfTheDay}
            />
          ))}
        </div>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import ShopCatalog from "@/components/shop/ShopCatalog";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shop Aquarium Fish, Plants & Tanks",
  description: `Browse freshwater, marine, goldfish, koi, exotic imported fish, live plants, tanks, and supplies at ${siteConfig.storeName}.`,
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center text-navy/60">
          Loading aquarium catalog...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}

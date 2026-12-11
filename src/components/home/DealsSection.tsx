import { ArrowRight, Flame } from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import { FadeInUp } from "@/components/ui/MotionPrimitives";
import { getDealsOfTheDay } from "@/lib/data";

export default function DealsSection() {
  const deals = getDealsOfTheDay();

  return (
    <section className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
      <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-coral/10 text-coral px-3 py-1 text-xs font-bold uppercase tracking-wider mb-2">
            <Flame className="w-3.5 h-3.5" />
            <span>Limited Tank Specials</span>
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy">
            Deals of the Day
          </h2>
          <p className="text-sm sm:text-base text-navy/70 mt-1">
            Healthy quarantined fish & aquascape favourites at special daily
            prices.
          </p>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-teal hover:text-navy transition-colors min-h-[44px]"
        >
          <span>View All 24 Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </FadeInUp>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {deals.map((product) => (
          <ProductCard key={product.id} product={product} showDealBadge />
        ))}
      </div>
    </section>
  );
}

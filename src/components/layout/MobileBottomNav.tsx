"use client";

import { BookOpen, Home, Phone, ShoppingBag, Store } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-navy/10 shadow-[0_-6px_20px_rgba(11,57,84,0.08)]"
    >
      <div className="grid grid-cols-5 h-16">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold min-h-[44px] ${
            pathname === "/" ? "text-teal" : "text-navy/70"
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>

        <Link
          href="/shop"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold min-h-[44px] ${
            pathname.startsWith("/shop") ? "text-teal" : "text-navy/70"
          }`}
        >
          <Store className="w-5 h-5" />
          <span>Shop</span>
        </Link>

        <button
          type="button"
          onClick={openCart}
          className="relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-navy/80 min-h-[44px]"
        >
          <span className="relative">
            <ShoppingBag className="w-5 h-5 text-coral" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-coral text-white text-[10px] font-bold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </span>
          <span>Cart</span>
        </button>

        <Link
          href="/care-guide"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold min-h-[44px] ${
            pathname.startsWith("/care-guide") ? "text-teal" : "text-navy/70"
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>Guides</span>
        </Link>

        <Link
          href="/contact"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold min-h-[44px] ${
            pathname.startsWith("/contact") ? "text-teal" : "text-navy/70"
          }`}
        >
          <Phone className="w-5 h-5" />
          <span>Reach Us</span>
        </Link>
      </div>
    </nav>
  );
}

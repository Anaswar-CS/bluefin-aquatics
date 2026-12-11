"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/data";

export default function CartPage() {
  const { items, subtotal, openCart } = useCart();

  useEffect(() => {
    openCart();
  }, [openCart]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
      <div className="w-16 h-16 rounded-2xl bg-aqua-soft text-teal mx-auto flex items-center justify-center">
        <ShoppingBag className="w-8 h-8" />
      </div>
      <h1 className="font-heading font-bold text-3xl text-navy">
        Your Aquarium Cart ({items.length}{" "}
        {items.length === 1 ? "line" : "lines"})
      </h1>
      <p className="text-navy/75 text-sm sm:text-base">
        {items.length > 0
          ? `Current subtotal: ${formatPrice(subtotal)}. Open the cart drawer to edit quantities or send your order on WhatsApp.`
          : "Your cart is currently empty. Browse our healthy quarantined fish and live plants!"}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={openCart}
          className="min-h-[48px] px-6 rounded-xl bg-coral hover:bg-coral-hover text-white font-heading font-bold text-sm"
        >
          Open Cart Drawer
        </button>
        <Link
          href="/shop"
          className="min-h-[48px] px-6 rounded-xl border border-navy/20 bg-white hover:bg-aqua-soft text-navy font-heading font-semibold text-sm inline-flex items-center gap-1.5"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

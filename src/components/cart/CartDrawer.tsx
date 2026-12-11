"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppLink, formatPrice, siteConfig } from "@/lib/data";

const DELIVERY_SLOTS = [
  "Morning (9:00 AM – 12:30 PM)",
  "Afternoon (1:00 PM – 4:30 PM)",
  "Evening (5:00 PM – 8:00 PM)",
  "Weekend Morning Express",
];

export default function CartDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryTime, setDeliveryTime] = useState(DELIVERY_SLOTS[0]);
  const [error, setError] = useState("");
  const [orderSent, setOrderSent] = useState(false);

  useEffect(() => {
    if (user) {
      setName((prev) => prev || user.name);
      setPhone((prev) => prev || user.phone);
    }
  }, [user]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeCart();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  const qualifiesFreeDelivery = subtotal >= siteConfig.freeDeliveryThreshold;
  const remainingForFree = Math.max(
    0,
    siteConfig.freeDeliveryThreshold - subtotal
  );
  const deliveryFee = items.length === 0 || qualifiesFreeDelivery ? 0 : 149;
  const total = subtotal + deliveryFee;

  const handleWhatsAppCheckout = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (items.length === 0) return;
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("Please enter your name, phone number, and delivery address.");
      return;
    }

    const lines = [
      `*New Order — ${siteConfig.storeName}*`,
      ``,
      `*Items:*`,
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (Size: ${item.size}) × ${
            item.quantity
          } = ${formatPrice(item.price * item.quantity)}`
      ),
      ``,
      `Subtotal: ${formatPrice(subtotal)}`,
      `Oxygen-Packed Delivery: ${
        deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)
      }`,
      `*Total: ${formatPrice(total)}*`,
      ``,
      `*Customer Details:*`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Address: ${address.trim()}`,
      `Preferred Delivery: ${deliveryTime}`,
    ];

    const waUrl = buildWhatsAppLink(lines.join("\n"));
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setOrderSent(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-navy-dark/60 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-navy/10 flex items-center justify-between bg-navy text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-aqua-glow" />
                <h2 className="font-heading font-bold text-lg">
                  Your Aquarium Cart
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="min-w-[44px] min-h-[44px] -mr-2 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            {items.length > 0 && (
              <div className="px-5 py-3 bg-aqua-soft/70 border-b border-teal/15 text-xs text-navy">
                <div className="flex items-center gap-2 font-medium">
                  <Truck className="w-4 h-4 text-teal shrink-0" />
                  {qualifiesFreeDelivery ? (
                    <span className="text-teal-dark font-semibold">
                      Unlocked FREE oxygen-packed home delivery!
                    </span>
                  ) : (
                    <span>
                      Add{" "}
                      <strong className="text-coral">
                        {formatPrice(remainingForFree)}
                      </strong>{" "}
                      more for free delivery
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white overflow-hidden">
                  <div
                    className="h-full bg-teal transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (subtotal / siteConfig.freeDeliveryThreshold) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {items.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-aqua-soft mx-auto flex items-center justify-center text-teal">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-lg text-navy">
                      Your tank cart is empty
                    </p>
                    <p className="text-sm text-navy/65 mt-1">
                      Explore quarantined ornamental fish, live plants, and
                      aquascaping gear.
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-sm min-h-[44px]"
                  >
                    Browse Fish & Supplies
                  </Link>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li
                        key={item.key}
                        className="flex gap-3 p-3 rounded-2xl border border-navy/10 bg-slate-50/70"
                      >
                        <Link
                          href={`/shop/${item.slug}`}
                          onClick={closeCart}
                          className="shrink-0"
                        >
                          <ImageWithSkeleton
                            src={item.image}
                            alt={item.name}
                            width={76}
                            height={76}
                            wrapperClassName="w-[76px] h-[76px] rounded-xl"
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/shop/${item.slug}`}
                              onClick={closeCart}
                              className="font-heading font-semibold text-sm text-navy hover:text-teal line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-navy/40 hover:text-red-600 p-1 -mr-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-navy/60 mt-0.5">
                            Size: {item.size} • {formatPrice(item.price)} each
                          </p>
                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-xl border border-navy/15 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="w-9 h-9 flex items-center justify-center text-navy hover:bg-aqua-soft/60 rounded-l-xl"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-sm font-semibold text-navy">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="w-9 h-9 flex items-center justify-center text-navy hover:bg-aqua-soft/60 rounded-r-xl"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="font-heading font-bold text-sm text-navy">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Order Summary */}
                  <div className="rounded-2xl bg-aqua-soft/50 border border-teal/15 p-4 space-y-2 text-sm">
                    <div className="flex justify-between text-navy/80">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-navy/80">
                      <span>Oxygen-Packed Delivery</span>
                      <span>
                        {deliveryFee === 0 ? (
                          <span className="text-teal font-semibold">FREE</span>
                        ) : (
                          formatPrice(deliveryFee)
                        )}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-navy/10 flex justify-between font-heading font-bold text-base text-navy">
                      <span>Estimated Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  {/* Checkout Form */}
                  <form
                    id="whatsapp-checkout-form"
                    onSubmit={handleWhatsAppCheckout}
                    className="space-y-3 pt-2 border-t border-navy/10"
                  >
                    <h3 className="font-heading font-bold text-base text-navy">
                      Delivery Details
                    </h3>

                    {error && (
                      <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                        {error}
                      </p>
                    )}

                    {orderSent && (
                      <div className="text-xs text-teal-dark bg-aqua-soft border border-teal/20 rounded-xl px-3 py-2.5 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-teal" />
                        <div>
                          <p className="font-semibold">
                            WhatsApp order window opened!
                          </p>
                          <p className="mt-0.5">
                            Send the pre-filled message in WhatsApp to confirm
                            your live fish delivery slot.{" "}
                            <button
                              type="button"
                              onClick={clearCart}
                              className="underline font-semibold"
                            >
                              Clear cart
                            </button>
                          </p>
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-xs font-semibold text-navy mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Arjun Menon"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-phone"
                        className="block text-xs font-semibold text-navy mb-1"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-address"
                        className="block text-xs font-semibold text-navy mb-1"
                      >
                        Delivery Address & Landmark *
                      </label>
                      <textarea
                        id="checkout-address"
                        rows={2}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House/Flat, Street, City & PIN Code"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-slot"
                        className="block text-xs font-semibold text-navy mb-1"
                      >
                        Preferred Delivery Time
                      </label>
                      <select
                        id="checkout-slot"
                        value={deliveryTime}
                        onChange={(e) => setDeliveryTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal"
                      >
                        {DELIVERY_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Sticky Footer CTA */}
            {items.length > 0 && (
              <div className="p-4 border-t border-navy/10 bg-white space-y-2">
                <button
                  type="submit"
                  form="whatsapp-checkout-form"
                  className="w-full min-h-[48px] rounded-xl bg-coral hover:bg-coral-hover text-white font-heading font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send Order via WhatsApp ({formatPrice(total)})</span>
                </button>
                <p className="text-[11px] text-center text-navy/60">
                  Pay securely via UPI / Card / COD once stock & delivery slot
                  are confirmed.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

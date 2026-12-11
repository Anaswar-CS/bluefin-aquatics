import { CreditCard, Headphones, ShieldCheck, Truck } from "lucide-react";
import { formatPrice, siteConfig } from "@/lib/data";

export default function InfoStrip() {
  const items = [
    {
      icon: Truck,
      title: "Home Delivery",
      desc: `Free delivery above ${formatPrice(siteConfig.freeDeliveryThreshold)}`,
    },
    {
      icon: Headphones,
      title: "Customer Support",
      desc: "7-day tank & water parameter help",
    },
    {
      icon: ShieldCheck,
      title: "Safe Oxygen-Packed",
      desc: "Double-bagged medical O₂ & insulated",
    },
    {
      icon: CreditCard,
      title: "Easy Payments",
      desc: "UPI, Cards, Netbanking & WhatsApp",
    },
  ];

  return (
    <section
      aria-label="Store highlights"
      className="relative z-20 -mt-7 sm:-mt-9 max-w-7xl mx-auto px-4 sm:px-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 rounded-3xl bg-white p-4 sm:p-6 shadow-card border border-navy/10">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-3.5 p-2 rounded-2xl hover:bg-aqua-soft/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-aqua-soft text-teal flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-sm sm:text-base text-navy">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-navy/65">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

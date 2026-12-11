import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Refund & Live Arrival Guarantee",
  description: `100% Live Arrival Guarantee, unboxing video rules, and refund policy for ${siteConfig.storeName}.`,
};

export default function RefundPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-navy">
        Refund & Live Arrival Policy
      </h1>
      <div className="rounded-3xl bg-white border border-navy/10 p-6 sm:p-8 shadow-card space-y-5 text-sm sm:text-base text-navy/80 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            1. 100% Live Arrival Guarantee
          </h2>
          <p>
            Every live fish and aquatic plant shipped by {siteConfig.storeName}{" "}
            is covered by our Live Arrival Guarantee. In the rare event of a
            Dead-on-Arrival (DOA) specimen, we issue a full specimen credit or
            direct UPI/bank refund.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            2. Simple 2-Step Claim Process
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              Record a continuous, unedited unboxing video starting from the
              sealed shipping carton through opening the inner oxygen bag.
            </li>
            <li>
              Send the video via WhatsApp ({siteConfig.phone}) within{" "}
              <strong>2 hours of courier delivery</strong>.
            </li>
          </ul>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            3. Tanks, Filters & Hardware
          </h2>
          <p>
            Unopened hardware items may be returned within 7 days of delivery.
            Damaged glass aquariums must be reported with unboxing photos on the
            day of delivery for an immediate replacement.
          </p>
        </section>
      </div>
    </div>
  );
}

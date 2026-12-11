import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms of service and live ornamental fish shipping conditions for ${siteConfig.storeName}.`,
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-navy">
        Terms & Conditions
      </h1>
      <div className="rounded-3xl bg-white border border-navy/10 p-6 sm:p-8 shadow-card space-y-5 text-sm sm:text-base text-navy/80 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            1. Ornamental Aquarium Purpose Only
          </h2>
          <p>
            All livestock sold by {siteConfig.storeName} is strictly ornamental
            for home and office display aquariums, ponds, and aquascapes.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            2. Live Animal Colour & Size Variation
          </h2>
          <p>
            Studio photographs show representative specimens under balanced
            aquarium lighting. Subtle natural variations in fin shape, pattern,
            and stress coloration right after unboxing are normal and settle
            within 24–48 hours of acclimation.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            3. Buyer Responsibility for Cycled Tanks
          </h2>
          <p>
            Customers are responsible for maintaining a cycled, dechlorinated
            aquarium with appropriate temperature, filtration, and compatible
            tank mates as listed on each species care profile.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            4. Delivery Scheduling
          </h2>
          <p>
            To protect fish health during heatwaves or heavy storms,{" "}
            {siteConfig.storeName} may coordinate an optimal dispatch window with
            you via WhatsApp.
          </p>
        </section>
      </div>
    </div>
  );
}

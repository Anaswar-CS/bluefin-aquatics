import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.storeName} collects and protects customer contact and delivery details.`,
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-navy">
        Privacy Policy
      </h1>
      <div className="rounded-3xl bg-white border border-navy/10 p-6 sm:p-8 shadow-card space-y-5 text-sm sm:text-base text-navy/80 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            1. Information We Collect
          </h2>
          <p>
            When you place an order via our cart checkout or contact form, we
            collect only your name, phone/WhatsApp number, delivery address, and
            preferred delivery window so we can dispatch your aquarium livestock
            and hardware safely.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            2. Local Browser Storage
          </h2>
          <p>
            Your shopping cart items and optional member profile are saved
            locally in your browser so your selections stay intact while you
            browse. We do not sell or share your personal details with
            third-party advertisers.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-heading font-bold text-lg text-navy">
            3. Contact for Data Requests
          </h2>
          <p>
            You may request updates or deletion of your order contact details at
            any time by emailing{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-teal font-semibold underline"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

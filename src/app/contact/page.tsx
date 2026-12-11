import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { buildWhatsAppLink, siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Reach Us & Showroom Location",
  description: `Contact ${siteConfig.storeName} in ${siteConfig.location} via phone, WhatsApp, email, or visit our aquarium showroom.`,
};

export default function ContactPage() {
  const waUrl = buildWhatsAppLink(
    `Hi ${siteConfig.storeName}! I'd like to ask about visiting the store or ordering fish.`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <div className="rounded-3xl bg-gradient-to-r from-navy via-navy-dark to-teal-dark text-white p-8 sm:p-12 shadow-lg">
        <span className="text-xs font-bold uppercase tracking-widest text-aqua-glow">
          Reach Us
        </span>
        <h1 className="font-heading font-bold text-3xl sm:text-4xl mt-1">
          Visit Our Showroom or Message Us Anytime
        </h1>
        <p className="text-sm sm:text-base text-white/80 mt-2 max-w-2xl">
          Have questions about water parameters, compatible fish, or home
          delivery slots? Our team in {siteConfig.location} is happy to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details + Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-white border border-navy/10 p-6 shadow-card space-y-5">
            <h2 className="font-heading font-bold text-xl text-navy">
              Store Details
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-aqua-soft text-teal flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-navy/60 font-medium">
                    Phone
                  </span>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="font-bold text-navy hover:text-teal"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-aqua-soft text-teal flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-navy/60 font-medium">
                    WhatsApp Desk
                  </span>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#128C7E] hover:underline"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-aqua-soft text-teal flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-navy/60 font-medium">
                    Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-bold text-navy hover:text-teal"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-aqua-soft text-teal flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-navy/60 font-medium">
                    Address
                  </span>
                  <p className="font-medium text-navy">{siteConfig.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-aqua-soft text-teal flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="block text-xs text-navy/60 font-medium mb-1">
                    Opening Hours
                  </span>
                  <div className="space-y-1">
                    {siteConfig.openingHours.map((slot) => (
                      <div
                        key={slot.days}
                        className="flex justify-between text-xs sm:text-sm"
                      >
                        <span className="text-navy/70">{slot.days}</span>
                        <span className="font-semibold text-navy">
                          {slot.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Map Embed */}
          <div className="rounded-3xl overflow-hidden border border-navy/10 shadow-card bg-white">
            <iframe
              title={`${siteConfig.storeName} Showroom Map`}
              src={siteConfig.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-64 border-0"
            />
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

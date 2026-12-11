import {
  Facebook,
  Fish,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white pt-14 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          {/* Store Info */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl bg-teal flex items-center justify-center">
                <Fish className="w-6 h-6 text-aqua-glow" />
              </span>
              <div>
                <span className="font-heading font-bold text-xl block">
                  {siteConfig.storeName}
                </span>
                <span className="text-xs text-aqua-glow">
                  {siteConfig.location}
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/75 leading-relaxed">
              Quarantined ornamental aquarium fish, live aquatic plants, and
              precision aquascaping gear. Packed with pure medical-grade oxygen
              for safe doorstep arrival.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs text-aqua-glow font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>100% Live Arrival Guarantee</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/shop"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Shop All Fish & Gear
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=freshwater"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Freshwater Tropicals
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=marine"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Marine & Reef Fish
                </Link>
              </li>
              <li>
                <Link
                  href="/our-story"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Our Story & Quarantine
                </Link>
              </li>
              <li>
                <Link
                  href="/care-guide"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Aquarium Care Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Reach Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">
              Store Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/terms"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/refund"
                  className="hover:text-aqua-glow transition-colors py-1 inline-block"
                >
                  Refund & Live Arrival Policy
                </Link>
              </li>
            </ul>

            <h4 className="font-heading font-semibold text-sm text-white mt-6 mb-3">
              Follow Our Tanks
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-teal flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5 text-aqua-glow" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-teal flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5 text-aqua-glow" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">
              Visit & Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-aqua shrink-0 mt-1" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-aqua shrink-0" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="hover:text-aqua-glow transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-aqua shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-aqua-glow transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10 text-xs text-white/65 space-y-1">
              {siteConfig.openingHours.map((slot) => (
                <div key={slot.days} className="flex justify-between gap-2">
                  <span>{slot.days}:</span>
                  <span className="text-white/90 font-medium">{slot.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60 md:pr-44">
          <p>
            © {new Date().getFullYear()} {siteConfig.storeName}. Ornamental
            Aquarium Fish & Aquascaping Only.
          </p>
          <p>Healthy Quarantined Stock • Oxygen-Packed Express Delivery</p>
        </div>
      </div>
    </footer>
  );
}

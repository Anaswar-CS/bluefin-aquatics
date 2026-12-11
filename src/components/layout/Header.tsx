"use client";

import {
  Fish,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/lib/data";

const NAV_LINKS = [
  { label: "Buy Now", href: "/shop" },
  { label: "Our Story", href: "/our-story" },
  { label: "Care Guide", href: "/care-guide" },
  { label: "Reach Us", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart } = useCart();
  const { user, openAuth } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Top Contact Bar (Structural reference: contact bar with phone, email, signup/login) */}
      <div className="bg-navy-dark text-white/90 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-aqua-glow transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-aqua" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-aqua-glow transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-aqua" />
              <span>{siteConfig.email}</span>
            </a>
            <span className="hidden lg:inline text-white/60">
              • {siteConfig.location}
            </span>
          </div>
          <button
            type="button"
            onClick={openAuth}
            className="inline-flex items-center gap-1.5 font-medium text-aqua-glow hover:text-white transition-colors whitespace-nowrap py-1"
          >
            <User className="w-3.5 h-3.5" />
            <span>{user ? `Hi, ${user.name.split(" ")[0]}` : "Signup / Login"}</span>
          </button>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-navy/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-teal rounded-xl pr-2"
          >
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy to-teal flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Fish className="w-6 h-6 text-aqua-glow" />
            </span>
            <div className="leading-tight min-w-0">
              <span className="font-heading font-bold text-base sm:text-xl text-navy block tracking-tight whitespace-nowrap">
                {siteConfig.storeName}
              </span>
              <span className="text-[11px] text-teal font-medium hidden sm:block">
                {siteConfig.location}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px] flex items-center ${
                    active
                      ? "bg-aqua-soft text-navy"
                      : "text-navy/80 hover:text-navy hover:bg-navy/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Search + Cart + Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Desktop Inline Search */}
            <form
              onSubmit={handleSearch}
              className="hidden lg:flex items-center relative"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Betta, Discus, Plants..."
                aria-label="Search aquarium fish and supplies"
                className="w-56 xl:w-64 pl-9 pr-3 py-2 text-sm rounded-xl border border-navy/15 bg-aqua-soft/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal text-navy placeholder:text-navy/50"
              />
              <Search className="w-4 h-4 text-navy/50 absolute left-3 pointer-events-none" />
            </form>

            {/* Mobile/Tablet Search Toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              className="lg:hidden min-w-[44px] min-h-[44px] rounded-xl border border-navy/15 flex items-center justify-center text-navy hover:bg-aqua-soft/60 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart (${itemCount} items)`}
              className="relative min-w-[44px] min-h-[44px] px-3 rounded-xl bg-navy text-white hover:bg-teal transition-colors flex items-center gap-2 font-semibold text-sm shadow-sm"
            >
              <ShoppingBag className="w-5 h-5 text-aqua-glow" />
              <span className="hidden sm:inline">Cart</span>
              <span
                data-testid="cart-badge"
                className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-coral text-white text-xs font-bold"
              >
                {itemCount}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-w-[44px] min-h-[44px] rounded-xl border border-navy/15 flex items-center justify-center text-navy hover:bg-aqua-soft/60 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Search Dropdown */}
        {searchOpen && (
          <div className="lg:hidden border-t border-navy/10 bg-white px-4 py-3">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fish, plants, filters..."
                autoFocus
                className="flex-1 px-4 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-sm min-h-[44px]"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-navy/10 bg-white px-4 py-3 space-y-1"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl font-semibold text-sm min-h-[44px] ${
                    active
                      ? "bg-aqua-soft text-navy"
                      : "text-navy/85 hover:bg-navy/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}

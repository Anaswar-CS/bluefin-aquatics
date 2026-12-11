import type { Metadata } from "next";
import localFont from "next/font/local";
import CartDrawer from "@/components/cart/CartDrawer";
import AuthModal from "@/components/layout/AuthModal";
import DailyBanner from "@/components/layout/DailyBanner";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import WhatsAppFloatingButton from "@/components/layout/WhatsAppFloatingButton";
import Providers from "@/components/Providers";
import { siteConfig } from "@/lib/data";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bluefin-aquatics.vercel.app"),
  title: {
    default: `${siteConfig.storeName} | Ornamental Aquarium Fish Store in ${siteConfig.location}`,
    template: `%s | ${siteConfig.storeName}`,
  },
  description:
    "Every Aquarium Fish Under One Roof. Shop quarantined freshwater, marine, goldfish, koi, exotic imported fish, live plants, tanks & supplies with safe oxygen-packed delivery.",
  keywords: [
    "ornamental aquarium fish",
    "buy aquarium fish online",
    "freshwater tropical fish",
    "marine clownfish",
    "planted aquarium store",
    siteConfig.storeName,
    siteConfig.location,
  ],
  openGraph: {
    title: `${siteConfig.storeName} — Every Aquarium Fish Under One Roof`,
    description:
      "Healthy quarantined ornamental fish, live plants, and precision aquascaping gear delivered safely with pure oxygen.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-planted-tank.webp",
        width: 1200,
        height: 675,
        alt: `${siteConfig.storeName} planted aquarium showcase`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col antialiased selection:bg-aqua/40 selection:text-navy">
        <Providers>
          <DailyBanner />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <WhatsAppFloatingButton />
          <CartDrawer />
          <AuthModal />
        </Providers>
      </body>
    </html>
  );
}

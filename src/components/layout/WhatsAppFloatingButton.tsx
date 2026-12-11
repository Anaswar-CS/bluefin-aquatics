"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink, siteConfig } from "@/lib/data";

export default function WhatsAppFloatingButton() {
  const href = buildWhatsAppLink(
    `Hi ${siteConfig.storeName}! I'd like help choosing aquarium fish or placing an order.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ask on WhatsApp"
      className="fixed z-40 right-4 bottom-20 md:bottom-6 inline-flex items-center gap-2.5 rounded-full bg-[#128C7E] hover:bg-[#075E54] text-white font-semibold px-4 py-3 shadow-lg shadow-navy/25 transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-aqua focus:ring-offset-2 min-h-[48px]"
    >
      <MessageCircle className="w-5 h-5 shrink-0 fill-white/20" />
      <span className="hidden sm:inline text-sm">Ask on WhatsApp</span>
    </a>
  );
}

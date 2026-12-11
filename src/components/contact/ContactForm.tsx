"use client";

import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { buildWhatsAppLink, siteConfig } from "@/lib/data";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Fish Stock & Availability");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const whatsappDirectUrl = buildWhatsAppLink(
    `Hi ${siteConfig.storeName}! Enquiry (${topic}) from ${name || "Customer"} (${phone || "Phone"}):\n${message || "I have a question about aquarium fish."}`
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-navy/10 p-6 sm:p-8 shadow-card space-y-4"
    >
      <div>
        <h2 className="font-heading font-bold text-2xl text-navy">
          Send Us an Enquiry
        </h2>
        <p className="text-sm text-navy/70 mt-1">
          Ask about tank compatibility, custom rimless builds, or live stock
          reservations.
        </p>
      </div>

      {submitted && (
        <div className="rounded-2xl bg-aqua-soft border border-teal/25 p-4 flex items-start gap-3 text-sm text-navy">
          <CheckCircle2 className="w-5 h-5 text-teal shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Thank you, {name}!</p>
            <p className="text-navy/80 mt-0.5">
              Your enquiry has been noted. For an immediate reply with live
              tank photos, tap “Send via WhatsApp” below.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-navy mb-1"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Deshmukh"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-navy mb-1"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-xs font-semibold text-navy mb-1"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-navy/20 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal"
        >
          <option>Fish Stock & Availability</option>
          <option>Beginner Tank Setup Help</option>
          <option>Custom Rimless Tank / Aquascape</option>
          <option>Order Status / Live Arrival Support</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-navy mb-1"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your tank size, current fish, or what you'd like to order..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          className="min-h-[48px] px-6 rounded-xl bg-coral hover:bg-coral-hover text-white font-heading font-bold text-sm inline-flex items-center gap-2 transition-colors"
        >
          <Send className="w-4 h-4" />
          <span>Submit Enquiry</span>
        </button>

        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] px-6 rounded-xl bg-[#128C7E] hover:bg-[#075E54] text-white font-heading font-bold text-sm inline-flex items-center gap-2 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}

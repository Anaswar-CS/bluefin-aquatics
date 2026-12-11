"use client";

import { LogOut, UserCheck, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { siteConfig } from "@/lib/data";

export default function AuthModal() {
  const { user, isAuthOpen, closeAuth, login, logout } = useAuth();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  if (!isAuthOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    login({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Member login and signup"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-navy/10 relative">
        <button
          type="button"
          onClick={closeAuth}
          aria-label="Close modal"
          className="absolute right-4 top-4 w-10 h-10 rounded-xl hover:bg-navy/5 flex items-center justify-center text-navy"
        >
          <X className="w-5 h-5" />
        </button>

        {user ? (
          <div className="space-y-4 pt-2">
            <div className="w-12 h-12 rounded-2xl bg-aqua-soft flex items-center justify-center text-teal">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-xl text-navy">
                Welcome back, {user.name}
              </h2>
              <p className="text-sm text-navy/70 mt-1">
                Your contact details are saved for fast WhatsApp checkout at{" "}
                {siteConfig.storeName}.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-navy/10 p-4 text-sm space-y-1">
              <p>
                <span className="text-navy/60">Phone:</span>{" "}
                <strong>{user.phone}</strong>
              </p>
              {user.email && (
                <p>
                  <span className="text-navy/60">Email:</span>{" "}
                  <strong>{user.email}</strong>
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                closeAuth();
              }}
              className="w-full min-h-[44px] rounded-xl border border-navy/20 text-navy font-semibold text-sm hover:bg-navy/5 flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-teal">
                {siteConfig.storeName} Club
              </span>
              <h2 className="font-heading font-bold text-2xl text-navy mt-1">
                Signup / Login
              </h2>
              <p className="text-sm text-navy/70 mt-1">
                Save your details for faster fish orders & early exotic stock
                alerts.
              </p>
            </div>

            <div>
              <label
                htmlFor="auth-name"
                className="block text-xs font-semibold text-navy mb-1"
              >
                Your Name *
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Meera Nair"
                className="w-full px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </div>

            <div>
              <label
                htmlFor="auth-phone"
                className="block text-xs font-semibold text-navy mb-1"
              >
                WhatsApp Number *
              </label>
              <input
                id="auth-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </div>

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-navy mb-1"
              >
                Email (Optional)
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-coral hover:bg-coral-hover text-white font-heading font-bold text-sm transition-colors"
            >
              Continue to {siteConfig.storeName}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

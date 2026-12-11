"use client";

import { MotionConfig } from "framer-motion";
import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
    </MotionConfig>
  );
}

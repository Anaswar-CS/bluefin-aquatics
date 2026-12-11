import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B3954",
          dark: "#072638",
          light: "#124E72",
        },
        teal: {
          DEFAULT: "#0E7C86",
          dark: "#095B63",
          light: "#149AA6",
        },
        aqua: {
          DEFAULT: "#22D3EE",
          soft: "#E0F7FA",
          glow: "#67E8F9",
        },
        coral: {
          DEFAULT: "#C2410C",
          hover: "#9A3412",
          light: "#EA580C",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "1.25rem",
      },
      boxShadow: {
        card: "0 10px 30px -10px rgba(11, 57, 84, 0.12)",
        "card-hover": "0 20px 40px -12px rgba(14, 124, 134, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;

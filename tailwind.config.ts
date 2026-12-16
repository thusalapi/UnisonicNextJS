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
        brand: {
          DEFAULT: "#1B4332",
          light: "#2D6A4F",
          dark: "#0D2B1E",
          50: "#ECFDF5",
          100: "#D1FAE5",
        },
        gold: {
          DEFAULT: "#C9973F",
          light: "#E8C06A",
          dark: "#A37829",
        },
        cream: {
          DEFAULT: "#FAF7F2",
          50: "#FDFCFA",
          100: "#FAF7F2",
          200: "#F0EBE1",
          300: "#E4D9C8",
          400: "#D4C5AD",
        },
        charcoal: {
          DEFAULT: "#1C1C1E",
          50: "#F7F7F8",
          100: "#EBEBED",
          200: "#C8C8CC",
          300: "#A4A4A8",
          400: "#818186",
          500: "#636369",
          600: "#48484F",
          700: "#363639",
          800: "#2C2C2E",
          900: "#1C1C1E",
        },
        stone: "#6B6356", // darker than the old #7A7264 so small text passes contrast (5.5:1 on cream)
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      animation: {
        shimmer: "shimmer 1.5s ease-in-out infinite",
        "fade-in": "fadeIn 0.2s ease-out",
        "slide-down": "slideDown 0.25s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      boxShadow: {
        card: "0 2px 12px rgba(28, 28, 30, 0.07)",
        "card-hover": "0 8px 32px rgba(28, 28, 30, 0.14)",
        nav: "0 2px 20px rgba(28, 28, 30, 0.08)",
        dropdown: "0 8px 32px rgba(28, 28, 30, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;

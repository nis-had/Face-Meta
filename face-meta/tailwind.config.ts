import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          700: "var(--color-forest-700)",
          800: "var(--color-forest-800)",
        },
        sage: {
          100: "var(--color-sage-100)",
          400: "var(--color-sage-400)",
        },
        ivory: {
          100: "var(--color-ivory-100)",
        },
        charcoal: {
          900: "var(--color-charcoal-900)",
        },
        ink: {
          600: "var(--color-ink-600)",
        },
        hairline: "var(--color-hairline)",
        amber: {
          500: "var(--color-amber-500)",
        },
        terracotta: {
          600: "var(--color-terracotta-600)",
        },
        success: {
          600: "var(--color-success-600)",
        },
      },
      fontFamily: {
        editorial: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-desktop": ["64px", { lineHeight: "68px", letterSpacing: "-0.02em" }],
        "display-mobile": ["36px", { lineHeight: "42px", letterSpacing: "-0.02em" }],
        "h1-desktop": ["44px", { lineHeight: "52px", letterSpacing: "-0.015em" }],
        "h1-mobile": ["30px", { lineHeight: "38px", letterSpacing: "-0.015em" }],
        "h2-desktop": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em" }],
        "h2-mobile": ["24px", { lineHeight: "32px", letterSpacing: "-0.01em" }],
        label: ["11px", { lineHeight: "16px", letterSpacing: "0.08em" }],
      },
      borderRadius: {
        chip: "var(--radius-chip)",
        control: "var(--radius-control)",
        card: "var(--radius-card)",
        sheet: "var(--radius-sheet)",
      },
      boxShadow: {
        "elevation-1": "var(--shadow-1)",
        "elevation-2": "var(--shadow-2)",
      },
      maxWidth: {
        editorial: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
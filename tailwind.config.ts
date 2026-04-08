import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#080c14",
          surface: "#0f1724",
          card: "#131d2e",
          border: "#1e2d45",
          accent: "#6366f1",
          "accent-light": "#818cf8",
          "accent-glow": "#6366f133",
          live: "#ef4444",
          gold: "#f59e0b",
          teal: "#14b8a6",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "card-gradient":
          "linear-gradient(135deg, #131d2e 0%, #0f1724 100%)",
        "hero-gradient":
          "radial-gradient(ellipse 80% 50% at 50% -20%, #6366f140 0%, transparent 60%)",
        "accent-gradient":
          "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
        "live-gradient":
          "linear-gradient(135deg, #ef4444 0%, #f97316 100%)",
      },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.04) inset",
        "card-hover":
          "0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(99,102,241,0.3), 0 1px 0 rgba(255,255,255,0.06) inset",
        accent: "0 0 24px rgba(99,102,241,0.4)",
        glow: "0 0 40px rgba(99,102,241,0.2)",
      },
      animation: {
        "pulse-dot": "pulse-dot 2s cubic-bezier(0.4,0,0.6,1) infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

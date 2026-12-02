import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        surface: "#111114",
        "surface-2": "#18181d",
        "surface-3": "#202027",
        border: "#27272a",
        accent: {
          DEFAULT: "#4f8ef7",
          soft: "rgba(79, 142, 247, 0.12)",
        },
        ink: {
          DEFAULT: "#f5f5f7",
          secondary: "#a1a1aa",
          muted: "#71717a",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      borderRadius: {
        bezel: "1.5rem",
        "bezel-inner": "1.125rem",
        card: "1.125rem",
      },
      boxShadow: {
        "bezel-inner":
          "inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 20px 48px -24px rgba(0, 0, 0, 0.7)",
        "accent-subtle":
          "0 0 0 1px rgba(79, 142, 247, 0.28), 0 16px 40px -20px rgba(79, 142, 247, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;

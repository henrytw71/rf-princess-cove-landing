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
        cream: "#F7F5F0",
        ink: "#1C1C1E",
        slate: "#4A4A4F",
        accent: "#8B6F47",
        "accent-dark": "#6E5636",
        navy: "#2C3E50",
        whatsapp: "#25D366",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 40px rgba(28, 28, 30, 0.08)",
        lift: "0 16px 48px rgba(28, 28, 30, 0.12)",
      },
      letterSpacing: {
        caps: "0.2em",
      },
    },
  },
  plugins: [],
};

export default config;

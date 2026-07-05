import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",       // near-black brand base
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E7CE73",
          dark: "#A8842A",
        },
        paper: "#FFFFFF",
        haze: "#F5F5F5",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        premium: "0 20px 50px -20px rgba(0,0,0,0.35)",
        gold: "0 10px 30px -10px rgba(212,175,55,0.5)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp .6s ease forwards",
      },
    },
  },
  plugins: [],
};
export default config;

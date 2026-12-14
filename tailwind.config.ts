import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem", xl: "2.5rem" }, screens: { "2xl": "1360px" } },
    extend: {
      colors: {
        forest: { DEFAULT: "#1F3A2B", 50: "#EEF3EF", 100: "#D7E3DA", 300: "#7E9C86", 500: "#2D5440", 700: "#1F3A2B", 800: "#172C21", 900: "#0F1E16" },
        olive: { DEFAULT: "#6E7B3C", 100: "#E9EBD9", 300: "#A9B27A", 500: "#6E7B3C", 700: "#4F5A28" },
        ivory: { DEFAULT: "#FAF7F0", 100: "#F5F0E5" },
        sand: { DEFAULT: "#EADFCB", 100: "#F2EBDD", 300: "#D9C9AA", 500: "#BFA77E" },
        charcoal: { DEFAULT: "#1E1F1B", 600: "#4A4B45", 500: "#6B6C64", 400: "#8E8F86" },
        gold: { DEFAULT: "#B08D4C", 300: "#D4BC8C", 600: "#8E6F35" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 6vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(2.25rem, 4.4vw, 3.75rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.12", letterSpacing: "-0.015em" }],
      },
      letterSpacing: { eyebrow: "0.18em" },
      maxWidth: { prose: "68ch" },
      keyframes: { ticker: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } } },
    },
  },
  plugins: [typography],
};
export default config;

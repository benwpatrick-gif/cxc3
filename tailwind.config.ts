import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: "#0b0b0c", soft: "#111113" },
        text: { DEFAULT: "#e6e7e9", muted: "#b5b7bc" },
        card: "#0e0e10",
        border: "#222226",
        accent: "#c7ff6b",
      },
      boxShadow: { soft: "0 10px 30px rgba(0,0,0,0.35)" },
    },
  },
  darkMode: ["class"],
  plugins: [],
} satisfies Config;

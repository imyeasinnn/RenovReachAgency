import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#080D0B",
        base2: "#101A15",
        forest: "#14221A",
        card: "#17261E",
        emerald: "#18A66A",
        sage: "#8DBFA3",
        mint: "#B5E8CB",
        ink: "#F3F7F4",
        muted: "#A5B2AA",
        line: "#26382D",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: [
          '"Plus Jakarta Sans"',
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        emerald: "0 24px 60px -28px rgba(24,166,106,0.55)",
        panel: "0 30px 80px -40px rgba(0,0,0,0.9)",
      },
    },
  },
  plugins: [],
};

export default config;

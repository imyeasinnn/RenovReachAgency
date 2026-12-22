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
        sage: "#B7D2C3",
        mint: "#B5E8CB",
        ink: "#F5FAF7",
        muted: "#D5E5DC",
        line: "#26382D",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: [
          "var(--font-jakarta)",
          "var(--font-inter)",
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

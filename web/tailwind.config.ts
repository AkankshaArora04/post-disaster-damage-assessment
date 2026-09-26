import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        deep: "#060d16",
        navy: {
          DEFAULT: "#0b1c2d",
          elevated: "#122538",
          panel: "#163049",
        },
        ink: "#f8fafc",
        mute: "#94a3b8",
        cyan: {
          DEFAULT: "#22d3ee",
          soft: "#5eead4",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Syne", "sans-serif"],
        body: ["var(--font-body)", "DM Sans", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(34, 211, 238, 0.15)",
      },
      backgroundImage: {
        "hero-veil":
          "linear-gradient(105deg, rgba(6,13,22,0.92) 0%, rgba(6,13,22,0.55) 45%, rgba(6,13,22,0.35) 100%)",
      },
    },
  },
  plugins: [],
} satisfies Config;

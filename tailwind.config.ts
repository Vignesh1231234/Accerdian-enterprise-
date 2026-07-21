import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./app/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12163A",
          soft: "#1B2150",
          faint: "#3A4070",
        },
        parchment: {
          DEFAULT: "#F7F5EF",
          dim: "#EFEBE0",
        },
        brass: {
          DEFAULT: "#C9A227",
          soft: "#E4C765",
          deep: "#9C7B15",
        },
        signal: {
          DEFAULT: "#0EA5A0",
          soft: "#5FCFC9",
          deep: "#087B77",
        },
        slate: {
          DEFAULT: "#5B6178",
          light: "#8B90A3",
        },
        line: "#E2DECF",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1240px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,22,58,0.04), 0 12px 32px -16px rgba(18,22,58,0.18)",
        raised: "0 24px 60px -24px rgba(18,22,58,0.35)",
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(18,22,58,0.06) 1px, transparent 0)",
      },
      keyframes: {
        rise: {
          "0%": { transform: "scaleY(0)" },
          "100%": { transform: "scaleY(1)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(.22,1,.36,1) forwards",
        fadeUp: "fadeUp 0.7s cubic-bezier(.22,1,.36,1) forwards",
        drift: "drift 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;

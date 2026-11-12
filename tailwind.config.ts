import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          900: "var(--forest-900, #12261C)",
          800: "var(--forest-800, #183727)",
          700: "var(--forest-700, #1F4D36)",
          600: "var(--forest-600, #275C41)",
          500: "var(--forest-500, #2F6B4C)",
          400: "var(--forest-400, #408560)",
        },
        sage: {
          500: "var(--sage-500, #73937A)",
          400: "var(--sage-400, #8FAFA6)",
          300: "var(--sage-300, #A9C2AE)",
          200: "var(--sage-200, #C8D8CC)",
          100: "var(--sage-100, #E3ECE4)",
          50: "var(--sage-50, #F0F5F1)",
        },
        offwhite: "var(--offwhite, #F6F5F0)",
        charcoal: {
          900: "var(--charcoal-900, #1E2321)",
          800: "var(--charcoal-800, #313835)",
          700: "var(--charcoal-700, #3D4642)",
          600: "var(--charcoal-600, #4A524E)",
          500: "var(--charcoal-500, #67716C)",
          400: "var(--charcoal-400, #8C9691)",
        },
        signal: {
          DEFAULT: "var(--signal, #C9A44C)",
          light: "var(--signal-light, #E3C37A)",
          muted: "var(--signal-muted, #9D7C2B)",
        },
        // Desaturated status tokens
        status: {
          success: {
            text: "var(--status-success-text, #1E4F32)",
            bg: "var(--status-success-bg, #E6F2EA)",
            border: "var(--status-success-border, #9DC8AD)",
          },
          warning: {
            text: "var(--status-warning-text, #785215)",
            bg: "var(--status-warning-bg, #FAF3E3)",
            border: "var(--status-warning-border, #DFC185)",
          },
          error: {
            text: "var(--status-error-text, #7E2828)",
            bg: "var(--status-error-bg, #F9EAEA)",
            border: "var(--status-error-border, #D99E9E)",
          },
          info: {
            text: "var(--status-info-text, #214358)",
            bg: "var(--status-info-bg, #E7F0F5)",
            border: "var(--status-info-border, #9BB9CA)",
          },
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
        tight: "-0.01em",
      },
      backgroundImage: {
        "circuit-grid": "radial-gradient(circle, var(--sage-300) 1px, transparent 1px)",
      },
      animation: {
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;


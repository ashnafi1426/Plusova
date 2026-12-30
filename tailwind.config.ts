import type { Config } from "tailwindcss";

/**
 * Shared design tokens for Plusova Media Solution.
 * Deep teal (#0A5666), bright aqua-teal (#5CC6D6), and warm cream (#F6F2E9)
 * match the official Plusova Media Solution logo.
 */
export const designTokens = {
  colors: {
    gold: {
      50: "#F6F2E9",
      100: "#E4F4F7",
      200: "#BFE3EA",
      300: "#8ED4E0",
      400: "#72CEDC",
      500: "#5CC6D6",
      600: "#35A9BC",
      700: "#0A5666",
      800: "#084452",
      900: "#052E38",
      DEFAULT: "#5CC6D6",
    },
    ink: {
      50: "#F4F8F9",
      100: "#E6EFF2",
      200: "#D0E1E6",
      300: "#A8C5CE",
      500: "#4A6B75",
      700: "#154856",
      900: "#063B47",
      DEFAULT: "#063B47",
    },
    success: {
      DEFAULT: "#15803D",
      light: "#DCFCE7",
    },
    warning: {
      DEFAULT: "#B45309",
      light: "#FEF3C7",
    },
    danger: {
      DEFAULT: "#B91C1C",
      light: "#FEE2E2",
    },
  },
  fontFamily: {
    sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
    heading: ["var(--font-montserrat)", "system-ui", "sans-serif"],
  },
  borderRadius: {
    card: "12px",
    pill: "9999px",
  },
  boxShadow: {
    soft: "0 10px 30px -10px rgba(17, 17, 17, 0.08), 0 4px 10px -4px rgba(17, 17, 17, 0.04)",
  },
} as const;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: designTokens.colors,
      fontFamily: {
        sans: [...designTokens.fontFamily.sans],
        heading: [...designTokens.fontFamily.heading],
      },
      borderRadius: designTokens.borderRadius,
      boxShadow: designTokens.boxShadow,
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

/**
 * Shared design tokens for Key Digital Marketing.
 * Base gold (#D9A441) matches the brand key & crown logo.
 */
export const designTokens = {
  colors: {
    gold: {
      50: "#FDF9EE",
      100: "#F9EFD4",
      200: "#F2DDA8",
      300: "#EAC673",
      400: "#E1B24F",
      500: "#D9A441",
      600: "#B88428",
      700: "#946520",
      800: "#78511F",
      900: "#63431E",
      DEFAULT: "#D9A441",
    },
    ink: {
      50: "#F8F8F8",
      100: "#F0F0F0",
      200: "#E5E5E5",
      300: "#D4D4D4",
      500: "#737373",
      700: "#404040",
      900: "#111111",
      DEFAULT: "#111111",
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
    sans: ["var(--font-roboto)", "system-ui", "sans-serif"],
    heading: ["var(--font-mulish)", "system-ui", "sans-serif"],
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

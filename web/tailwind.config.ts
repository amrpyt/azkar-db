import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        md: "1.5rem",
        lg: "2rem",
        xl: "3rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        primary: {
          50: "#edf7f3",
          100: "#d3efe4",
          200: "#a7dfc9",
          300: "#7acfaa",
          400: "#4ebf8c",
          500: "#27b172",
          600: "#1c8957",
          700: "#146642",
          800: "#0d4430",
          900: "#06281d",
          DEFAULT: "#27b172",
        },
        sand: {
          50: "#fdfaf5",
          100: "#fbf3e6",
          200: "#f6e4c8",
          300: "#f0d4a8",
          400: "#eac58a",
          500: "#e3b06a",
          600: "#c4944e",
          700: "#9b7239",
          800: "#6d4f25",
          900: "#382a12",
        },
        ink: {
          50: "#f4f5f7",
          100: "#e6e9ef",
          200: "#cbd3de",
          300: "#a9b2c7",
          400: "#7a86a6",
          500: "#576384",
          600: "#424c66",
          700: "#30384b",
          800: "#1f2533",
          900: "#121521",
          DEFAULT: "#1f2533",
        },
      },
      fontFamily: {
        sans: ["var(--font-latin)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "var(--font-latin)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -15px rgba(31, 37, 51, 0.2)",
      },
    },
  },
  plugins: [typography],
};

export default config;

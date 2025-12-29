import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2982BA",
          50: "#E8F4FA",
          100: "#D1E9F5",
          200: "#A3D3EB",
          300: "#75BDE1",
          400: "#47A7D7",
          500: "#2982BA",
          600: "#216895",
          700: "#194E70",
          800: "#10344A",
          900: "#081A25",
        },
        secondary: {
          DEFAULT: "#FFAD00",
          50: "#FFF8E5",
          100: "#FFF1CC",
          200: "#FFE399",
          300: "#FFD566",
          400: "#FFC733",
          500: "#FFAD00",
          600: "#CC8A00",
          700: "#996800",
          800: "#664500",
          900: "#332300",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

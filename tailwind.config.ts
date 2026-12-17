import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        surface: { light: "#F5F9FC", dark: "#0A0D12" },
        card: { light: "#FFFFFF", dark: "#11161E" },
        border: { light: "#D8E4EE", dark: "#212A36" },
        accent: { DEFAULT: "#D9531E", hover: "#B84214" },
        baby: { DEFAULT: "#7BC8F6", deep: "#0E79B2", soft: "#E8F5FD" },
      },
    },
  },
  plugins: [],
};

export default config;

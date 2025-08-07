import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1D4ED8", // Change this to your desired primary color
          foreground: "#FFFFFF", // Change this to your desired primary foreground color
        },
        destructive: {
          DEFAULT: "#DC2626", // Change this to your desired destructive color
          foreground: "#FFFFFF", // Change this to your desired destructive foreground color
        },
        secondary: {
          DEFAULT: "#6B7280", // Change this to your desired secondary color
          foreground: "#FFFFFF", // Change this to your desired secondary foreground color
        },
        accent: {
          DEFAULT: "#F59E0B", // Change this to your desired accent color
          foreground: "#FFFFFF", // Change this to your desired accent foreground color
        },
        background: "#F3F4F6", // Change this to your desired background color
        ring: "#3B82F6", // Change this to your desired ring color
        input: "#D1D5DB", // Change this to your desired input border color
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;

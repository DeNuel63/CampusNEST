import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1B4FD8",
          dark: "#1740B0"
        },
        accent: "#F59E0B",
        success: "#10B981",
        danger: "#EF4444",
        warning: "#F97316",
        surface: "#FFFFFF",
        border: "#E5E7EB",
        muted: "#6B7280",
        ink: "#111827"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 14px 35px rgba(17, 24, 39, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

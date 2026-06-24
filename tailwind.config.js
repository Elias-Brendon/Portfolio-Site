/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#05070d",
          900: "#0a0e1a",
          800: "#10162a",
          700: "#1a2238",
        },
        ink: {
          50: "#f5f7fb",
          200: "#c9d1e0",
          400: "#8a93a8",
        },
        cyan: {
          400: "#38e0e0",
          500: "#22c5d6",
          600: "#1aa3b3",
        },
        accent: {
          orange: "#ff8a4c",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(56, 224, 224, 0.25)",
      },
    },
  },
  plugins: [],
};

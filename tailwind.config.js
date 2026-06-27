/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Professional medium-dark theme + a red accent, used uniformly across
        // the whole site including Hero. Contrast checked against WCAG AA (4.5:1
        // normal text / 3:1 large-bold) for every text/bg pairing below.
        base: "#1B1D22", // primary background — medium-dark slate, not pure black
        surface: "#24262C", // card background, one step up from base
        line: "#34373D", // borders/dividers
        ink: {
          DEFAULT: "#F5F5F5", // primary text (15.7:1 on base)
          muted: "#9CA3AF", // secondary text (6.6:1 on base)
        },
        accent: {
          DEFAULT: "#F87171", // bright red — text/icons/links on dark bg (6.1:1 on base)
          deep: "#B91C1C", // rich red — button/fill backgrounds, pairs with white text (6.5:1)
          glow: "#FCA5A5", // soft pink-red — spotlight glow tint, placeholder gradients
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(248, 113, 113, 0.25)",
      },
      keyframes: {
        spotlight: {
          "0%": { opacity: "0", transform: "translate(-72%, -62%) scale(0.5)" },
          "100%": { opacity: "1", transform: "translate(-50%, -40%) scale(1)" },
        },
      },
      animation: {
        spotlight: "spotlight 2s ease 0.75s 1 forwards",
      },
    },
  },
  plugins: [],
};

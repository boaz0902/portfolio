/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "#111111",
        line: "rgba(255, 255, 255, 0.08)",
        text: "#f5f5f0",
        muted: "#8a8a85",
        accent: "#c9a96e",
        "accent-hover": "#e0c58f",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
      boxShadow: {
        gold: "0 0 35px rgba(201, 169, 110, 0.12)",
      },
    },
  },
  plugins: [],
};

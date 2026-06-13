// tailwind.config.js
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0ea5e9",
        secondary: "#f97316",
        light: "#f8fafc",
        dark: "#0f172a",
        accent: "#38bdf8",
      },
      fontFamily: {
        display: ["Outfit"],
        sans: ["Inter"],
      },
    },
  },
  plugins: [],
}

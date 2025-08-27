/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0ea5e9", // sky-500 vibe
          dark: "#0369a1",
          light: "#38bdf8"
        }
      },
      boxShadow: {
        glass: "0 8px 32px rgba(14,165,233,0.15)"
      },
      backdropBlur: {
        xs: "2px"
      }
    },
  },
  plugins: [],
}
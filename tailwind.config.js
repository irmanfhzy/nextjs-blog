/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.jsx", "./components/**/*.jsx"],
  theme: {
    extend: {
      fontFamily: {
        playfairDisplay: ["var(--font-playfair-display)", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

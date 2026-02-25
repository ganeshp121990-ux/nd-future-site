/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'rich-black': '#050505',
        'charcoal': '#0A0A0A',
        'gold': '#D4AF37',
        'gold-light': '#F4DFB6',
        'gold-dim': '#8A7146',
        'silver': '#C0C0C0',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

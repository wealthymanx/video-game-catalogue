/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'bitcount': ['Bitcount Grid Single', 'monospace'],
      }, 
      colors: { 
        accent: "#BD93F9"
      }
    },
  },
  plugins: [],
}


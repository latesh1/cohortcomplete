/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // important: enables class-based dark mode
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', // adjust as needed
    './components/**/*.{js,ts,jsx,tsx}', // include component folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

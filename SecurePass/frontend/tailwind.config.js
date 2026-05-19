/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkNavy: '#0f172a',
        purple: '#6d28d9',
        blue: '#2563eb',
      }
    },
  },
  plugins: [],
}

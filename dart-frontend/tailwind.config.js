/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#15803d',   // nice green for rescue theme
        accent: '#f59e0b',    // warm orange
      }
    },
  },
  plugins: [],
}
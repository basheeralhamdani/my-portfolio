/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#2563eb', // A nice blue, similar to your CV
        'dark-bg': '#1a202c', // A dark background
        'light-text': '#edf2f7',
      }
    },
  },
  plugins: [],
}
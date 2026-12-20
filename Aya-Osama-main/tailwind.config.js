/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gradientColorStops: {
        fgColor: {
          start: '#ff7f50', // Example start color
          end: '#1e90ff',   // Example end color
        },
      },
    },
  },
  plugins: [],
}
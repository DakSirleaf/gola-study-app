/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'exam-blue': '#2C3E50',
        'exam-gray': '#ECF0F1',
        'exam-dark': '#34495E',
      },
    },
  },
  plugins: [],
}

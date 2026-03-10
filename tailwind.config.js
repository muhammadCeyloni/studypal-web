/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- This tells Tailwind to style your React files
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#7317cf",
        "background-light": "#f7f6f8",
        "background-dark": "#191121",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
      borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
    },
  },
  plugins: [],
}
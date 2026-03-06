/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        surface: {
          light: '#f8fafc',
          dark: '#0f172a',
        },
        accent: {
          light: '#0ea5e9',
          dark: '#38bdf8',
        },
      },
    },
  },
  plugins: [],
}

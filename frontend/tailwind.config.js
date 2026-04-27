/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9f9',
          100: '#d4f1f1',
          500: '#20b2aa',
          600: '#1a9a92',
          700: '#16857d',
        },
        teal: {
          500: '#20b2aa',
          600: '#1a9a92',
          700: '#16857d',
        },
      },
    },
  },
  plugins: [],
}

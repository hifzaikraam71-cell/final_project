/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        admin: {
          sidebar: '#081028',
          active: '#1e3a8a',
          hover: '#1e293b',
          bg: '#f3f4f6',
        }
      }
    },
  },
  plugins: [],
}

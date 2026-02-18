/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        boton: "var(--boton)",
        shadow: "var(--shadow)",
      },
    },
  },
  plugins: [],
}
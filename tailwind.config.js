/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        evoxBlue: "#007AFF",
        evoxAccent: "#FF6A00"
      }
    }
  },
  plugins: []
};

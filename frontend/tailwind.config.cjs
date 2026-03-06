/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f9f6",
          100: "#e2f1e8",
          300: "#86c6a4",
          500: "#1f7a56",
          600: "#166347",
          700: "#0f4f39",
          900: "#082f24"
        },
        sand: {
          50: "#fbf7f1",
          100: "#f2e8d9",
          200: "#e8d4b6"
        },
        accent: {
          500: "#b78f3f",
          600: "#9f7730"
        }
      },
      boxShadow: {
        card: "0 14px 38px rgba(8, 25, 21, 0.10)",
        glow: "0 8px 24px rgba(183, 143, 63, 0.22)"
      }
    }
  },
  plugins: []
};

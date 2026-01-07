/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#F8D44C", // Pompompurin Yellow
        "background-light": "#FFFBEB", // Light yellow/cream
        "background-dark": "#2C2A20", // Dark brown/black
        "accent-brown": "#A46743", // Pompompurin's Beret/features
        "dark-accent": "#A46743",
      },
      fontFamily: {
        display: ["Noto Sans TC", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.75rem", // 12px
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        pop: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        }
      },
      animation: {
        wiggle: 'wiggle 1s ease-in-out infinite',
        pop: 'pop 0.3s ease-out forwards',
      }
    },
  },
  plugins: [],
}

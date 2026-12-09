/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F1EDE2",
        electricBlue: "#174BFF",
        deepCobalt: "#1035B9",
        almostBlack: "#08090C",
        paperWhite: "#FAF8F1",
        mutedGrey: "#85847F",
        waterBlue: "#35A9FF",
        signalOrange: "#F07838",
        earthBrown: "#80634C",
        wasteGreen: "#789B70",
      },
    },
  },
  plugins: [],
}


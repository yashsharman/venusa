/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#210B2C",
        secondary: "#BC96E6",
        tertiary: "#FFD166",
        surface: "#F6F0FC",
        "surface-soft": "#EFE2FB",
        "surface-warm": "#FFF3D1",
        plum: "#351845",
      },
      fontFamily: {
        sans: ['"Montserrat"', "sans-serif"],
        display: ['"Cormorant Garamond"', "serif"],
      },
      animation: {
        marquee: "marquee 26s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

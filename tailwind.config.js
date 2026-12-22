/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1c1b1a",   // main text
        paper: "#ffffff", // page background
        mist: "#f4f2ee",  // soft off-white sections
        stone: "#7c776f", // secondary text
        line: "#e3dfd8",  // hairlines and borders
        panel: "#4b4f4a", // slide-in panel background
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Jost"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        canvas: "#0B0B0B",
        surface: "#121212",
        elevated: "#181818",
        line: "#262626",
        ink: "#FAFAFA",
        muted: "#A3A3A3",
        subtle: "#8F8F8F",
        brand: {
          DEFAULT: "#FF6600",
          hover: "#E65C00",
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        publicSans: ['"Public Sans"', 'sans-serif'],
        poppins: ["Poppins", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
        raleway: ["Raleway", "sans-serif"],
        audiowide: ["Audiowide", "sans-serif"],
        plusJakarta: ['Plus Jakarta Sans', 'sans-serif'],
        inter: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        primary: "#1A1930",
        secondary: "#222137",
        tertiary: "#373654",
        gray: "#747474",
        lightGray: "#BFBFBF",
        custom_blue: "#4E6EE2",
        custom_red: "#E24E4E",
        custom_purple: "rgba(55, 54, 84, 0.55)",
        dark_primary: "#2D2C45",
        midnightBlue: "#22212E",
        lightBlue: "#00C2FF",
        from_primary_light: "rgba(78, 110, 226, 0.71)",
        to_primary_dark: "rgba(78, 110, 226, 0.71)",
        softGrey: "#EAEAEA",
        charcoalBlue: "#404052",
        softPeriwinkleBlue: "#6E7DFFBF",
        periwinkleBlue: "#6E7DFF",
      },
    },
  },
  plugins: [],
};

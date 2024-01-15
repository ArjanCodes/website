/** @type  */
const defaultTheme = require("tailwindcss/defaultTheme");
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#2A5677",
          dark: "#142D45",
        },
        secondary: {
          light: "#A1F7DB",
          dark: "#00D396",
        },
        fog: "#EDEDF0",
      },
      fontFamily: {
        mulish: ['"Mulish Variable"', ...defaultTheme.fontFamily.sans],
        cabin: ['"Cabin Variable"', ...defaultTheme.fontFamily.sans],
      },
      //   fontSize: {
      //     "3xl": ["3rem", "4rem"],
      //     "2xl": ["2rem", "2.5rem"],
      //     xl: ["1.5rem", "2rem"],
      //   },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            fontFamily: theme("fontFamily.mulish").join(","),
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

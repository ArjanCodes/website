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
      typography: (theme) => ({
        DEFAULT: {
          css: {
            fontFamily: theme("fontFamily.mulish").join(","),
            "code::before": {content: ''},
            "code::after": {content: ''},
            code: {
                backgroundColor: theme("colors.gray.300"), 
                borderRadius: theme("borderRadius.sm"),
                padding: theme("padding.1"),
            },
            "p code" :{
                fontWeight: theme("fontWeight.light"),
            }
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

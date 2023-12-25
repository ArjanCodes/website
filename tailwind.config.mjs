/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        primaryDark: "#142D45",
        primaryLight: "#2A5677",
        secondaryDark: "#00D396",
        secondaryLight: "A1F7DB",
        fog: "#EDEDF0",
      },
      fontFamily: {
        mulish: ['"Mulish"', "sans-serif"],
        cabin: ['"Cabin"', "sans-serif"],
      },
      fontSize: {
        "3xl": ["3rem", "4rem"],
        "2xl": ["2rem", "2.5rem"],
        xl: ["1.5rem", "2rem"],
      },
    },
  },
  plugins: [],
};

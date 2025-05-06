/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  darkMode: "class",
  theme: {
    extend: {
      typography: (theme) => {
        return {
          DEFAULT: {
            css: {
              "--tw-prose-headings": theme("colors.foreground.DEFAULT"),
              "--tw-prose-bold": theme("colors.foreground.DEFAULT"),
            },
          },
        };
      },
    },
  },
};

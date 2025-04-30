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
              color: theme("colors.foreground.DEFAULT"),
              backgroundColor: theme("colors.background.DEFAULT"),
              "code::before": { content: "" },
              "code::after": { content: "" },
              code: {
                lineHeight: "2",

                color: `${theme("colors.muted.foreground")} !important`,
                borderRadius: theme("borderRadius.sm"),
                padding: theme("padding.1"),
              },
              "p code": {
                backgroundColor: `${theme("colors.muted.DEFAULT")} !important`,
              },
              "a:not(#tags a)": {
                color: theme("colors.foreground"),
                textDecoration: "underline",
              },
            },
          },
        };
      },
    },
  },
};

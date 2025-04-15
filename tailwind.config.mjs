/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  darkMode: "class",
  theme: {
    extend: {
      typography: (theme) => ({
        DEFAULT: {
          css: {
            "--tw-prose-headings": theme("colors.foreground"),
            "--tw-prose-bold": theme("colors.foreground"),
            color: theme("colors.foreground"),
            backgroundColor: theme("colors.background"),
            "code::before": { content: "" },
            "code::after": { content: "" },
            code: {
              lineHeight: "2",
              backgroundColor: theme("colors.gray.300"),
              color: `${theme("colors.gray.800")} !important`,
              borderRadius: theme("borderRadius.sm"),
              padding: theme("padding.1"),
            },
            "a:not(#tags a)": {
              color: theme("colors.foreground"),
              textDecoration: "underline",
            },
          },
        },
      }),
    },
  },
};

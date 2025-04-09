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
              backgroundColor: "#00D396",
              borderRadius: theme("borderRadius.sm"),
              padding: theme("padding.1"),
            },
            "p code": {
              fontWeight: theme("fontWeight.light"),
            },
            "a:not(#tags a)": {
              color: theme("colors.primary"),
              textDecoration: "underline",
            },
          },
        },
      }),
    },
  },
};

import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import compressor from "astro-compressor";
import partytown from "@astrojs/partytown";

export default defineConfig({
  site: "https://arjancodes.com",
  vite: { plugins: [tailwindcss()] },
  prefetch: {
    defaultStrategy: "viewport",
  },
  markdown: {
    shikiConfig: {
      // Choose from Shiki's built-in themes (or add your own)
      // https://github.com/shikijs/shiki/blob/main/docs/themes.md
      // Alternatively, provide multiple themes
      // https://shikiji.netlify.app/guide/dual-themes#light-dark-dual-themes
      theme: "one-dark-pro",
      // Add custom languages
      // Note: Shiki has countless langs built-in, including .astro!
      // https://github.com/shikijs/shiki/blob/main/docs/languages.md
      langs: [],
      // Enable word wrap to prevent horizontal scrolling
      wrap: true,
      // Add custom transformers: https://shikiji.netlify.app/guide/transformers
      // Find common transformers: https://shikiji.netlify.app/packages/transformers
      transformers: [],
    },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.includes("/tsdm-type-hints-345087")) return false;
        if (page.includes("/tsdm-quick-win-small-classes-234876")) return false;
        if (page.includes("/pythonic-patterns-985674")) return false;
        if (page.includes("/tsdm-redundancy-982346")) return false;
        if (page.includes("/checklist")) return false;
        if (page.includes("/diagnosis")) return false;

        return true;
      },
    }),
    solid(),
    compressor({
      gzip: false,
      brotli: true,
    }),
    partytown({
      config: {
        forward: ["dataLayer.push"],
      },
    }),
  ],
  experimental: {
    clientPrerender: true,
  },
  redirects: {
    "/checklist": "/not-available",
    "/checklist/thank-you": "/not-available",
    "/diagnosis": "/not-available",
    "/diagnosis/thank-you": "/not-available",
    "/courses/30ddc": "/courses",
    "/courses/nlp": "/courses",
  },
});

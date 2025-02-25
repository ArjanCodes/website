import { defineConfig, squooshImageService } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import solid from "@astrojs/solid-js";
// import serviceWorker from "astrojs-service-worker";

// https://astro.build/config
export default defineConfig({
  site: "https://arjancodes.com",
  prefetch: {
    defaultStrategy: "viewport",
  },
  image: {
    service: squooshImageService(),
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
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => {
        if (page.includes("/diagnosis/4857205310")) return false;
        if (page.includes("/designguide/0385962379")) return false;
        if (page.includes("/tsdm-type-hints-345087")) return false;
        if (page.includes("/tsdm-quick-win-small-classes-234876")) return false;
        if (page.includes("/pythonic-patterns-985674")) return false;

        return true;
      },
    }),
    solid(),
    // serviceWorker(),
  ],
});

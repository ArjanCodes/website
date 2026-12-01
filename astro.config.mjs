import partytown from "@astrojs/partytown";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.arjancodes.com",
  compressHTML: true,
  image: { dangerouslyProcessSVG: true },
  vite: { plugins: [tailwindcss()] },
  prefetch: {
    defaultStrategy: "viewport",
  },
  integrations: [
    // Leave out the pages that are noindex (thank-you pages, /not-available/).
    sitemap({
      filter: (page) =>
        !page.includes("/thank-you/") && !page.endsWith("/not-available/"),
    }),
    solid(),
    partytown({
      config: {
        forward: ["dataLayer.push"],
      },
    }),
  ],
  experimental: {
    clientPrerender: true,
  },
});

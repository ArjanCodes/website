import { appendFile } from "node:fs/promises";
import partytown from "@astrojs/partytown";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { INDEXABLE } from "./src/indexing.mjs";

// Outside production, also tell crawlers by header not to index anything:
// it covers files without a robots <meta>, like images and the sitemap.
/** @type {import("astro").AstroIntegration} */
const noindexHeader = {
  name: "noindex-header",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      if (INDEXABLE) return;
      await appendFile(
        new URL("_headers", dir),
        "\n/*\n  X-Robots-Tag: noindex, nofollow\n",
      );
    },
  },
};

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
    noindexHeader,
  ],
  experimental: {
    clientPrerender: true,
  },
});

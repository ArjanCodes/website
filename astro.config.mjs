import { readFile, writeFile } from "node:fs/promises";
import partytown from "@astrojs/partytown";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { INDEXABLE } from "./src/indexing.mjs";

// In previews, also tell crawlers by header not to index anything:
// it covers files without a robots <meta>, like images and the sitemap.
// The header goes into the existing /* block: Cloudflare applies only one
// block per path, so a second /* block would drop the security headers.
/** @type {import("astro").AstroIntegration} */
const noindexHeader = {
  name: "noindex-header",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      if (INDEXABLE) return;
      const file = new URL("_headers", dir);
      const headers = await readFile(file, "utf8");
      if (!/^\/\*$/m.test(headers)) {
        throw new Error("_headers has no /* block for X-Robots-Tag");
      }
      await writeFile(
        file,
        headers.replace(/^\/\*$/m, "/*\n  X-Robots-Tag: noindex, nofollow"),
      );
    },
  },
};

export default defineConfig({
  site: "https://www.arjancodes.com",
  compressHTML: true,
  // Build pages as mastery.html, which Cloudflare Pages serves at /mastery
  // and reaches from /mastery/ with one permanent redirect. With
  // mastery/index.html it would redirect /mastery to /mastery/ instead.
  trailingSlash: "never",
  build: { format: "file" },
  image: { dangerouslyProcessSVG: true },
  vite: { plugins: [tailwindcss()] },
  prefetch: {
    defaultStrategy: "viewport",
  },
  integrations: [
    // Leave out the pages that are noindex (thank-you pages, /not-available).
    sitemap({
      filter: (page) =>
        !page.endsWith("/thank-you") && !page.endsWith("/not-available"),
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

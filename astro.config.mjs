import { readdir, readFile, writeFile } from "node:fs/promises";
import partytown from "@astrojs/partytown";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { contentSecurityPolicy, inlineScriptHashes } from "./src/csp.mjs";
import { INDEXABLE } from "./src/indexing.mjs";

// Replaces the placeholder Content-Security-Policy in _headers with the full
// policy (src/csp.mjs), allowing the inline scripts of every built page by
// hash. Partytown's own folder is left out: its service worker serves the
// sandbox, so the static copy is never loaded.
/** @type {import("astro").AstroIntegration} */
const cspHeader = {
  name: "csp-header",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const hashes = new Set();
      for (const path of await readdir(dir, { recursive: true })) {
        if (!path.endsWith(".html") || path.startsWith("~partytown")) continue;
        const html = await readFile(new URL(path, dir), "utf8");
        for (const hash of inlineScriptHashes(html)) hashes.add(hash);
      }
      const file = new URL("_headers", dir);
      const headers = await readFile(file, "utf8");
      const placeholder = /^ {2}Content-Security-Policy: .*$/m;
      if (!placeholder.test(headers)) {
        throw new Error("_headers has no Content-Security-Policy line");
      }
      const policy = contentSecurityPolicy([...hashes].sort());
      await writeFile(
        file,
        headers.replace(placeholder, `  Content-Security-Policy: ${policy}`),
      );
    },
  },
};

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
  vite: {
    plugins: [tailwindcss()],
    // Bundle every script as a file, never inline: the Content-Security-Policy
    // then needs fewer hashes, and the client router adds no data: URL script
    // to wait for an inline module script, which the policy would block.
    build: {
      assetsInlineLimit: (file) => (file.endsWith(".js") ? false : undefined),
    },
  },
  prefetch: {
    defaultStrategy: "viewport",
  },
  integrations: [
    // Leave out the pages that are noindex: thank-you pages, /not-available
    // and the newsletter's pages under /newsletter/ (not /newsletter itself).
    sitemap({
      filter: (page) =>
        !page.endsWith("/thank-you") &&
        !page.endsWith("/not-available") &&
        !page.includes("/newsletter/"),
    }),
    solid(),
    partytown({
      config: {
        forward: ["dataLayer.push"],
      },
    }),
    cspHeader,
    noindexHeader,
  ],
  // Served from our own domain and loaded with <Font /> in Meta.astro.
  // "Inter fallback" (src/styles/global.css) is Arial sized to Inter's
  // metrics, so text barely moves when Inter swaps in. Astro's own optimized
  // fallback only fits the regular weight: bold text would rewrap.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      fallbacks: [
        "Inter fallback",
        "system-ui",
        "-apple-system",
        "BlinkMacSystemFont",
        "Segoe UI",
        "Roboto",
        "Helvetica Neue",
        "Arial",
        "Noto Sans",
        "sans-serif",
        "Apple Color Emoji",
        "Segoe UI Emoji",
        "Segoe UI Symbol",
        "Noto Color Emoji",
      ],
      optimizedFallbacks: false,
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/inter-latin-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/inter-latin-wght-italic.woff2"],
            weight: "100 900",
            style: "italic",
          },
        ],
      },
    },
  ],
});

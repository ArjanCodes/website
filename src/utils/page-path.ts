/**
 * A page's public path, like "/mastery" or "/". Pages are built as
 * mastery.html (`build.format: "file"`), so during the build Astro.url ends
 * in ".html"; Cloudflare Pages serves that file at /mastery.
 */
export const pagePath = (url: URL) =>
  url.pathname.replace(/(index)?\.html$/, "").replace(/\/$/, "") || "/";

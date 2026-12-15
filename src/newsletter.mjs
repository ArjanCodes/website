// Where the newsletter pages (src/pages/newsletter/) send their requests,
// read at build time. Both default to production; a build for another stage
// sets them in the environment (for a preview, in the Cloudflare Pages
// project's settings), so the development API's address stays out of this
// public repo. The Content-Security-Policy (src/csp.mjs) allows the API's
// origin from here too.

/** The newsletter API, without a trailing slash. */
export const NEWSLETTER_API_URL = (
  process.env.PUBLIC_NEWSLETTER_API_URL || "https://newsletter.arjancodes.com"
).replace(/\/+$/, "");

/** The public site key of the Cloudflare Turnstile widget on signup forms. */
export const TURNSTILE_SITE_KEY =
  process.env.PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAGvFqsdiGj11ZwhV";

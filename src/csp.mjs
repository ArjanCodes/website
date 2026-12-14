// The Content-Security-Policy every page sends, through public/_headers.
// The build (cspHeader in astro.config.mjs) hashes the inline scripts of
// every built page and puts the policy into _headers, so previews and
// production send the same one. One policy covers the whole site: the client
// router runs a page's inline scripts on the page you came from.
import { createHash } from "node:crypto";
import { NEWSLETTER_API_URL } from "./newsletter.mjs";

// Google's documented sources for Google Analytics 4 and Tag Manager. The
// tags run in Partytown's worker, which the service worker serves without
// this policy; these cover the main-thread fallback (no service worker).
// That fallback also sends Google Signals hits to a country domain
// (www.google.nl), which a policy can't list; only those are blocked.
// Cloudflare Turnstile, the check against bots on the newsletter signup page
// (src/components/newsletter/turnstile.ts): its script and its iframe.
const turnstile = "https://challenges.cloudflare.com";

const google = [
  "https://*.googletagmanager.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://*.g.doubleclick.net",
  "https://*.google.com",
];

/** @param {string[]} scriptHashes `'sha256-…'` sources for the inline scripts */
export function contentSecurityPolicy(scriptHashes) {
  const directives = {
    "default-src": ["'self'"],
    // No 'inline-speculation-rules': Chrome ignores it next to a hash, so
    // Astro's clientPrerender can't be used with this policy.
    "script-src": ["'self'", ...scriptHashes, turnstile, ...google],
    // Inline style attributes (animation delays, the YouTube thumbnails, the
    // islands' styles) are everywhere; scripts are what the policy guards.
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "https://i.ytimg.com", ...google],
    "font-src": ["'self'"],
    "connect-src": [
      "'self'",
      // The lead forms.
      "https://europe-west1-arjancodes-gcp.cloudfunctions.net",
      // The Mastery prices: the visitor's country and the exchange rates.
      "https://ipapi.co",
      "https://cdn.jsdelivr.net",
      "https://latest.currency-api.pages.dev",
      // The newsletter pages (src/pages/newsletter/).
      new URL(NEWSLETTER_API_URL).origin,
      ...google,
    ],
    "frame-src": [
      // Partytown's sandbox.
      "'self'",
      "https://www.youtube-nocookie.com",
      "https://www.youtube.com",
      "https://latestvid.arjan.codes",
      turnstile,
    ],
    // Partytown's service worker.
    "worker-src": ["'self'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
  };
  return Object.entries(directives)
    .map(([name, sources]) => `${name} ${sources.join(" ")}`)
    .join("; ");
}

// Script types the browser doesn't run, so the policy needn't allow them.
const DATA_TYPES = new Set(["application/ld+json", "application/json"]);

/**
 * The hash sources of every inline script in a page. Partytown's
 * `text/partytown` scripts are included: without a service worker, Partytown
 * runs them on the page itself.
 * @param {string} html
 * @returns {string[]}
 */
export function inlineScriptHashes(html) {
  const hashes = [];
  for (const [, attributes, body] of html.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    if (!body) continue;
    const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attributes)?.[1];
    if (type && DATA_TYPES.has(type.toLowerCase())) continue;
    const digest = createHash("sha256").update(body).digest("base64");
    hashes.push(`'sha256-${digest}'`);
  }
  return hashes;
}

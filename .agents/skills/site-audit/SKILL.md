---
name: site-audit
description: Audit the built ArjanCodes website the way visitors and search engines see it — page speed (Lighthouse, Core Web Vitals), accessibility (axe, keyboard, zoom), SEO and social sharing tags, broken links, and security headers. Run before a release, after changes to the layouts, head, images or fonts, as part of a full housekeeping pass over the whole site, or when asked for an audit.
---

# Site audit

Housekeeping reviews the code; this audit measures the built site. It's
slower (build, serve, run tools on every page), so it isn't part of every
change. Run it:

- before a release or after a larger visible change,
- after changes to `MainLayout.astro`, `Meta.astro`, `Scripts.astro`,
  images, fonts or scripts loaded on every page,
- in a full housekeeping pass over the whole site,
- when asked for an audit.

Fix what's small and clearly better. Anything bigger becomes an issue (see
"Tracking work in GitHub issues" in website-guidelines), one per problem.

## Setup

Build and serve the site, and keep tool output outside the repo (a temp
folder):

```sh
pnpm build
npx astro preview --background   # http://localhost:4321
# … run the checks …
npx astro preview stop
```

The pages are the `index.html` files in `dist/` (`dist/about/index.html`
is served at `/about/`). Skip `404.html` and `~partytown/`.

## The checks

### 1. Speed and overall scores: Lighthouse

Run it on every page, for mobile (the default; it's what Google ranks on)
and desktop:

```sh
npx -y lighthouse@12 http://localhost:4321/mastery/ --quiet \
  --chrome-flags="--headless=new" --output=json --output-path=mastery.json
# add --preset=desktop for the desktop run
```

Aim for 90+ in performance and best practices, and 100 in accessibility
and SEO. Read the failing audits, not just the scores. On this site look
at:

- **Images:** modern formats (WebP/AVIF), sizes that match how they're
  shown, `width`/`height` set, `loading="lazy"` below the fold. Astro's
  `<Image />` from `astro:assets` handles the first three.
- **Render-blocking CSS and fonts:** font files loaded on pages that don't
  use them, missing `font-display: swap`, a late-discovered LCP image (it
  should be in the HTML, not added by JavaScript).
- **JavaScript:** Solid islands that could be plain Astro, `client:load`
  that could be `client:visible`. Google Analytics and Tag Manager run
  through Partytown (`Meta.astro`); keep it that way.

Local scores run against `astro preview`, without Cloudflare's compression
and CDN. For real-world numbers, run Lighthouse on the PR's Cloudflare Pages
preview (its address is in the Cloudflare app's comment on the PR) or on https://www.arjancodes.com.

### 2. Accessibility: axe and by hand

Lighthouse runs only some of axe's rules. Run all of them, plus
HTML_CodeSniffer, with pa11y on every page:

```sh
PUPPETEER_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  npx -y pa11y@9 --runner axe --runner htmlcs --wait 2000 \
  --reporter json http://localhost:4321/newsletter/ > newsletter.json
node -e 'for (const i of require("./newsletter.json"))
  if (!i.runnerExtras?.needsFurtherReview)
    console.log(i.runner, i.code, i.selector)'
```

pa11y reports axe's "needs review" results as errors (see Gotchas); the
filter above leaves only real failures.

Tools catch about a third of the problems, so also check by hand:

- **Keyboard only:** Tab through each page. Every link, button and form
  field is reachable in a sensible order, focus is visible, the mobile
  menu, accordions and cookie banner work with the keyboard (Escape too).
- **Zoom to 200% and 320px width:** nothing is cut off or overlaps, no
  horizontal scrolling.
- **Both themes, reduced motion, no JavaScript:** contrast holds in dark
  mode; content is visible with reduced motion and with JavaScript off.
- **Meaning:** one `<h1>` per page and headings in order; link text that
  makes sense on its own ("See all courses", not "click here"); `alt`
  that says what an image shows, empty when it's decorative; form errors
  that say what to fix.

### 3. SEO and sharing

```sh
node .agents/skills/site-audit/seo-check.mjs
```

It checks every built page for a title, a description of 50–160
characters, unique titles and descriptions, a canonical URL, Open Graph
tags, exactly one `<h1>`, `lang` on `<html>`, and that the sitemap
includes every indexed page and leaves out `noindex` ones (`noIndex` on
`MainLayout`). Then check by hand:

- `robots.txt` (the `src/pages/robots.txt.ts` route) allows every crawler
  and points to `sitemap-index.xml`; in previews it disallows everything.
  Keep it the only source: don't add a `public/robots.txt` next to it.
- Titles and descriptions read well and say what the page offers. They're
  what people see in search results.
- Structured data (JSON-LD from `SEO.structuredData` in `src/site-meta.ts`,
  rendered by `Meta.astro`) passes https://validator.schema.org.
- The share preview looks right: the OG image is 1200×600 and readable
  when small. Paste a URL into https://www.opengraph.xyz to see it.

### 4. Broken links

```sh
npx -y linkinator@6 http://localhost:4321/ --recurse \
  --skip "^(?!http://localhost)"
```

Then once without `--skip` to check outbound links too. Some sites block
automated requests, and Kajabi checkout links need a real browser. Open
anything reported as broken before changing it.

### 5. Security headers and HTTPS

Cloudflare Pages sends the headers in `public/_headers`; `astro preview`
doesn't, so check the live site or a PR preview:

```sh
curl -sI https://www.arjancodes.com/
```

Look for `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`,
`Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` and a
`Content-Security-Policy`. http:// and arjancodes.com should redirect to
https://www.arjancodes.com (a Cloudflare Redirect Rule).
https://securityheaders.com gives a quick grade. Adding headers or a CSP is a
change of its own: Partytown, Google Tag Manager, YouTube embeds and the lead
forms all load from other domains, so it needs testing on a
preview.

A PR preview sends the same headers plus `X-Robots-Tag: noindex, nofollow`,
which the `noindexHeader` integration in `astro.config.mjs` adds to the `/*`
block. Keep `_headers` to one block per path: with two `/*` blocks,
Cloudflare applies only one of them.

## Gotchas

- **pa11y and "needs review":** pa11y lists axe's _incomplete_ results
  (`needsFurtherReview: true`) as errors: mostly colour contrast on text
  over gradients or images that axe can't measure. Filter them out as
  above. If one looks doubtful, check its contrast by hand.
- **axe's own CLI** (`@axe-core/cli`) fails when its ChromeDriver doesn't
  match the installed Chrome. pa11y with `PUPPETEER_EXECUTABLE_PATH`
  avoids that, and so does a broken cached Puppeteer browser.
- **Text caught mid-animation:** axe and Lighthouse check the page as it
  loads, so they can report contrast of about 1:1 or 2:1 on text that is
  still fading in: `.reveal` blocks below the fold, or late `rise` items
  such as the home page's agent session (up to 3.4 s). The colours they
  report are the token colours faded toward the background. Check those by
  hand in both themes instead of changing them.
- **No LCP on mobile:** if Lighthouse reports `NO_LCP` (performance 0), the
  hero's text is probably painted at opacity 0, which Chrome skips. That's
  why `rise` starts at 0.01 in `src/styles/global.css`.
- **Wait for the page:** without `--wait`, pa11y can check while
  animations, the cookie banner or the price cards' currency lookup are
  still running.

## Report

Give a short table of Lighthouse scores per page (mobile and desktop),
then the findings grouped by check, each with the page, what's wrong and
why it matters. Say what you fixed, which issues you opened, and what
needs a decision from someone.

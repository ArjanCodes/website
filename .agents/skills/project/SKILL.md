---
name: project
description: What the ArjanCodes website is and how it's built — the stack, its commands (install, checks, run, updates, audit), where things live, content and prices, writing copy, how it ships, its security questions and its gotchas. Read it with the guidelines skill before any work in this repo; the other skills point here for the project's own details.
---

# ArjanCodes website

<!-- This file belongs to the project: the other skills (guidelines,
     housekeeping, ui-consistency, architecture, site-audit,
     unattended-work) come from
     ArjanCodes/agent-baseline and are updated by
     .github/workflows/shared-skills.yml (which ones: `skills` in
     .agents/settings.yml). Change those there, never here.
     Where this file says something different from another skill, this
     file wins. -->

The marketing site for arjancodes.com: a static Astro 7 site with Tailwind
CSS 4 and a few Solid islands. TypeScript, Biome, and Prettier for `.astro`
files. Hosted on Cloudflare Pages. Node 26 or newer and pnpm 12, both set in
`package.json` (`engines` and `packageManager`); CI and Cloudflare build
with the Node version in `.node-version`. The README documents campaigns
field by field.

## Setup

- Install the dependencies (also in a new worktree): `pnpm install`.
- The dependency manifests: `package.json` (with `pnpm-lock.yaml` and
  `pnpm-workspace.yaml`).
- The build needs no database or `.env`.

## Checks

Run the ones for the parts you touched. CI runs them too (see "How it
ships").

- `pnpm lint`: Biome, then a Prettier check on `.astro`. `pnpm format`
  fixes most of what it finds.
- `pnpm build`: runs `astro check` (the type check) before `astro build`,
  into `dist/`. `pnpm exec astro check` runs the type check alone.
- `pnpm test`: the unit tests (`node --test` on `src/**/*.test.ts`, no
  build needed). Node runs the TypeScript directly, so a tested module and
  what it imports at runtime use relative imports with `.ts` extensions,
  not `@/` or `astro:*` (type-only imports are fine).
- `pnpm test:e2e e2e/<name>.spec.ts` for the specs that cover what you
  changed. Needs `pnpm exec playwright install chromium` once. Always pass
  a spec path: locally it runs four browser projects. The script builds
  the site with fixture content, then serves it on port 4399.

## Run

- Start the site locally: `pnpm dev`, on `http://localhost:4321` (no
  trailing slash: `/mastery`).
- A campaign's banner and sale prices only show while it runs, checked
  against the browser's clock. To see one, change a campaign's dates
  locally to include today, without committing them. The e2e fixture
  (`e2e/content/campaigns/`, used through `CAMPAIGNS_DIR`) is dated 2031:
  the specs set the page clock (`e2e/campaign-banner.spec.ts`).
- The Mastery prices switch currency from the visitor's location, looked
  up in the browser; the e2e fixtures mock it (`e2e/fixtures.ts`).
- Check visible changes in light and dark mode and at phone width.

## Upkeep

- What has a newer version: `pnpm outdated`.
- Known vulnerabilities: `pnpm audit`.
- Updates within the current major go together in one PR with `pnpm add
  <pkg>@^<version>` (or `-D` for dev dependencies) so `package.json` moves
  too. Run `pnpm lint`, `pnpm build` and the e2e specs after updating.
- Some packages are pinned to an exact version (`astro`,
  `@astrojs/solid-js`, `@astrojs/check`, `@biomejs/biome`). Keep them
  exact when updating.
- `dependencies` holds what Astro needs to build the pages and what ships
  to the browser; type checking, linting, tests and content scripts go in
  `devDependencies`.
- `pnpm-workspace.yaml` sets a minimum release age. A version newer than
  that fails to install until it's added to `minimumReleaseAgeExclude`;
  remove the entry again once the version is old enough.
- Before a major update, check the peer dependencies of what builds on it
  (`pnpm view <pkg>@latest peerDependencies`).
- **Dependabot runs here** (`.github/dependabot.yml`): weekly PRs, one
  grouped PR per ecosystem for minor and patch updates, one per major. Its
  `cooldown` matches `minimumReleaseAge` (3 days) in
  `pnpm-workspace.yaml`; change both together. Its PRs run the checks and
  get a preview like any other. In the housekeeping full pass, an update
  that an open Dependabot PR already covers gets no issue: name the PR in
  the summary instead.
- **pnpm's own version** (`packageManager` in `package.json`) stays on
  the pnpm version Dependabot's updater image bakes in (`PNPM_VERSION` in
  dependabot-core's `npm_and_yarn/Dockerfile`; 12.22.0 when this was
  written). With any other pnpm 12 pinned, every Dependabot npm job fails
  trying to download that version (dependabot/dependabot-core#17187).
  Move it when the image moves, or once that issue is fixed. pnpm 12
  records its own version at the top of `pnpm-lock.yaml`.

## Where things live

- `src/pages/`: one route per page; `src/layouts/` (`MainLayout.astro`,
  `LegalLayout.astro`); `src/components/`, one folder per page or feature.
- `src/content.config.ts` defines the collections. `CAMPAIGNS_DIR`
  overrides where campaigns load from.
- `src/content/campaigns/`: one JSON file per campaign (banner, sale
  prices, countdown).
- `src/content/pricing/`: price data. Campaign `salePrices` refer to these
  pricing ids.
- `src/content/mastery-faq/`: one Markdown file per Mastery FAQ question
  (`question` and `order` in the frontmatter). The file name is the link
  anchor (`#faq-<name>`); the answers also feed the page's `FAQPage`
  structured data.
- `src/components/campaigns/`: campaign loading, validation, and the
  active-campaign logic.
- `src/site-meta.ts`: site title, description, Open Graph and structured
  data, used by `Meta.astro`. `src/consts.ts`: shared constants.
- `src/styles/global.css`: the theme tokens, the shared animations and the
  `disclosure` styles.
- `e2e/`: Playwright specs. `e2e/fixtures.ts` blocks external requests and
  mocks the location and currency rate lookups. `e2e/content/` holds the
  fixture campaign.
- `src/pages/newsletter/{subscribe,confirm,unsubscribe,preferences}.astro`:
  the pages of the new newsletter system (the `newsletter` repo's API),
  with `src/components/newsletter/`. Not linked from the site, `noindex`,
  out of the sitemap. The API's address and the Turnstile site key come
  from `src/newsletter.mjs` (`PUBLIC_NEWSLETTER_API_URL`,
  `PUBLIC_TURNSTILE_SITE_KEY` in the build's environment, default
  production); the development API's address never goes in the repo.
- This repo has no `docs/roadmap.md` or `docs/decisions.md`: the work is
  tracked in GitHub issues only.

## Prefer what's in place

Before adding a dependency or writing something new, look here first:

- UI pieces: `src/components/Button.astro`; for anything that opens and
  closes, a `<details class="disclosure">` (a shared `name` keeps one open
  at a time), which works without JavaScript.
- Icons: `@lucide/astro` in Astro files. Variants:
  `class-variance-authority`.
- Email forms: `src/components/forms/use-subscribe-form.ts`; toasts:
  `src/utils/toast.ts`; dates in a time zone: `@date-fns/tz`.
- The platform: CSS, a Tailwind utility, plain Astro. Make it a Solid
  island only when it needs JavaScript in the browser.

## Housekeeping on this site

What the `housekeeping` questions mean here, on top of what that skill
asks:

- **Shortest solution:** an existing component, a Tailwind utility or plain
  CSS before new code; plain Astro before a Solid island.
- **Unused things:** components, props, CSS rules, Tailwind classes,
  images in `public/` or `src/assets/`, content entries and pricing ids
  too. Grep `src/`, `e2e/` and the config files.
- **Performance:** a `client:load` that could be `client:visible` or
  `client:idle`, an image without `width`/`height` or far larger than
  shown, a plain `<img>` where `<Image />` would serve WebP at the right
  size, a font or script loaded on pages that don't use it.
- **DRY:** site metadata, prices, campaign rules, colours and navigation
  each live in one place: `src/site-meta.ts`, `src/consts.ts`,
  `src/content/`, the theme tokens. Content that changes on its own
  (prices, campaigns, FAQ answers) belongs in `src/content/`, not in page
  markup.
- **Works for everyone:** light and dark mode, phone width, reduced motion,
  no JavaScript; `alt` on images (empty when decorative), a name and
  keyboard access on controls.
- **One look** (the `ui-consistency` skill): no raw colours or arbitrary
  values (`text-[#…]`, `mt-[13px]`) where a token or standard utility
  exists; curly quotes and `–` used consistently.
- **Docs:** the README's campaign fields still match the code.

## Content, prices and campaigns

- Checkout prices live in Kajabi; the site's prices (`src/content/pricing/`)
  and campaign `salePrices` must match them. Code can't change Kajabi, so
  a PR that changes a price says in its description what has to change in
  Kajabi and when.
- Campaigns are JSON files in `src/content/campaigns/`, documented field by
  field in the README, along with the checks that fail the build. Keep the
  README in step when the campaign code changes.
- Campaign start and end times are checked in the browser, not at build
  time. A campaign starts at 09:00 Amsterdam time on its start date and
  ends at midnight Pacific time at the end of its end date.
- There is no blog any more: `public/_redirects` sends old `/blog` URLs
  to the home page.

## Writing copy

- The voice is Arjan's, in the first person, and matches The Coding Agent
  Guide (the `coding-agent-guide` repo, whose writing rules are in its
  `.agents/skills/guidelines/SKILL.md`): plain sentences, the problem
  first, no "it's not X, it's Y" contrasts, no one-line closers, no em
  dashes, no hype words ("seamless", "empower", "obsolete").
- Run new or changed copy through the `humanizer:humanizer` skill.
- Nothing is made up. A fact about Arjan comes from the existing copy, the
  guide, or the story bank in the video pipeline repo
  (`docs/stories.md`); ask when it isn't there. Keep the facts consistent
  across pages: he taught at university for ten years and has taught for
  25+ years in total.
- The free lead magnet the site promotes is The Coding Agent Guide
  (`/agentguide`); it replaced the Software Design Guide, whose page
  stays up without links to it.

## Worktrees

- **In T3 Code** (its `t3_*` tools are there): move the thread into a
  worktree with `t3_worktree_handoff` (`startFromOrigin: true`), so T3's
  own run command starts the dev server from the same folder.
  `t3_worktree_status` says whether the thread has one and where it is.
- Elsewhere, `EnterWorktree` (under `.claude/worktrees/`) or
  `worktree.sh new` from `guidelines` (under `.worktrees/`) both work;
  git ignores both.

## Tracking work in GitHub issues

Differences from `guidelines` ("Tracking work in GitHub issues"):

- Issues are on `ArjanCodes/website`. Link the issue to the thread
  (`link_issue`) when that tool is available.
- No issue is needed for a small change (copy, a one-line fix, a routine
  update).
- Writing, splitting and linking issues: the `file-issue` skill.

## Branches, commits and merging

`.agents/settings.yml` sets `merge-method: squash` and `review:
all-but-low-risk`: a PR that fits a category under `unattended` there (and
nothing under "Unattended work" below that always goes to review) merges
on green without waiting. On top of `guidelines` ("Merging PRs"):

- Branches are named after the kind of change (`feat/…`, `fix/…`,
  `docs/…`). One change per PR: a content update and a dependency update
  are two PRs.
- Commit messages and PR titles use Conventional Commits (`feat: …`,
  `fix: …`, `docs: …`, `test: …`, `ci: …`, `chore: …`).
- Pushing, opening and describing a PR, watching its CI and stacking PRs
  are in the `file-pr` skill; its template, not the one in `guidelines`,
  is the PR description and starts with `Closes #N`.
- **Hand back with the preview:** when the PR is open, wait for CI and the
  Cloudflare preview, and hand back with the PR and the preview address,
  so the user can look at it right away (also after merging one without
  review).
- **Approval** comes in chat ("merge it", "approved", or "create the PR"
  for a PR that is already open) or as an approving GitHub review by the
  user. Then merge as soon as every check is green, without asking again.
- The agent merges with `merge.sh` from `guidelines`, which waits for
  every check. A PR that runs no CI (Markdown only, see "How it ships")
  still gets the Cloudflare Pages check, so `merge.sh` merges it once
  it's approved.
- The "Protect main" ruleset on GitHub (Settings → Rules) makes every
  change to `main` go through a PR, squash-merged, with a passing
  "Cloudflare Pages" check, and blocks force-pushes and deleting `main`.
  It needs no approving review: the agents work under the maintainer's
  own account, which can't approve its own PRs. CI isn't a required
  check, because its path filter skips Markdown-only PRs and a required
  check that never runs blocks the merge; `merge.sh` still waits for CI
  whenever it runs.
- After merging, run `worktree.sh done <branch>` from the main checkout
  **before** settling or organizing the thread.

## How it ships

There are no releases or version tags: a merge to `main` is the release.

- Cloudflare Pages builds the site from Git by itself (setup in the
  README): every branch gets a preview (the Cloudflare app comments its
  address on the PR; look at it for visible changes, it's never indexed),
  and a merge to `main` deploys production (www.arjancodes.com).
  Cloudflare deploys `main` whether or not CI passed, so never merge on
  red or pending checks.
- Copy a preview's address from the Cloudflare app's comment on the PR
  (`gh pr view <n> --comments`; it comes once the "Cloudflare Pages" check
  passes). Never build it from the branch name: Cloudflare turns `/` into
  `-` and cuts the branch part to 28 characters
  (`t3/update-creators-page-number` becomes `t3-update-creators-page-numb`),
  and a wrong address answers 404 for every page.
- One workflow, `ci.yml`, runs only when a PR or a push to `main` touches
  the site, tests, build config or any JSON file (its `paths` list).
  Markdown-only changes (README, skills, `AGENTS.md`) run no CI at all.
  Add a path there when a new file affects the build or lint.
- It runs `pnpm lint`, `astro check`, `pnpm test` and the e2e suite in
  Chromium, then checks the built pages with the `site-audit` skill's
  `seo-check.mjs` and linkinator (internal links only); any failure fails
  the PR. CI runs that script from `.agents/skills/site-audit/`, so a
  baseline update that moves or renames it breaks CI. A newer push to a PR
  cancels its older run.
- `shared-skills.yml` opens the daily "Update the shared skills" PR, and
  the baseline's sync **merges it itself**, because `.agents/settings.yml`
  sets `skills.updates: merge` ("Shared skills" in `guidelines`). It
  merges only a PR that holds nothing but the skill update, and nothing
  when the sync fails: a setting or value in `.agents/settings.yml` the
  skills don't know, a clash with this repo's own skills, or a script
  path CI uses that would go. A clash with the `project` skill isn't
  caught: after an update, a session that notices one fixes the `project`
  skill. The merge, made with the workflow's token, starts no CI on `main`; a
  changed skill script (`seo-check.mjs`) is first tested by the next PR
  that runs CI.
- Never deploy by hand with `wrangler`. To roll back, revert on `main`, or
  roll back to an earlier deployment in the Pages project in Cloudflare.

## Security

- **The lead forms** (`src/components/forms/`) post to a Cloud Function
  (`form-service.ts`) with a spam score from `use-spam-shield.ts`: does a
  change send more than the email, form id and source, or skip the spam
  check?
- **HTML from content:** `set:html` (the FAQ answers, the JSON-LD in
  `Meta.astro`) must only ever get content from this repo, never from a
  URL parameter or a fetched response.
- **Third-party scripts** run through Partytown (`Meta.astro`); a new one
  is a tracking and privacy question, and goes to review.
- **`public/_headers` and `public/_redirects`**: an open redirect, or a
  header block that drops the preview's `noindex`.
- **The Content-Security-Policy** (`src/csp.mjs`): a new source, and
  above all `'unsafe-inline'` or `'unsafe-eval'` in `script-src`, needs a
  reason.

## Unattended work

For the `unattended-work` skill:

- The categories that merge without review are under `unattended` in
  `.agents/settings.yml`: the defaults plus `docs`, `new-tests`,
  `unused-code`, `refactors` and `performance`. They apply in the user's
  own sessions too (`review: all-but-low-risk`).
- Take Dependabot's grouped minor and patch PRs too (`dependencies`):
  check them, and merge on green.
- Always for review, here: prices, `src/content/pricing/`, campaigns, and
  anything that needs a change in Kajabi; the legal pages
  (`src/pages/legal/`), analytics, Partytown, third-party scripts,
  `public/_headers`, `public/_redirects`, `src/site-meta.ts` and anything
  else that changes SEO, tracking or privacy; and `.github/`,
  `astro.config.mjs`, `pnpm-workspace.yaml`, `.node-version` and anything
  else about how the site builds or deploys. The `automerge` label doesn't
  override the first group (prices, campaigns, Kajabi, legal pages).
- "Every check is green" includes the Cloudflare Pages preview.
- A merge to `main` is a production deploy: a PR that breaks the site is
  reverted on `main` right away.

## Architecture

- The parts: the pages (`src/pages/`), layouts and components
  (`src/layouts/`, `src/components/`), the content collections
  (`src/content/`, defined in `src/content.config.ts`), the theme
  (`src/styles/global.css`), and the static files Cloudflare serves as-is
  (`public/`, including `_headers` and `_redirects`).
- Boundaries: everything is built at build time except the Solid islands
  and the browser-side scripts (campaign timing, localized pricing, the
  lead forms, the cookie banner).
- The concepts: campaign, pricing id, sale price, lead magnet, Mastery
  (the course), the retreat, teams.
- The flows that matter most: a visitor signs up through a lead form; a
  campaign's banner and sale prices show between its start and end; a
  visitor sees prices in their currency and goes to the Kajabi checkout.
- Link `docs/architecture.md` from: `README.md`.

## Website

For the `site-audit` skill:

- Build: `pnpm build`, into `dist/`. Each page is a `.html` file
  (`dist/mastery.html` is served at `/mastery`, see the trailing-slash
  gotcha).
- Serve the build: `npx astro preview --background`, on
  `http://localhost:4321` (stop it with `npx astro preview stop`). Use
  URLs without a trailing slash.
- SEO check: `node .agents/skills/site-audit/seo-check.mjs dist
  "~partytown/"` (the Partytown sandbox holds no real pages; quote it, or
  zsh reads `~partytown` as a home folder).
- The live site: `https://www.arjancodes.com/`. For real-world Lighthouse
  numbers, use the PR's Cloudflare Pages preview or the live site: local
  scores run without Cloudflare's compression and CDN.
- `robots.txt` is the `src/pages/robots.txt.ts` route (it disallows
  everything in previews). Keep it the only source: no `public/robots.txt`.
- Structured data comes from `SEO.structuredData` in `src/site-meta.ts`,
  rendered by `Meta.astro`. The OG image is 1200×600.
- `noIndex` on `MainLayout` makes a page `noindex`.
- Kajabi checkout links need a real browser: open anything the link check
  reports as broken before changing it.
- Headers: Cloudflare sends `public/_headers`; `astro preview` doesn't.
  A PR preview adds `X-Robots-Tag: noindex, nofollow` through the
  `noindexHeader` integration in `astro.config.mjs`, in the `/*` block.
  Keep `_headers` to one block per path: with two `/*` blocks, Cloudflare
  applies only one. Blocks for different paths add up: `/_astro/*` (the
  hashed build files) gets a year-long immutable `Cache-Control` on top of
  the `/*` headers; everything else revalidates. `src/headers.test.ts`
  checks this. `http://` and `arjancodes.com` redirect to
  `https://www.arjancodes.com` (a Cloudflare Redirect Rule).
- The Content-Security-Policy lives in `src/csp.mjs`. The `cspHeader`
  integration in `astro.config.mjs` hashes the inline scripts of every
  built page and writes the policy into the `/*` block of `_headers`, so
  previews and production send the same one. A new outside source (an
  embed, an API, an image host) goes into `src/csp.mjs`, or the browser
  blocks it. `e2e/content-security-policy.spec.ts` serves the policy and
  fails on any violation, but it mocks the outside requests: check a new
  third party in the preview's console too. Google Analytics and Tag
  Manager run in Partytown's worker, which the policy doesn't reach.
- Adding headers is a change of its own and needs testing on a preview.
- Give pa11y `--wait 2000`: before that, animations, the cookie banner or
  the price cards' currency lookup may still be running.
- **Text caught mid-animation:** axe and Lighthouse can report contrast of
  about 1:1 or 2:1 on text still fading in (`.reveal` blocks below the
  fold, late `rise` items such as the home page's agent session, up to
  3.4 s). Check those by hand in both themes instead of changing them.
- **No LCP on mobile:** if Lighthouse reports `NO_LCP` (performance 0), the
  hero's text is probably painted at opacity 0, which Chrome skips. That's
  why `rise` starts at 0.01 in `src/styles/global.css`.

## Gotchas

- Biome sorts Tailwind classes in `class`, `class:list` and `cva()`,
  in Tailwind's official order (the lint rule
  `useTailwindSortedClasses`; an unsorted list fails `pnpm lint`, and
  `pnpm format` sorts it). It reads the theme tokens from
  `tailwind.stylesheet` in `biome.json` (`src/styles/global.css`); without
  that it treats them as unknown classes and moves them to the front.
  Biome doesn't format `.astro` files (Prettier does) or Markdown (it adds
  a blank line inside the skills' frontmatter).
  It does format YAML, so `biome.json` leaves out `.agents/`: the shared
  skills and `.agents/settings.yml` keep the baseline's layout, and
  `ci.yml` doesn't run for a change there, so a reformat would fail the
  next unrelated PR instead.
- Dark mode is the `dark` class on `<html>`, set by `Scripts.astro` and
  `ModeToggle.astro` from the saved choice or the OS setting. Use
  Tailwind's `dark:` variant (`@custom-variant dark` in
  `src/styles/global.css`), and check every change in both themes.
- The keyboard focus style is one global `:focus-visible` outline in the
  `--ring` colour (`src/styles/global.css`). Don't give a component its own
  `focus-visible:ring-*` or `outline-none`: on a surface the theme doesn't
  colour, set `--ring` there (the campaign banner); where a parent clips the
  outline, use `-outline-offset-2`; a box drawn around a bare input gets
  the `field` class. `e2e/focus.spec.ts` tabs through pages to check it.
- Colours come from the theme tokens in `src/styles/global.css`
  (`background`, `foreground`, `primary`, `muted`, …). The dark-mode
  accent is emerald. Reuse the tokens rather than new colours.
- Animations go inside `@media (prefers-reduced-motion: no-preference)` or
  use `motion-safe:`; content must stay visible without JavaScript.
  Reuse the shared pieces before writing new ones: `rise` (on load,
  staggered with `--delay`), `reveal`, `draw`, `unfold` and `reveal-group`
  (play once as they scroll into view), `glow-pulse` and `scribble` in `src/styles/global.css`;
  `src/components/Backdrop.astro` for the glow and dot grid behind a hero or
  card; `src/components/Book.astro` for a cover shown as a 3D book. Keep a
  glow's centre (`at`) away from a clipped edge, or it shows a flat line.
  An element turned in 3D (like the book's page edge) gets jagged edges
  and z-fights with a surface it touches: give it a 1px transparent border
  with its background on `padding-box`, and avoid hard 1px stripes on it,
  which shimmer as it moves.
  A load-in animation that hides content first must also stop under
  `[data-same-page]` (set when a link reopens the current page), or the
  text you were reading vanishes and fades back in, which looks like a
  flicker.
  Never name an animation class after a Tailwind utility (`grow`,
  `shrink`, `hidden`, ...): both rules apply, so every element using the
  utility animates too (the old `grow` scaled whole sections with the
  scroll).
  A scroll reveal's `animation` shorthand also sets the play state, so the
  `waiting` pause in `global.css` is `!important`; without it, content
  below the fold fades in before you reach it.
  Write a scroll-driven animation (only the About story line is one now)
  with longhands (`animation-name`, `animation-timeline`, ...), never the
  `animation` shorthand: the build's CSS minifier folds the timeline into
  the shorthand, which browsers reject, so it animates in `astro dev` and
  not on the live site.
- Inter is loaded through Astro's Fonts API (`fonts` in
  `astro.config.mjs`, `<Font />` in `Meta.astro`); the files live in
  `src/assets/fonts/`. Until it loads, text shows in "Inter fallback"
  (`src/styles/global.css`): Arial faces sized per weight so lines break
  as they do in Inter. Astro's own optimized fallback only fits the
  regular weight, which made bold headlines rewrap. After changing a
  heading's weight or tracking, or the fonts, recheck layout shift with
  the font requests delayed (e.g. a Playwright route that holds `.woff2`
  for 1.5 s) at phone, tablet and desktop width.
- Cut-out photos of Arjan (like `src/assets/images/home/arjan-presenting.png`)
  come from the thumbnail pose library in the `video-pipeline` repo: take a
  pose's `cutout.png` and run its photo step (`pipeline.thumbnail.photo.apply`
  with `poses.face_info(<pose id>)`), the same retouch the video thumbnails
  get, then crop and scale it down to about 1200 px wide. For a photo with
  the studio behind Arjan (the About hero), take the pose's full frame from
  the recording at its `at` time, run the photo step on the cut-out, and
  put it back on the frame (with the same film look on the background, and
  without the key-light glow, which shows as a halo on a real room).
- Pages are served without a trailing slash (`/mastery`, never
  `/mastery/`): Astro builds `mastery.html` (`build.format: "file"`,
  `trailingSlash: "never"`), and Cloudflare Pages serves it at `/mastery`
  and sends `/mastery/` there with a 308. Link internally without the
  slash; CI's linkinator step fails on any internal link that redirects.
  During the build `Astro.url` ends in `.html`: use `pagePath` from
  `src/utils/page-path.ts` for the page's public path. `astro preview`
  answers 404 for the slash URLs (only Cloudflare redirects them).
- Prettier can move punctuation after an inline element onto its own line
  (`</span>` then `.`), which renders as a space before the full stop. Put
  `{/* prettier-ignore */}` above the element and keep it on one line.
- The islands use Solid 2, not 1.x (`node_modules/solid-js/CHEATSHEET.md`
  lists the changes): `onSettled` with a returned cleanup instead of
  `onMount`/`onCleanup`, `props.x` instead of destructured props, lowercase
  attributes (`tabindex`), and string values for `aria-*` (`"true"` or
  `undefined`, not a boolean). Its warnings (a signal written in a
  component body, a prop read outside JSX) only show in `pnpm dev`, so
  check the browser console there after changing an island.
- Analytics run through Partytown (`Meta.astro`). A new third-party script
  usually belongs there too, with what it needs in `forward` in
  `astro.config.mjs`.
- Scripts are never inlined (`assetsInlineLimit` in `astro.config.mjs`):
  an inline module script makes the client router add a `data:` URL
  script, which the Content-Security-Policy blocks. Astro's
  `clientPrerender` can't be used either: its speculation rules are inline,
  and Chrome ignores `'inline-speculation-rules'` in a policy with hashes.
- `pnpm` may not be on the shell's `PATH`; `npx -y pnpm@12 <command>`
  works then. In zsh, a `P="npx -y pnpm@12"; $P …` variable doesn't
  split into words: use a function (`p(){ npx -y pnpm@12 "$@"; }`).
- The newsletter API answers browser calls only from the site's own
  origin, so the newsletter pages can't call it from `localhost`. Check
  them against Playwright route mocks (`e2e/newsletter-pages.spec.ts`), or
  build with `PUBLIC_NEWSLETTER_API_URL` pointing at a local mock server
  and Cloudflare's always-pass Turnstile test key
  (`1x00000000000000000000AA`).
- Before a `git checkout <file>` or `git restore` to undo a failed
  experiment, check `git diff` for other changes in that file: it throws
  them away too.

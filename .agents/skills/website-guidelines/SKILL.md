---
name: website-guidelines
description: Standard working guidelines for the ArjanCodes website — the stack, commands, where things live, content and prices, how it ships, and how to work. Use for any development work in this repo — writing or changing pages, components, content or styles, running or writing tests, adding or updating dependencies, and opening or merging PRs.
---

# ArjanCodes website working guidelines

Follow these whenever you work in this repo. The README documents
campaigns field by field.

## The site

The marketing site for arjancodes.com: a static Astro 7 site with Tailwind
CSS 4 and a few Solid islands. TypeScript, Biome, and Prettier for `.astro`
files. Hosted on Cloudflare Pages. Node 26 or newer and pnpm 10, both set in
`package.json` (`engines` and `packageManager`); CI and Cloudflare build
with the Node version in `.node-version`.

## Commands

- Install: `pnpm install`
- Dev server: `pnpm dev` (serves on port 4321).
- Typecheck: `pnpm exec astro check`. `pnpm build` also runs it before
  `astro build`.
- Lint: `pnpm lint` (Biome, then a Prettier check on `.astro`). Fix with
  `pnpm format`.
- Unit tests: `pnpm test` (`node --test` on `src/**/*.test.ts`, no build
  needed). Node runs the TypeScript directly, so a tested module and what
  it imports at runtime use relative imports with `.ts` extensions, not
  `@/` or `astro:*` (type-only imports are fine).
- End-to-end tests: `pnpm test:e2e e2e/<name>.spec.ts`. Needs
  `pnpm exec playwright install chromium` once. Always pass a spec path:
  locally it runs four browser projects. The script builds the site with
  fixture content, then serves it on port 4399.
- Build: `pnpm build`. Output goes to `dist/`.

## Where things live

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
  data, used by `Meta.astro`.
- `e2e/`: Playwright specs. `e2e/fixtures.ts` blocks external requests and
  mocks the location and currency rate lookups. `e2e/content/` holds the
  fixture campaign.

## Work in a worktree

Several development jobs run at the same time, so each one gets its own
git worktree; nobody edits the main checkout directly.

- **Before changing any file**, get a worktree on a new branch from the
  latest `origin/main`, and do all the work there. Questions that only read
  the code need none.
  - **In T3 Code** (its `t3_*` tools are there): move the thread into one
    with `t3_worktree_handoff` (`startFromOrigin: true`), so T3's own run
    command starts the dev server from the same folder. A worktree made
    with `git worktree add` is unknown to T3: its run command then starts
    the main checkout, without the change. `t3_worktree_status` says
    whether the thread has one.
  - **Elsewhere:** `git fetch origin && git worktree add
    .claude/worktrees/<name> -b <branch> origin/main` (or `EnterWorktree`).
- A new worktree has no `node_modules`: run `pnpm install` there before
  building, linting or testing.
- **When the PR is merged**, clean up: leave the worktree, remove it (`git
  worktree remove <path>`, the path `t3_worktree_status` or `git worktree
  list` gives), delete the branch locally and on GitHub (`git branch -D
  <branch>`, `git push origin --delete <branch>` if the merge didn't),
  `git worktree prune`, and `git pull` on `main` in the main checkout. The
  main checkout's `node_modules` may be behind after a pull that changed
  packages: run `pnpm install` there too.

## Code quality: the housekeeping skill

- The rules for simple, well-designed code (shortest solution, KISS, YAGNI,
  DRY, cohesion, coupling, unused code and dependencies) are in the
  `housekeeping` skill. Write code with them in mind from the start.
- **Before finishing any development work** (saying it's done, committing,
  opening a PR), run the housekeeping skill's short pass.

## Prefer existing dependencies

- Before adding a dependency, check `package.json` and what's already in
  the repo:
  - UI pieces: `src/components/Button.astro`; for anything that opens
    and closes, a `<details class="disclosure">` (styles in
    `src/styles/global.css`; a shared `name` keeps one open at a time),
    which works without JavaScript.
  - Icons: `@lucide/astro` in Astro files.
  - Variants: `class-variance-authority`.
  - Email forms: `src/components/forms/use-subscribe-form.ts`; toasts:
    `src/utils/toast.ts`; dates in a time zone: `@date-fns/tz`.
- Use an existing dependency (or the platform: CSS, plain Astro) when it
  can do the job reasonably. Only add a new one when nothing in place fits,
  and say why in your summary.
- Prefer Astro components; make it a Solid island only when it needs
  JavaScript in the browser.

## Updating dependencies

- `pnpm outdated` lists what can move. Updates within the current major go
  together in one PR with `pnpm add <pkg>@^<version>` (or `-D` for dev
  dependencies) so `package.json` moves too.
- Some packages are pinned to an exact version (`astro`,
  `@astrojs/solid-js`, `@astrojs/check`, `@biomejs/biome`). Keep them
  exact when updating.
- `dependencies` holds what Astro needs to build the pages and what ships
  to the browser; type checking, linting, tests and the content scripts in
  `scripts/` go in `devDependencies`.
- `pnpm-workspace.yaml` sets a minimum release age. A version newer than
  that fails to install until it's added to `minimumReleaseAgeExclude`;
  remove the entry again once the version is old enough.
- Before a major update, check the peer dependencies of what builds on it
  (`pnpm view <pkg>@latest peerDependencies`).
- Run `pnpm lint`, `pnpm build` and the e2e specs after updating.
- Dependabot (`.github/dependabot.yml`) opens weekly PRs: one grouped PR
  per ecosystem for minor and patch updates, one per major. Its `cooldown`
  matches `minimumReleaseAge` (3 days) in `pnpm-workspace.yaml`; change
  both together. Its PRs run the checks and get a preview like any other.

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
  to the home page. The build needs no database or `.env`.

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

## Capture lessons as skills

- When you learn something during development that would make the work go
  better next time (a gotcha, a working command, a pattern that fits this
  codebase, a mistake to avoid), record it as a skill in `.agents/skills/`.
  That folder works for every agent: `AGENTS.md` points Codex and other
  agents to it (`CLAUDE.md` imports it), and `.claude/skills` is a symlink
  to it for Claude Code.
  Edit skills there, never through a copy, and keep them free of
  agent-specific assumptions where a plain alternative exists.
- Add it to an existing skill when it fits one (including this file);
  otherwise create a new skill with a focused name and a clear
  `description` saying when to use it.
- Keep entries short and concrete. Update or remove ones that turn out to
  be wrong.

## Gotchas

- Biome sorts Tailwind classes in `class`, `class:list` and `cva()`,
  in Tailwind's official order. It reads the theme tokens from
  `tailwind.stylesheet` in `biome.json` (`src/styles/global.css`); without
  that it treats them as unknown classes and moves them to the front.
  Biome doesn't format `.astro` files (Prettier does) or Markdown (it adds
  a blank line inside the skills' frontmatter).
- Dark mode is the `dark` class on `<html>`, set by `Scripts.astro` and
  `ModeToggle.astro` from the saved choice or the OS setting. Use
  Tailwind's `dark:` variant (`@custom-variant dark` in
  `src/styles/global.css`), and check every change in both themes.
- Colours come from the theme tokens in `src/styles/global.css`
  (`background`, `foreground`, `primary`, `muted`, …). The dark-mode
  accent is emerald. Reuse the tokens rather than new colours.
- Animations go inside `@media (prefers-reduced-motion: no-preference)` or
  use `motion-safe:`; content must stay visible without JavaScript.
  Reuse the shared pieces before writing new ones: `rise` (on load,
  staggered with `--delay`), `reveal` and `draw` (scroll-driven),
  `grow`, `glow-pulse` and `scribble` in `src/styles/global.css`;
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
  Write a scroll-driven animation with longhands (`animation-name`,
  `animation-timeline`, ...), never the `animation` shorthand: the build's
  CSS minifier folds the timeline into the shorthand, which browsers reject,
  so it animates in `astro dev` and not on the live site.
  `e2e/scroll-animations.spec.ts` catches this.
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
- Analytics run through Partytown (`Meta.astro`). A new third-party script
  usually belongs there too, with what it needs in `forward` in
  `astro.config.mjs`.
- `pnpm` may not be on the shell's `PATH`; `npx -y pnpm@10 <command>`
  works then. In zsh, a `P="npx -y pnpm@10"; $P …` variable doesn't
  split into words: use a function (`p(){ npx -y pnpm@10 "$@"; }`).
- Before a `git checkout <file>` or `git restore` to undo a failed
  experiment, check `git diff` for other changes in that file: it throws
  them away too.

## Tracking work in GitHub issues

Bugs, features and chores are tracked as issues on `ArjanCodes/website`.

- **Before starting larger work**, look for its issue (`gh issue list
--search "<words>" --state all`). Open one if there is none, unless the
  change is small (copy, a one-line fix, a routine update). Link the issue
  to the thread (`link_issue`) when that tool is available.
- **One label per issue for its kind:** `bug`, `enhancement` or
  `documentation`.
- **Keep issues short:** what and why in a few lines, then "Done when"
  with what has to be true. For a bug: the steps, what happens, what
  should happen. Writing, splitting and linking issues: the `file-issue`
  skill, whose template has this shape.
- **Found something you won't fix now?** Open an issue for it instead of
  leaving it only in a PR description, and mention its number in the PR.
- **PRs close their issue:** the `file-pr` template starts with
  `Closes #N` (one line per issue) so merging closes it.

## PRs and merging

- Work on a branch named after the kind of change (`feat/…`, `fix/…`,
  `docs/…`), never directly on `main`. One change per PR: a content update
  and a dependency update are two PRs.
- Commit messages and PR titles use Conventional Commits (`feat: …`,
  `fix: …`, `docs: …`, `test: …`, `ci: …`, `chore: …`).
- Pushing, opening and describing a PR, watching its CI and stacking PRs
  are in the `file-pr` skill; its template is the PR description.
- Never merge a PR the user hasn't approved. After opening it, hand it
  back for review; CI passing is not approval.
- When the user asks you to create the PR ("create the PR") after looking
  at the work, that request is the approval: open it, watch CI and merge
  it as soon as every check is green, without asking again. A PR you open
  on your own, as part of a larger task the user hasn't seen, still goes
  back for review.
- The one exception: work done unattended (scheduled or background runs)
  in the categories the `unattended-work` skill approves in advance, or
  on an issue the user labelled `automerge`. Everything else goes back
  for review.
- Once the user approves (in the chat or with a GitHub review), merge it
  yourself without asking again, as soon as every check is green.
  Squash-merge. GitHub's auto-merge isn't available here (private repo,
  no branch protection), so the agent does the merge; never merge on red
  or pending checks. A PR that runs no CI (Markdown only, see "How it
  ships") can be merged once it's approved.
- After merging, clean up its worktree and branch and pull `main` in the
  main checkout (see "Work in a worktree") **before** settling/organizing
  the thread.

## How it ships

- Cloudflare Pages builds the site from Git by itself (setup in the
  README): every branch gets a preview (the Cloudflare app comments its
  address on the PR; look at it for visible changes, it's never indexed), and a merge to `main` deploys
  production (www.arjancodes.com). Cloudflare deploys `main` whether or not
  CI passed, so never merge on red or pending checks.
- Copy a preview's address from the Cloudflare app's comment on the PR
  (`gh pr view <n> --comments`; it comes once the "Cloudflare Pages" check
  passes). Never build it from the branch name: Cloudflare turns `/` into
  `-` and cuts the branch part to 28 characters
  (`t3/update-creators-page-number` becomes `t3-update-creators-page-numb`),
  and a wrong address answers 404 for every page.
- One workflow, `ci.yml`, runs only when a PR or a push to `main` touches
  the site, tests, scripts, build config or any JSON file (its `paths`
  list). Markdown-only changes (README, skills, `AGENTS.md`) run no CI at
  all. Add a path there when a new file affects the build or lint.
- It runs `pnpm lint`, `astro check`, `pnpm test` and the e2e suite in
  Chromium; any failure fails the PR. A newer push to a PR cancels its
  older run.
- Never deploy by hand with `wrangler`. To roll back, revert on `main`, or
  roll back to an earlier deployment in the Pages project in Cloudflare.

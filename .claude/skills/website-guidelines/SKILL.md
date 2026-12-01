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
files. Hosted on Cloudflare Pages. Node 22 or newer and pnpm 10, both set in
`package.json` (`engines` and `packageManager`).

## Commands

- Install: `pnpm install`
- Dev server: `pnpm dev` (runs `astro sync` first, serves on port 4321).
- Typecheck: `pnpm exec astro check`. `pnpm build` also runs it before
  `astro build`.
- Lint: `pnpm lint` (Biome, then a Prettier check on `.astro`). Fix with
  `pnpm format`.
- Unit tests: none.
- End-to-end tests: `pnpm test:e2e e2e/<name>.spec.ts`. Needs
  `pnpm exec playwright install chromium` once. Always pass a spec path:
  locally it runs four browser projects. The script builds the site with
  fixture content, then serves it on port 4399.
- Build: `pnpm build`. Output goes to `dist/`.

## Where things live

- `src/content.config.ts` defines the collections. `BLOG_DIR` and
  `CAMPAIGNS_DIR` override where blog posts and campaigns load from.
- `src/content/campaigns/`: one JSON file per campaign (banner, sale
  prices, countdown).
- `src/content/pricing/`: price data. Campaign `salePrices` refer to these
  pricing ids.
- `src/components/campaigns/`: campaign loading, validation, and the
  active-campaign logic.
- `src/site-meta.ts`: site title, description, Open Graph and structured
  data, used by `Meta.astro`.
- `e2e/`: Playwright specs. `e2e/fixtures.ts` blocks external requests and
  mocks the location and currency rate lookups. `e2e/content/` holds the
  fixture blog posts and campaign.
- `scripts/deployment/`: content scripts. `pnpm scripts` pulls blog posts
  from MongoDB into `src/content/blog/` and `src/assets/images/blog/`.
  `pnpm generate-md` syncs posts from Notion to MongoDB.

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
  - UI pieces: `src/components/ui/` (cards, accordion, `LinkOrText`) and
    `src/components/Button.astro`.
  - Icons: `@lucide/astro` in Astro files.
  - Variants: `class-variance-authority`.
  - Forms: `@tanstack/solid-form`; toasts: `src/utils/toast.ts`; dates and
    time zones: `date-fns` and `@date-fns/tz`.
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
  both together. Its PRs run the checks but deploy no preview (Dependabot
  gets no secrets).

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
- Blog posts come from Notion through MongoDB and aren't in git: only one
  sample post is committed, so a local build shows just that post. To get
  the real posts, run `pnpm scripts`, which needs
  `MONGO_DB_CONNECTION_STRING` in `.env`; `pnpm generate-md` also needs
  `NOTION_API_KEY` and `NOTION_DATABASE_ID`. Never commit pulled posts or
  their images.
- The e2e build needs no database or `.env`: it uses the fixture content
  only.

## Capture lessons as skills

- When you learn something during development that would make the work go
  better next time (a gotcha, a working command, a pattern that fits this
  codebase, a mistake to avoid), record it as a skill in `.claude/skills/`.
- Add it to an existing skill when it fits one (including this file);
  otherwise create a new skill with a focused name and a clear
  `description` saying when to use it.
- Keep entries short and concrete. Update or remove ones that turn out to
  be wrong.

## Gotchas

- Biome sorts Tailwind classes in `class`, `class:list`, `cva`, `cn` and
  `clsx`. Biome doesn't format `.astro` files; Prettier does.
- Dark mode is the `dark` class on `<html>`, set by `Scripts.astro` and
  `ModeToggle.astro` from the saved choice or the OS setting. Use
  Tailwind's `dark:` variant (`@custom-variant dark` in
  `src/styles/global.css`), and check every change in both themes.
- Colours come from the theme tokens in `src/styles/global.css`
  (`background`, `foreground`, `primary`, `muted`, …). The dark-mode
  accent is emerald. Reuse the tokens rather than new colours.
- Animations go inside `@media (prefers-reduced-motion: no-preference)` or
  use `motion-safe:`; content must stay visible without JavaScript.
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

Bugs, features and chores are tracked as issues on `ArjanCodes/astro-website`.

- **Before starting larger work**, look for its issue (`gh issue list
--search "<words>" --state all`). Open one if there is none, unless the
  change is small (copy, a one-line fix, a routine update). Link the issue
  to the thread (`link_issue`) when that tool is available.
- **One label per issue for its kind:** `bug`, `enhancement` or
  `documentation`.
- **Keep issues short:** what and why in a few lines, then "Done when"
  with what has to be true. For a bug: the steps, what happens, what
  should happen.
- **Found something you won't fix now?** Open an issue for it instead of
  leaving it only in a PR description, and mention its number in the PR.
- **PRs close their issue:** put `Closes #N` in the PR description (one
  line per issue) so merging closes it.

## PRs and merging

- Work on a branch named after the kind of change (`feat/…`, `fix/…`,
  `docs/…`), never directly on `main`. One change per PR: a content update
  and a dependency update are two PRs.
- Commit messages and PR titles use Conventional Commits (`feat: …`,
  `fix: …`, `docs: …`, `test: …`, `ci: …`, `chore: …`).
- In the PR description, say what changed and why, how you checked it, and
  anything someone still has to confirm (Kajabi prices especially).
- Auto-merge is off: merge by hand once CI passes. Squash-merge.
- After merging, clean up its worktree and branch and pull `main` in the
  main checkout (see "Work in a worktree") **before** settling/organizing
  the thread.

## How it ships

- One workflow, `deploy.yml`, runs only when a PR or a push to `main`
  touches the site, tests, scripts, build config or any JSON file (its
  `paths` list). Markdown-only changes (README, skills, `AGENTS.md`) run no
  CI at all. Add a path there when a new file affects the build or lint.
- It runs `pnpm lint`, `astro check` and the e2e suite in Chromium; any
  failure fails the PR. Then it deploys: a PR to the Cloudflare
  Pages `develop` branch (look at the preview for visible changes), a push
  to `main` to production. A newer push to a PR cancels its older run.
- Deploys pull blog content from MongoDB, with a GitHub Actions cache in
  between. A `repository_dispatch` event of type `trigger_build` rebuilds
  production only, with fresh content and without the checks (they use
  fixture content, so new posts can't change their result).
- Never deploy by hand, and never run the deploy scripts against
  production data.

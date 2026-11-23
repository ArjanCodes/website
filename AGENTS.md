# ArjanCodes Website

The marketing site for arjancodes.com. Static Astro 7 site with Tailwind CSS 4 and a few Solid islands. TypeScript, Biome, Prettier for `.astro` files. Hosted on Cloudflare Pages. Node 22, pnpm 10.

## Commands

- Install: `pnpm install`
- Dev server: `pnpm dev` (runs `astro sync` first, serves on port 4321)
- Typecheck: `pnpm exec astro check`. `pnpm build` also runs it before `astro build`.
- Lint: `pnpm lint` (Biome, then Prettier check on `.astro`). Fix with `pnpm format`.
- Unit tests: none.
- End-to-end tests: `pnpm test:e2e e2e/<name>.spec.ts`. Needs `pnpm exec playwright install chromium` once. Always pass a spec path: locally it runs four browser projects. The script builds the site with fixture content, then serves it on port 4399.
- Build: `pnpm build`. Output goes to `dist/`.

## Structure

- `src/content.config.ts` defines the collections. `BLOG_DIR` and `CAMPAIGNS_DIR` override where blog posts and campaigns load from.
- `src/content/campaigns/`: one JSON file per campaign (banner, sale prices, countdown). The README documents every field and the build-time checks.
- `src/content/pricing/`: price data. Campaign `salePrices` refer to these pricing ids.
- `src/components/campaigns/`: campaign loading, validation, and the active-campaign logic.
- `e2e/`: Playwright specs. `e2e/fixtures.ts` blocks external requests and mocks the location and currency rate lookups. `e2e/content/` holds the fixture blog posts and campaign.
- `scripts/deployment/`: content scripts. `pnpm scripts` pulls blog posts from MongoDB into `src/content/blog/` and `src/assets/images/blog/`. `pnpm generate-md` syncs posts from Notion to MongoDB.

## Conventions and gotchas

- Blog posts are not in git. Only one sample post is committed. A local build shows just that post unless you run `pnpm scripts`, which needs `MONGO_DB_CONNECTION_STRING` in `.env`. `pnpm generate-md` also needs `NOTION_API_KEY` and `NOTION_DATABASE_ID`.
- The e2e build needs no database or `.env`. It uses the fixture content only.
- Campaign start and end times are checked in the browser, not at build time. A campaign starts at 09:00 Amsterdam time and ends at midnight Pacific time on its end date.
- Checkout prices live in Kajabi. Site sale prices must match them. Code changes cannot update Kajabi.
- Biome sorts Tailwind classes in `class`, `class:list`, `cva`, `cn`, and `clsx`. Biome does not format `.astro` files; Prettier does.
- `pnpm-workspace.yaml` sets a minimum release age for packages. A very new package version needs an entry in `minimumReleaseAgeExclude`.
- Commit messages use Conventional Commits, for example `feat: ...`, `fix: ...`, `test: ...`, `ci: ...`.

## How it ships

- `dev-deploy.yml`: on every pull request to `main`, runs the e2e suite in Chromium and, in parallel, deploys a preview to the Cloudflare Pages `develop` branch.
- `prod-deploy.yml`: on push to `main` that touches the site, tests, or build config, runs the e2e suite, then deploys to production.
- `e2e.yml`: the shared Playwright job both deploy workflows call.
- Both deploys pull blog content from MongoDB, with a GitHub Actions cache in between. A `repository_dispatch` event of type `trigger_build` rebuilds both and always pulls fresh content.
- Agents never deploy by hand and never run the deploy scripts against production data.

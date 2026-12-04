# ArjanCodes Website

This is the source code for the company website, [arjancodes.com](https://arjancodes.pages.dev). We use [Astro](https://astro.build) to build the site and [Tailwind CSS](https://tailwindcss.com) for styling.

Astro is a static site generator that uses a template syntax similar to [Svelte](https://svelte.dev). It uses zero JS by default. The nice thing about Astro is that we can use different UI frameworks for different parts of the site. This allows us to be flexible and use the best tool for the job.

## 🚀 Project Structure

Inside of this Astro project, you'll see the following folders and files:

```text
├── public/
│   ├── images/
│   ├── fonts/
├── src/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   ├── pages/
│   └── styles/
├── astro.config.mjs
├── README.md
├── package.json
└── tsconfig.json
```

### Content folder

The `content` folder contains all of the content for the site. `src/content.config.ts` defines its collections: the legal pages, the prices and the campaigns. For more information on collections, see the [Astro documentation](https://docs.astro.build/en/guides/content-collections/).

### Campaigns

A campaign is one JSON file in `src/content/campaigns/`. The file name is the campaign id. One banner component covers every kind of campaign, from a plain launch announcement to a timed sale. Fields:

- `banner`: one sentence of copy, shown verbatim in the banner below the header.
- `cta`: the button label, for example `See offers` or `See course`.
- `href`: where the banner links to, for example `/mastery#offers`.
- `start` and `end` (optional): dates as `YYYY-MM-DD`. The end date is inclusive. Without a start the campaign is live from the next deploy; without an end it stays live until the file is deleted.
- `countdown` (optional, default false): show a live countdown in the banner. Requires `end`.
- `confetti` (optional, default false): fire confetti once per browser session.
- `label` (optional): short name shown as a pill on discounted price cards, for example `Black Friday`.
- `salePrices` (optional): a map from pricing id (see `src/content/pricing/`) to the sale amount in EUR. Price cards show the regular price struck through next to the sale price while the campaign is live.

A launch announcement:

```json
{
  "banner": "The Software Designer Mindset is out now.",
  "cta": "See course",
  "href": "/mindset"
}
```

A campaign starts at 09:00 Amsterdam time on the start date and ends at midnight Pacific time at the end of the end date. Both moments are checked in the browser, so the banner and the sale prices switch on and off without a rebuild.

The build fails when a sale price refers to an unknown pricing id, when a sale price is not lower than the regular EUR price, when a campaign ends before it starts, when a countdown has no end date, when two campaigns overlap, or when a campaign without dates is not the only campaign. These checks and the start and end times live in `src/components/campaigns/schedule.ts`, with unit tests next to it.

The test build sets `CAMPAIGNS_DIR` to `e2e/content/campaigns`, so the Playwright specs use a fixture campaign that does not change. A normal build does not set it and reads `src/content/campaigns/`.

Checkout prices live in Kajabi and must match the site. Lower the Kajabi prices before the campaign starts and restore them only after it has ended, never earlier.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                    | Action                                           |
| :------------------------- | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies                            |
| `pnpm dev`                 | Starts local dev server at `localhost:4321`      |
| `pnpm build`               | Build your production site to `./dist/`          |
| `pnpm preview`             | Preview your build locally, before deploying     |
| `pnpm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm run astro -- --help` | Get help using the Astro CLI                     |

## Tests

Unit tests use Node's built-in test runner and live next to the code as `*.test.ts`. Run them all with `pnpm test`; they need no build.

The end-to-end tests use Playwright and live in `e2e/`. Install the browsers once:

```sh
pnpm exec playwright install chromium firefox webkit
```

Run one or more specs with `pnpm test:e2e e2e/smoke.spec.ts`. The script builds the site and runs the specs against the production build in four browsers: Chromium, Firefox, WebKit, and an iPhone viewport. The shared fixture in `e2e/fixtures.ts` blocks external requests and mocks the location and currency rate lookups. Always pass a spec path. The whole suite runs in CI only.

## 🚀 Deployment

The site is hosted on [Cloudflare Pages](https://pages.cloudflare.com/) (project `arjancodes`) and deployed by `.github/workflows/deploy.yml`, after the lint, type check and tests pass:

- **Development site:** every push to `main` deploys to [www-dev.arjancodes.com](https://www-dev.arjancodes.com) (the Pages branch `main`, at `main.arjancodes.pages.dev`). It can't be crawled or indexed: its `robots.txt` disallows everything, every page has `<meta name="robots" content="noindex, nofollow">`, and every response has an `X-Robots-Tag: noindex, nofollow` header. Pull request previews (the branch `develop`) get the same.
- **Production:** publishing a GitHub release (for example `gh release create v1.2.0 --generate-notes`) deploys that release to [www.arjancodes.com](https://www.arjancodes.com) (the Pages branch `production`, the project's production branch).
- **Redeploy or roll back:** run the workflow by hand in GitHub Actions and pick the release tag under "Use workflow from".

The workflow builds everything except production with `NOINDEX=true` (`src/indexing.mjs`); a local build counts as production.

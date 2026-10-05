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
├── scripts/
    ├── deployment/
        ├── create_course_price_card_data
        ├── generate_md_from_notion
├── astro.config.mjs
├── tailwind.config.mjs
├── README.md
├── package.json
└── tsconfig.json
```

### Content folder

The `content` folder contains all of the content for the site. This includes the markdown files for the blog posts. The config file in this folder is for defining collections of content. The `blog` collection is used for the blog posts. For more information on collections, see the [Astro documentation](https://docs.astro.build/en/guides/content-collections/). Dynamic routes are used to generate static paths for the blog posts. For more information on dynamic routes, see the [Astro documentation](https://docs.astro.build/reference/routing/#dynamic-routes).

### Campaigns

A sale is one JSON file in `src/content/campaigns/`. The file name is the campaign id. Fields:

- `start` and `end`: dates as `YYYY-MM-DD`. The end date is inclusive.
- `banner`: one sentence of copy, shown verbatim in the countdown banner above the header.
- `href`: where the banner links to, for example `/mastery#offers`.
- `salePrices`: a map from pricing id (see `src/content/pricing/`) to the sale amount in EUR.

A campaign starts at 10:00 Amsterdam time on the start date and ends at midnight Pacific time at the end of the end date. Both moments are checked in the browser, so the banner and the sale prices on the price cards switch on and off without a rebuild.

The build fails when a sale price refers to an unknown pricing id, when a sale price is not lower than the regular EUR price, when a campaign ends before it starts, or when two campaigns overlap.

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

## 🚀 Deployment

The site is deployed to [Cloudflare Pages](https://pages.cloudflare.com/) using the [Cloudflare Pages GitHub Action](https://github.com/marketplace/actions/cloudflare-pages-github-action). The site is deployed to the `main` branch and is automatically deployed when a new commit is pushed to the `main` branch. The build process includes running `pnpm build` and then deploying the contents of the `dist` folder to Cloudflare Pages.

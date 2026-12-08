---
name: housekeeping
description: Review and tidy code before finishing development work in the ArjanCodes website repo — simplicity, performance, unused code, styles and dependencies, small style inconsistencies, outdated packages, design (coupling, cohesion, DRY, KISS, YAGNI, single responsibility). Run the short pass before finishing any change (before saying it's done, committing or opening a PR); run the full pass when asked for housekeeping or a cleanup.
---

# Housekeeping

The code quality rules for this repo live here. Other docs point to this
skill instead of keeping their own.

## When

- **Short pass:** before finishing any development work: before saying it's
  done, committing, or opening a PR. Look at the change (`git diff main`)
  and the code right around it, not the whole repo.
- **Full pass:** when asked for housekeeping or a cleanup. Same questions,
  over a folder, a page or the whole repo. A full pass over the whole site
  also runs the `site-audit` skill, which measures the built site: speed,
  accessibility, SEO and links.

Fix what you find as part of the work when it's small and clearly better.
Something bigger or out of scope becomes an issue (see "Tracking work in
GitHub issues" in website-guidelines). Don't make changes just to have
something to show: "nothing to tidy" is a fine answer.

## The questions

1. **Shortest solution.** Looking at the problem as a whole, is this the
   shortest solution that fully solves it? Could an existing component
   (`Button.astro`, a `<details class="disclosure">`), a Tailwind utility
   or plain CSS
   make most of the new code unnecessary?
2. **Simpler, same behaviour.** Can code be removed, merged or straightened
   without losing functionality? Fewer branches, fewer states, fewer
   layers; a few clear lines over a clever general solution. Does it need
   to be a Solid island, or can it be plain Astro?
3. **Unused things.** Is there a component, prop, type, CSS rule, Tailwind
   class, image in `public/` or `src/assets/`, content entry, pricing id
   or dependency that nothing uses any more, including what this change
   made obsolete? Remove it. A dependency is used only if something
   imports it (`src/`, `scripts/`, `e2e/`, config files): grep for it,
   don't trust the name.
4. **Performance, cheaply.** Is there an easy win that adds no complexity:
   a Solid island that could render on the server, a `client:load` that
   could be `client:visible` or `client:idle`, an image without
   `width`/`height` or far larger than it's shown, a plain `<img>` where
   Astro's `<Image />` would serve WebP at the right size, a font or script
   loaded on pages that don't use it? Skip anything that needs caches,
   extra state or new machinery to pay off.
5. **Design.**
   - **KISS / YAGNI:** no speculative abstractions, props or variants "for
     later".
   - **DRY:** the same knowledge (site metadata, prices, campaign rules, a
     colour, navigation) lives in one place: `src/site-meta.ts`,
     `src/consts.ts`, `src/content/` (pricing, campaigns), the theme
     tokens in `src/styles/global.css`. Three similar lines of markup beat
     a premature component; repeated content that must change together
     does not.
   - **Single responsibility and cohesion:** each component and file does
     one thing, and what belongs together sits together. Content that
     changes on its own (prices, campaigns, FAQ answers) belongs in
     `src/content/`, not in page markup.
   - **Coupling and abstraction:** components take clear props; nothing
     reaches into another's internals. A component earns its place by
     hiding something real, not by wrapping one element.
     Keep restructuring proportional: move things because it makes the code
     clearer now, not for hypothetical needs.
6. **Works for everyone.** Does it work in light and dark mode, at phone
   width, with reduced motion and without JavaScript? Do images have the
   right `alt` (empty when decorative), and controls a name and keyboard
   access?
7. **Small style inconsistencies.** Does it match how the rest of the site
   does the same thing? Look for near-misses that tools don't catch: a
   one-off spacing, radius, shadow or font size where the neighbours use
   another step of the scale; a raw colour or arbitrary value
   (`text-[#…]`, `mt-[13px]`) where a theme token or standard utility
   exists; a button, card, link or heading styled by hand instead of with
   the component or variant used elsewhere; headings and button labels in
   different capitalisation; mixed punctuation (straight and curly quotes,
   `-` for `–`); and code written in a different shape from its siblings
   (naming, file layout, prop order). Bring the odd one out in line with
   the common pattern. When there's no common pattern yet, pick one and
   note it instead of fixing every place in this change.
8. **Easier to work on.** Would a better name, a short comment saying
   _why_, a Playwright spec for the case just fixed, or a gotcha added to
   a skill save the next person time? Does the README
   (campaign fields especially) still match the code?
9. **Outdated packages.** Run `pnpm outdated` (and `pnpm audit` for known
   vulnerabilities). Updates within the current major version, and any
   security fix, go in a PR of their own, as "Updating dependencies" in
   website-guidelines describes; don't mix them into the change at hand.
   For a major update, check whether the packages that build on it support
   it yet. One that's blocked is left for later with the reason.

## Checks

CI runs lint, the type check, the unit tests, the e2e suite and the build
on every PR that touches the site (see "How it ships" in website-guidelines); run them
locally first.

- `pnpm lint`: Biome, then Prettier on `.astro` files. `pnpm format`
  fixes most of what it finds.
- `pnpm build`: runs `astro check` (TypeScript diagnostics) before the
  build.
- `pnpm test`: the unit tests.
- `pnpm test:e2e e2e/<name>.spec.ts` for the specs that cover what you
  changed (always pass a path: locally it runs four browser projects).

## Report

In the summary of the work, say in a line or two what housekeeping changed,
or that it found nothing. List the packages that can be updated (or say
none can), and mention anything left for later with its issue.

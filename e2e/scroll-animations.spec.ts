import { expect, test } from "./fixtures";

// The scroll reveals (`reveal`, `draw`, `unfold`, `reveal-group`) play once,
// as they scroll into view (see "Motion" in global.css).
const revealed = ".reveal, .draw, .unfold, .reveal-group";
const pages = ["/", "/mastery", "/about"];

for (const path of pages) {
  test(`the scroll reveals on ${path} wait below the fold`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(path);
    await expect(
      page.locator('[data-reveal="waiting"]').first(),
    ).toBeAttached();

    const states = await page.evaluate(
      (selector) =>
        [...document.querySelectorAll<HTMLElement>(selector)].map((el) => ({
          html: el.outerHTML.slice(0, 80),
          onScreen:
            el.checkVisibility() &&
            el.getBoundingClientRect().top < innerHeight,
          state: el.dataset.reveal,
          // If a CSS build step turns a rule into something the browser
          // rejects, the page still looks fine but stops animating. (An
          // element that isn't rendered, in a closed section, has none.)
          animated:
            el.getAnimations({ subtree: true }).length > 0 ||
            !el.matches(".reveal, .draw, .unfold") ||
            !el.checkVisibility(),
        })),
      revealed,
    );

    // What's on screen when the page opens isn't hidden and shown again.
    expect(
      states.filter((s) => s.onScreen && s.state).map((s) => s.html),
    ).toEqual([]);
    expect(
      states.filter((s) => !s.onScreen && !s.state).map((s) => s.html),
    ).toEqual([]);
    expect(
      states.filter((s) => s.state && !s.animated).map((s) => s.html),
    ).toEqual([]);
  });
}

test("a reveal plays once when it scrolls into view", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const heading = page.locator("#problem h2");
  await expect(heading).toHaveAttribute("data-reveal", "waiting");
  await expect(heading).toHaveCSS("opacity", "0");

  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveAttribute("data-reveal", "shown");
  await expect(heading).toHaveCSS("opacity", "1");

  // Scrolling back up leaves it shown.
  await page.evaluate(() => scrollTo(0, 0));
  await expect(heading).toHaveCSS("opacity", "1");
  await expect(heading).toHaveAttribute("data-reveal", "shown");
});

test("with reduced motion nothing waits to be revealed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#problem h2")).toHaveCSS("opacity", "1");
  await expect(page.locator("[data-reveal]")).toHaveCount(0);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("content below the fold shows", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator("#problem h2")).toHaveCSS("opacity", "1");
  });
});

// The About timeline's line follows the scroll, in browsers that have
// scroll-driven animations.
test("the story line on /about follows the scroll", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  const supported = await page.evaluate(() =>
    CSS.supports("animation-timeline: view()"),
  );
  test.skip(!supported, "This browser has no scroll-driven animations.");
  const animations = await page
    .locator(".story-line")
    .evaluate((el) => el.getAnimations().length);
  expect(animations).toBe(1);
});

// `grow` is Tailwind's flex-grow. An animation of that name once scaled every
// element stretched with it, so a page whose height changed (a status line
// appearing) shrank and moved as a whole.
test("an element stretched with `grow` doesn't animate", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/newsletter");
  const animated = await page.evaluate(() =>
    [...document.querySelectorAll(".grow")]
      .filter((el) => el.getAnimations().length > 0)
      .map((el) => el.outerHTML.slice(0, 80)),
  );
  expect(animated).toEqual([]);
});

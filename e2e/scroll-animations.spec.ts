import { expect, test } from "./fixtures";

// The scroll-driven animations (`reveal`, `draw`, `unfold` and the page-specific
// ones) only run in browsers with `animation-timeline`. If a CSS build step
// turns a rule into something the browser rejects, the page still looks fine,
// it just stops animating, so check that every one of them gets an animation.
const pages = ["/", "/mastery", "/about"];

for (const path of pages) {
  test(`the scroll animations on ${path} run`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(path);

    const supported = await page.evaluate(() =>
      CSS.supports("animation-timeline: view()"),
    );
    test.skip(!supported, "This browser has no scroll-driven animations.");

    const missing = await page.evaluate(() =>
      [
        ...document.querySelectorAll(
          ".reveal, .draw, .unfold, .beat-dot, .story-line, .stage-dot",
        ),
      ]
        .filter((el) => el.getAnimations().length === 0)
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    expect(missing).toEqual([]);
  });
}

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

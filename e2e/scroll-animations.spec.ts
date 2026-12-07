import { expect, test } from "./fixtures";

// The scroll-driven animations (`reveal`, `draw`, `grow` and the page-specific
// ones) only run in browsers with `animation-timeline`. If a CSS build step
// turns a rule into something the browser rejects, the page still looks fine,
// it just stops animating, so check that every one of them gets an animation.
const pages = ["/", "/mastery/", "/about/"];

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
          ".reveal, .draw, .beat-dot, .story-line, .stage-dot",
        ),
      ]
        .filter((el) => el.getAnimations().length === 0)
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    expect(missing).toEqual([]);
  });
}

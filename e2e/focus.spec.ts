import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// Every link, button and field shares one keyboard focus style: a 2px outline
// in the theme's ring colour (`:focus-visible` in src/styles/global.css). Tab
// through a page and check each stop gets it, so a component can't bring back
// a style of its own.

const pages = ["/", "/mastery", "/agentguide"];

// The element that shows the outline for what has focus: the box around a
// bare input, or the element itself. Returns `null` once focus is back on
// the body, and `"iframe"` inside a video, which draws its own.
const focusOutline = (page: Page) =>
  page.evaluate(() => {
    const active = document.activeElement;
    if (!active || active === document.body) return null;
    if (active.tagName === "IFRAME") return "iframe" as const;
    const target =
      (active.tagName === "INPUT" && active.closest(".field")) || active;
    // `transition-colors` fades the outline colour in.
    for (const animation of target.getAnimations()) animation.finish();
    const style = getComputedStyle(target);
    const probe = document.createElement("span");
    probe.style.color = "var(--ring)";
    target.append(probe);
    const ring = getComputedStyle(probe).color;
    probe.remove();
    return {
      element: target.outerHTML.slice(0, 100),
      style: style.outlineStyle,
      width: style.outlineWidth,
      color: style.outlineColor === ring,
    };
  });

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`in ${colorScheme} mode`, () => {
    test.use({ colorScheme });

    for (const path of pages) {
      test(`every focus stop on ${path} has the shared outline`, async ({
        page,
        browserName,
        isMobile,
      }) => {
        test.skip(
          browserName === "webkit" || isMobile,
          "Safari doesn't Tab to links by default.",
        );
        await page.goto(path);

        const stops = [];
        for (let i = 0; i < 150; i++) {
          await page.keyboard.press("Tab");
          const stop = await focusOutline(page);
          if (!stop) break;
          if (stop !== "iframe") stops.push(stop);
        }

        expect(stops.length).toBeGreaterThan(5);
        for (const stop of stops) {
          expect(stop, stop.element).toMatchObject({
            style: "solid",
            width: "2px",
            color: true,
          });
        }
      });
    }
  });
}

test("a mouse click shows no focus outline", async ({ page, isMobile }) => {
  test.skip(isMobile, "There is no mouse on a phone.");
  await page.goto("/mastery");
  const question = page.locator("summary").first();
  await question.click();
  await expect(question).toBeFocused();
  await expect(question).toHaveCSS("outline-style", "none");
});

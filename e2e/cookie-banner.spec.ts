import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const cookieBanner = (page: Page) =>
  page.locator("div.fixed", { hasText: "We use cookies" });

test.describe("the cookie banner", () => {
  test.use({ cookieBannerAccepted: false });

  test("appears on a first visit and Close sets the cookie", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    await expect(cookieBanner(page)).toHaveCSS("opacity", "1");

    await cookieBanner(page).getByRole("button", { name: "Close" }).click();
    await expect(cookieBanner(page)).toHaveCSS("opacity", "0");

    const cookies = await context.cookies();
    expect(cookies).toContainEqual(
      expect.objectContaining({
        name: "cookiebanner-accepted",
        value: "true",
        path: "/",
      }),
    );
  });

  test("stays away after a reload once closed", async ({ page }) => {
    await page.goto("/");
    await cookieBanner(page).getByRole("button", { name: "Close" }).click();
    await expect(cookieBanner(page)).toHaveCSS("opacity", "0");

    await page.clock.install();
    await page.reload();
    await expect(cookieBanner(page)).toHaveCSS("display", "block");
    await page.clock.runFor(1000);
    await expect(cookieBanner(page)).toHaveCSS("opacity", "0");
  });

  test("closes itself once the visitor scrolls", async ({ page, context }) => {
    await page.goto("/");
    await expect(cookieBanner(page)).toHaveCSS("opacity", "1");

    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(cookieBanner(page)).toHaveCSS("opacity", "0");

    const cookies = await context.cookies();
    expect(cookies).toContainEqual(
      expect.objectContaining({ name: "cookiebanner-accepted", value: "true" }),
    );
  });
});

import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const html = (page: Page) => page.locator("html");

const themeToggle = (page: Page) =>
  page
    .getByRole("button", { name: "Toggle theme mode" })
    .filter({ visible: true })
    .first();

const footerLink = (page: Page, name: string) =>
  page.locator("footer").getByRole("link", { name, exact: true });

const navigateInSite = async (page: Page, name: string, path: string) => {
  await page.evaluate(() => {
    Object.assign(window, { inSiteMarker: true });
  });
  await footerLink(page, name).click();
  await page.waitForURL(`**${path}`);
  await expect
    .poll(() => page.evaluate(() => "inSiteMarker" in window))
    .toBe(true);
};

test.describe("the theme toggle", () => {
  test.use({ colorScheme: "light" });

  test("switches the theme and keeps the choice", async ({ page }) => {
    await page.goto("/");
    await expect(html(page)).not.toHaveClass(/\bdark\b/);

    await themeToggle(page).click();
    await expect(html(page)).toHaveClass(/\bdark\b/);

    await page.reload();
    await expect(html(page)).toHaveClass(/\bdark\b/);

    await navigateInSite(page, "About", "/about");
    await expect(html(page)).toHaveClass(/\bdark\b/);

    await themeToggle(page).click();
    await expect(html(page)).not.toHaveClass(/\bdark\b/);
  });
});

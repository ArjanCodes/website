import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const menuButton = (page: Page) =>
  page.getByRole("button", { name: "Open menu" });

const closeButton = (page: Page) =>
  page.getByRole("button", { name: "Close menu" });

const sheet = (page: Page) => page.locator("#sheet");

const openMenu = async (page: Page) => {
  await page.goto("/");
  await menuButton(page).click();
  await expect(sheet(page)).toBeInViewport({ ratio: 0.9 });
};

const expectClosed = async (page: Page) => {
  await expect(sheet(page)).not.toBeInViewport();
  await expect(page.locator("#sheet-overlay")).toHaveCSS("opacity", "0");
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
};

test.describe("the mobile menu", () => {
  test.skip(({ isMobile }) => !isMobile, "The mobile menu is phone only");

  test("opens with the menu button", async ({ page }) => {
    await page.goto("/");
    await expect(sheet(page)).not.toBeInViewport();

    await menuButton(page).click();
    await expect(sheet(page)).toBeInViewport({ ratio: 0.9 });
    await expect(closeButton(page)).toBeInViewport();
    await expect(page.locator("#sheet-overlay")).toHaveCSS("opacity", "1");
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  });

  test("closes with the close button", async ({ page }) => {
    await openMenu(page);
    await closeButton(page).click();
    await expectClosed(page);
  });

  test("closes with a click on the overlay", async ({ page }) => {
    await openMenu(page);
    await page.locator("#sheet-overlay").click({ position: { x: 10, y: 10 } });
    await expectClosed(page);
  });

  test("closes with the Escape key", async ({ page }) => {
    await openMenu(page);
    await page.keyboard.press("Escape");
    await expectClosed(page);
  });
});

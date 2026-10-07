import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const faqButton = (page: Page, id: string) => page.locator(`#${id}_btn`);

const faqRegion = (page: Page, id: string) => page.locator(`#${id}_region`);

test.describe("the accordions on /mastery", () => {
  test("an FAQ item opens and closes", async ({ page }) => {
    await page.goto("/mastery");

    await faqButton(page, "faq-audience").click();
    await expect(faqButton(page, "faq-audience")).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(faqRegion(page, "faq-audience")).toBeVisible();

    await faqButton(page, "faq-ai").click();
    await expect(faqButton(page, "faq-ai")).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(faqRegion(page, "faq-ai")).toBeVisible();
    await expect(faqButton(page, "faq-audience")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await expect(faqRegion(page, "faq-audience")).toBeHidden();

    await faqButton(page, "faq-ai").click();
    await expect(faqButton(page, "faq-ai")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await expect(faqRegion(page, "faq-ai")).toBeHidden();
  });

  test("a curriculum module opens and closes", async ({ page }) => {
    await page.goto("/mastery");
    const button = page.locator("#level-1-module-btn-1");
    const region = page.locator("#level-1-module-region-1");

    await expect(region).toBeHidden();
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(region).toBeVisible();

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(region).toBeHidden();
  });
});

import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const disclosure = (page: Page, id: string) => {
  const details = page.locator(`details#${id}`);
  return {
    details,
    summary: details.locator("summary"),
    content: details.locator("summary + *"),
  };
};

const opensOneAtATime = async (page: Page) => {
  const audience = disclosure(page, "faq-audience");
  const ai = disclosure(page, "faq-ai");

  await audience.summary.click();
  await expect(audience.details).toHaveAttribute("open");
  await expect(audience.content).toBeVisible();

  await ai.summary.click();
  await expect(ai.details).toHaveAttribute("open");
  await expect(ai.content).toBeVisible();
  await expect(audience.details).not.toHaveAttribute("open");
  await expect(audience.content).toBeHidden();

  await ai.summary.click();
  await expect(ai.details).not.toHaveAttribute("open");
  await expect(ai.content).toBeHidden();

  const first = disclosure(page, "level-1-module-1");
  const second = disclosure(page, "level-1-module-2");
  await expect(first.details).toHaveAttribute("open");
  await expect(second.content).toBeHidden();
  await second.summary.click();
  await expect(second.content).toBeVisible();
  await expect(first.details).not.toHaveAttribute("open");
  await expect(disclosure(page, "level-2-module-1").content).toBeHidden();

  await second.summary.click();
  await expect(second.content).toBeHidden();
};

test.describe("the accordions on /mastery", () => {
  test("open one at a time", async ({ page }) => {
    await page.goto("/mastery");
    await opensOneAtATime(page);
  });

  test("open the question a link points to", async ({ page }) => {
    await page.goto("/mastery#faq-ai");
    const ai = disclosure(page, "faq-ai");
    await expect(ai.details).toHaveAttribute("open");
    await expect(ai.summary).toBeInViewport();

    await page.evaluate(() => {
      location.hash = "faq-audience";
    });
    await expect(disclosure(page, "faq-audience").details).toHaveAttribute(
      "open",
    );
    await expect(ai.details).not.toHaveAttribute("open");
  });

  test("copy a question's link", async ({ page, context, browserName }) => {
    test.skip(
      browserName !== "chromium",
      "Only Chromium lets tests read the clipboard",
    );
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/mastery");
    const ai = disclosure(page, "faq-ai");
    await ai.summary.click();
    await ai.details.getByRole("link", { name: /Copy link/ }).click();

    await expect(page.locator("[data-copy-status]")).toHaveText(
      "Link copied to clipboard.",
    );
    expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(
      /\/mastery#faq-ai$/,
    );
    await expect(page).not.toHaveURL(/#faq-ai$/);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the accordions still open one at a time", async ({ page }) => {
    await page.goto("/mastery");
    await opensOneAtATime(page);
  });
});

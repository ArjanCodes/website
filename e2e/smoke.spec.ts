import { expect, test } from "./fixtures";

const missingPath = "/this-page-does-not-exist";

const paths = [
  "/",
  "/404",
  "/about",
  "/culture",
  "/blog",
  "/blog/best-practices-for-class-design-in-object-oriented-programming",
  "/designguide",
  "/designguide/thank-you",
  "/legal/privacy",
  "/legal/tc",
  "/mastery",
  "/mastery/thank-you",
  "/newsletter",
  "/newsletter/thank-you",
  "/not-available",
  "/retreat",
  "/retreat/thank-you",
  "/teams",
  missingPath,
] as const;

for (const path of paths) {
  test(`${path} loads without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto(path);
    await page.waitForLoadState("networkidle");

    expect(response?.status()).toBe(path === missingPath ? 404 : 200);
    await expect(page.locator("main, body").first()).toBeVisible();
    expect(errors, `Uncaught errors on ${path}:\n${errors.join("\n")}`).toEqual(
      [],
    );
  });
}

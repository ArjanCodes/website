import { expect, test } from "./fixtures";

const missingPath = "/this-page-does-not-exist";

const paths = [
  "/",
  "/404",
  "/about",
  "/agentguide",
  "/agentguide/thank-you",
  "/designguide",
  "/designguide/thank-you",
  "/legal/privacy",
  "/legal/tc",
  "/mastery",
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

    expect(response?.status()).toBe(path === missingPath ? 404 : 200);
    await expect(page.locator("main, body").first()).toBeVisible();
    expect(errors, `Uncaught errors on ${path}:\n${errors.join("\n")}`).toEqual(
      [],
    );
  });
}

// Pages are served without a trailing slash, and say so in their canonical URL.
for (const path of paths.filter((path) => path !== missingPath)) {
  test(`${path} has a canonical URL without a trailing slash`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.arjancodes.com${path}`,
    );
  });
}

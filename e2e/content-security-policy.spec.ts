import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// `astro preview` doesn't send public/_headers, so these tests add the
// policy the build wrote there to every page, as Cloudflare Pages does.
const policy = /^ {2}Content-Security-Policy: (.*)$/m.exec(
  readFileSync("dist/_headers", "utf8"),
)?.[1];

const paths = [
  "/",
  "/about",
  "/agentguide",
  "/mastery",
  "/newsletter",
  "/newsletter/subscribe",
  "/newsletter/confirm",
  "/newsletter/unsubscribe",
  "/newsletter/preferences",
  "/retreat",
  "/teams",
  "/legal/privacy",
] as const;

// Collects the policy's violations, which the browser reports as events.
async function watchViolations(page: Page) {
  if (!policy) throw new Error("dist/_headers has no Content-Security-Policy");
  await page.route("**/*", async (route, request) => {
    if (request.resourceType() !== "document") return route.fallback();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), "content-security-policy": policy },
    });
  });
  await page.addInitScript(() => {
    const violations: string[] = [];
    Object.assign(window, { violations });
    document.addEventListener("securitypolicyviolation", (event) =>
      violations.push(
        `${event.effectiveDirective} blocked ${event.blockedURI || "inline"}`,
      ),
    );
  });
  return () =>
    page.evaluate(
      () => (window as unknown as { violations: string[] }).violations,
    );
}

test("the policy allows no inline scripts without a hash", () => {
  const scriptSrc = policy?.split("; ").find((d) => d.startsWith("script-src"));
  expect(scriptSrc).toMatch(/'sha256-/);
  expect(scriptSrc).not.toContain("'unsafe-inline'");
  expect(scriptSrc).not.toContain("'unsafe-eval'");
});

for (const path of paths) {
  test(`${path} runs under the Content Security Policy`, async ({ page }) => {
    const violations = await watchViolations(page);
    await page.goto(path);
    await page.mouse.wheel(0, 20_000);
    await page.waitForLoadState("networkidle");
    expect(await violations()).toEqual([]);
  });
}

test("the client router runs the next page's scripts under the policy", async ({
  page,
}) => {
  const violations = await watchViolations(page);
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Mastery" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/mastery$/);
  await page.waitForLoadState("networkidle");
  expect(await violations()).toEqual([]);
});

test("the policy blocks an injected inline script", async ({ page }) => {
  const violations = await watchViolations(page);
  await page.goto("/");
  await page.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "window.injected = true";
    document.body.append(script);
  });
  expect(await page.evaluate(() => "injected" in window)).toBe(false);
  expect(await violations()).toEqual(["script-src-elem blocked inline"]);
});

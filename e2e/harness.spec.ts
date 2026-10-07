import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const cookieBanner = (page: Page) =>
  page.locator("div.fixed", { hasText: "We use cookies" });

const fetchJson = (page: Page, url: string) =>
  page.evaluate(async (url) => (await fetch(url)).json(), url);

test("the cookie banner is hidden by default", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(cookieBanner(page)).toHaveCSS("opacity", "0");
});

test.describe("without the accepted cookie", () => {
  test.use({ cookieBannerAccepted: false });

  test("the cookie banner appears", async ({ page }) => {
    await page.goto("/");
    await expect(cookieBanner(page)).toHaveCSS("opacity", "1");
  });
});

test("the default mocks answer the location and currency lookups", async ({
  page,
}) => {
  await page.goto("/");
  expect(await fetchJson(page, "https://ipapi.co/json")).toEqual({
    country_code: "NL",
  });
  const rates = await fetchJson(
    page,
    "https://latest.currency-api.pages.dev/v1/currencies/eur.json",
  );
  expect(rates.eur.usd).toBe(1.1);
});

test.describe("with a replaced location", () => {
  test.use({ location: { country_code: "DE" } });

  test("the location lookup returns the replacement", async ({ page }) => {
    await page.goto("/");
    expect(await fetchJson(page, "https://ipapi.co/json")).toEqual({
      country_code: "DE",
    });
  });
});

test.describe("with replaced currency rates", () => {
  const currencyRates = { date: "2026-02-02", eur: { usd: 2, eur: 1 } };
  test.use({ currencyRates });

  test("the currency lookup returns the replacement", async ({ page }) => {
    await page.goto("/");
    expect(
      await fetchJson(
        page,
        "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json",
      ),
    ).toEqual(currencyRates);
  });
});

test("an out-of-scope host is aborted without a failure", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.evaluate(() => fetch("https://www.googletagmanager.com/gtm.js")),
  ).rejects.toThrow();
});

test("an unmocked external request fails the test", async ({ page }) => {
  test.fail();
  await page.goto("/");
  await page
    .evaluate(() => fetch("https://example.com/"))
    .catch(() => undefined);
});

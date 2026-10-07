import type { Page } from "@playwright/test";
import plans from "../src/content/pricing/mastery.json" with { type: "json" };
import { defaultCurrencyRates, expect, test } from "./fixtures";

const noCampaignTime = new Date("2030-01-15T12:00:00Z");

const billingNotes = {
  year: "Billed once a year",
  month: "Billed monthly, cancel anytime",
  once: "One-time payment",
} as const;

const subscriptionCards = [
  { year: "mastery-basic", month: "mastery-basic-monthly" },
  { year: "mastery-complete", month: "mastery-complete-monthly" },
] as const;

const lifetimePlanId = "mastery-complete-lifetime";

const cardPlanIds = [
  ...subscriptionCards.map(({ year }) => year),
  lifetimePlanId,
];

const regularAmount = (planId: string) => {
  const plan = plans.find(({ id }) => id === planId);
  const price = plan?.prices.find(({ currency }) => currency === "eur");
  if (!price) throw new Error(`No EUR price for ${planId}`);
  return price.amount;
};

const estimate = (planId: string, currency: string) =>
  Math.round(regularAmount(planId) * defaultCurrencyRates.eur[currency] * 1.02);

const offers = (page: Page) => page.locator("section#offers");

const card = (page: Page, planId: string) =>
  offers(page).locator(`[data-plan-price][data-plans*='"${planId}"']`);

const mainPrice = (page: Page, planId: string) =>
  card(page, planId).locator("[data-price] number-flow").first();

const estimated = (page: Page, planId: string) =>
  card(page, planId).locator("[data-estimated]");

const billed = (page: Page, planId: string) =>
  card(page, planId).locator("[data-billed]");

const billingButton = (page: Page, interval: "year" | "month") =>
  page
    .getByRole("group", { name: "Billing period" })
    .locator(`button[data-interval="${interval}"]`);

const openMastery = async (page: Page) => {
  await page.clock.install({ time: noCampaignTime });
  await page.goto("/mastery");
};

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

const expectRendered = async (page: Page) => {
  await expect(offers(page).locator("[data-skeleton]")).toHaveCount(0);
  for (const planId of cardPlanIds) {
    await expect(card(page, planId).locator("[data-price]")).toBeVisible();
  }
};

const expectInterval = async (page: Page, interval: "year" | "month") => {
  for (const plan of subscriptionCards) {
    await expect(mainPrice(page, plan.year)).toHaveJSProperty(
      "value",
      regularAmount(plan[interval]),
    );
    await expect(billed(page, plan.year)).toHaveText(billingNotes[interval]);
  }
  await expect(mainPrice(page, lifetimePlanId)).toHaveJSProperty(
    "value",
    regularAmount(lifetimePlanId),
  );
  await expect(billed(page, lifetimePlanId)).toHaveText(billingNotes.once);
};

const expectToggleWorks = async (page: Page) => {
  await expectInterval(page, "year");
  await billingButton(page, "month").click();
  await expectInterval(page, "month");
  await billingButton(page, "year").click();
  await expectInterval(page, "year");
};

test.describe("the mastery price cards", () => {
  test("replace the skeleton with a price", async ({ page }) => {
    await openMastery(page);
    await expectRendered(page);
    for (const planId of cardPlanIds) {
      await expect(mainPrice(page, planId)).toHaveJSProperty(
        "value",
        regularAmount(planId),
      );
    }
  });

  test("switch the amount and billing note with the toggle", async ({
    page,
  }) => {
    await openMastery(page);
    await expectRendered(page);
    await expectToggleWorks(page);
  });

  test("show no estimate for a visitor in a euro country", async ({ page }) => {
    await openMastery(page);
    await expectRendered(page);
    await expect(mainPrice(page, "mastery-basic")).toHaveJSProperty(
      "value",
      regularAmount("mastery-basic"),
    );
    await expect(estimated(page, "mastery-basic")).toBeHidden();
  });

  test.describe("for a visitor in a country with another currency", () => {
    test.use({ location: { country_code: "GB" } });

    test("show the EUR price and an estimate in the local currency", async ({
      page,
    }) => {
      await openMastery(page);
      await expectRendered(page);
      await expect(mainPrice(page, "mastery-basic")).toHaveJSProperty(
        "value",
        regularAmount("mastery-basic"),
      );
      await expect(estimated(page, "mastery-basic")).toBeVisible();
      await expect(
        estimated(page, "mastery-basic").locator("number-flow"),
      ).toHaveJSProperty("value", estimate("mastery-basic", "gbp"));
    });
  });

  test("show a price when the location lookup fails", async ({ page }) => {
    await page.route("**/ipapi.co/**", (route) => route.abort());
    await openMastery(page);
    await expectRendered(page);
    await expect(mainPrice(page, "mastery-basic")).toHaveJSProperty(
      "value",
      regularAmount("mastery-basic"),
    );
    await expect(estimated(page, "mastery-basic")).toBeVisible();
    await expect(
      estimated(page, "mastery-basic").locator("number-flow"),
    ).toHaveJSProperty("value", estimate("mastery-basic", "usd"));
  });

  test("show the EUR price without an estimate when the rates are unavailable", async ({
    page,
  }) => {
    await page.route("**/cdn.jsdelivr.net/**", (route) => route.abort());
    await page.route("**/latest.currency-api.pages.dev/**", (route) =>
      route.abort(),
    );
    await openMastery(page);
    await expectRendered(page);
    for (const planId of cardPlanIds) {
      await expect(estimated(page, planId)).toBeHidden();
    }
    await expectToggleWorks(page);
  });

  test("render after an in-site navigation", async ({ page }) => {
    await page.clock.install({ time: noCampaignTime });
    await page.goto("/about");

    await navigateInSite(page, "Software Design Mastery", "/mastery");
    await expectRendered(page);
    await expectToggleWorks(page);

    await navigateInSite(page, "About", "/about");
    await navigateInSite(page, "Software Design Mastery", "/mastery");
    await expectRendered(page);
    await expectInterval(page, "year");

    await page.goBack();
    await page.waitForURL("**/about");
    await page.goBack();
    await page.waitForURL("**/mastery");
    await expectRendered(page);
    await expectInterval(page, "year");
  });
});

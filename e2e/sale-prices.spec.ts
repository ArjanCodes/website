import type { Page } from "@playwright/test";
import plans from "../src/content/pricing/mastery.json" with { type: "json" };
import fixture from "./content/campaigns/playwright-sale.json" with {
  type: "json",
};
import { expect, test } from "./fixtures";

const second = 1000;

type CampaignWindow = { startsAt: Date; endsAt: Date };

const regularAmount = (planId: string) => {
  const plan = plans.find(({ id }) => id === planId);
  const price = plan?.prices.find(({ currency }) => currency === "eur");
  if (!price) throw new Error(`No EUR price for ${planId}`);
  return price.amount;
};

const salePrices = Object.entries(fixture.salePrices);

const noSalePlanId = "mastery-complete-lifetime";

const card = (page: Page, planId: string) =>
  page.locator(`section#offers [data-plan-price][data-plans*='"${planId}"']`);

const mainPrice = (page: Page, planId: string) =>
  card(page, planId).locator("[data-price] number-flow").first();

const sale = (page: Page, planId: string) =>
  card(page, planId).locator("[data-sale]");

const readCampaignWindow = async (page: Page): Promise<CampaignWindow> => {
  await page.clock.install();
  await page.goto("/mastery");
  const { startsAt, endsAt } = await page
    .locator("[data-campaign-banner]")
    .evaluate((element: HTMLElement) => {
      const campaigns: { startsAt: string; endsAt: string }[] = JSON.parse(
        element.dataset.campaigns ?? "[]",
      );
      const [campaign] = campaigns;
      return { startsAt: campaign.startsAt, endsAt: campaign.endsAt };
    });
  return { startsAt: new Date(startsAt), endsAt: new Date(endsAt) };
};

const openAt = async (page: Page, time: number) => {
  await page.clock.pauseAt(time);
  await page.goto("/mastery");
};

const expectRegularPrices = async (page: Page) => {
  for (const [planId] of salePrices) {
    await expect(mainPrice(page, planId)).toHaveJSProperty(
      "value",
      regularAmount(planId),
    );
    await expect(sale(page, planId)).toBeHidden();
  }
};

test.describe("the mastery sale prices", () => {
  test("show the regular price one second before the start", async ({
    page,
  }) => {
    const { startsAt } = await readCampaignWindow(page);

    await openAt(page, startsAt.getTime() - second);
    await expectRegularPrices(page);
  });

  test("show the struck regular price, sale price, and label at the start", async ({
    page,
  }) => {
    const { startsAt } = await readCampaignWindow(page);

    await openAt(page, startsAt.getTime());
    for (const [planId, saleAmount] of salePrices) {
      await expect(sale(page, planId)).toBeVisible();
      await expect(sale(page, planId).locator("s[data-regular]")).toHaveText(
        new RegExp(String(regularAmount(planId))),
      );
      await expect(sale(page, planId).locator("[data-label]")).toHaveText(
        fixture.label,
      );
      await expect(mainPrice(page, planId)).toHaveJSProperty(
        "value",
        saleAmount,
      );
    }
  });

  test("leave a plan without a sale price unchanged during the campaign", async ({
    page,
  }) => {
    const { startsAt } = await readCampaignWindow(page);

    await openAt(page, startsAt.getTime());
    await expect(sale(page, noSalePlanId)).toBeHidden();
    await expect(mainPrice(page, noSalePlanId)).toHaveJSProperty(
      "value",
      regularAmount(noSalePlanId),
    );
  });

  test("show the regular price at the end", async ({ page }) => {
    const { endsAt } = await readCampaignWindow(page);

    await openAt(page, endsAt.getTime());
    await expectRegularPrices(page);
  });
});

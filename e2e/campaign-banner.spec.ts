import type { Page } from "@playwright/test";
import fixture from "./content/campaigns/playwright-sale.json" with {
  type: "json",
};
import { expect, test } from "./fixtures";

const campaignId = "playwright-sale";
const confettiKey = `campaign-confetti-${campaignId}`;

const second = 1000;
const minute = 60 * second;
const hour = 60 * minute;
const day = 24 * hour;

type CampaignWindow = { startsAt: Date; endsAt: Date };

const banner = (page: Page) => page.locator("[data-campaign-banner]");

const flow = (page: Page, unit: string) =>
  banner(page).locator(`number-flow[data-unit="${unit}"]`);

const readCampaignWindow = async (page: Page): Promise<CampaignWindow> => {
  await page.clock.install();
  await page.goto("/");
  const { startsAt, endsAt } = await banner(page).evaluate(
    (element: HTMLElement) => {
      const campaigns: { id: string; startsAt: string; endsAt: string }[] =
        JSON.parse(element.dataset.campaigns ?? "[]");
      const [campaign] = campaigns;
      return { startsAt: campaign.startsAt, endsAt: campaign.endsAt };
    },
  );
  return { startsAt: new Date(startsAt), endsAt: new Date(endsAt) };
};

const openAt = async (page: Page, time: number) => {
  await page.clock.pauseAt(time);
  await page.goto("/");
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

const countCanvasesAdded = async (page: Page) => {
  await page.addInitScript(() => {
    const state = { canvasesAdded: 0 };
    Object.assign(window, { confettiState: state });
    new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof HTMLCanvasElement) state.canvasesAdded++;
        }
      }
    }).observe(document, { childList: true, subtree: true });
  });
  return () =>
    page.evaluate(
      () =>
        (window as unknown as { confettiState: { canvasesAdded: number } })
          .confettiState.canvasesAdded,
    );
};

test.describe("the campaign banner", () => {
  test("is hidden one second before the start and visible at the start", async ({
    page,
  }) => {
    const { startsAt } = await readCampaignWindow(page);

    await openAt(page, startsAt.getTime() - second);
    await expect(banner(page)).toBeHidden();

    await openAt(page, startsAt.getTime());
    await expect(banner(page)).toBeVisible();
    await expect(banner(page).locator("[data-campaign-copy]")).toHaveText(
      fixture.banner,
    );
    await expect(banner(page).locator("[data-campaign-cta]")).toHaveText(
      fixture.cta,
    );
    await expect(banner(page).locator("a[data-campaign-link]")).toHaveAttribute(
      "href",
      fixture.href,
    );
  });

  test("shows the remaining time in the countdown", async ({ page }) => {
    const { endsAt } = await readCampaignWindow(page);

    await openAt(
      page,
      endsAt.getTime() - (2 * day + 3 * hour + 4 * minute + 5 * second),
    );
    await expect(banner(page)).toBeVisible();
    await expect(flow(page, "days")).toHaveJSProperty("value", 2);
    await expect(flow(page, "hours")).toHaveJSProperty("value", 3);
    await expect(flow(page, "minutes")).toHaveJSProperty("value", 4);
    await expect(flow(page, "seconds")).toHaveJSProperty("value", 5);

    await page.clock.runFor(second);
    await expect(flow(page, "seconds")).toHaveJSProperty("value", 4);
  });

  test("hides at the end without a reload", async ({ page }) => {
    const { endsAt } = await readCampaignWindow(page);

    await openAt(page, endsAt.getTime() - 2 * second);
    await expect(banner(page)).toBeVisible();

    await page.evaluate(() => {
      Object.assign(window, { sameDocument: true });
    });
    await page.clock.runFor(3 * second);
    await expect(banner(page)).toBeHidden();
    expect(await page.evaluate(() => "sameDocument" in window)).toBe(true);
  });

  test("fires confetti on the first page view of a session only", async ({
    page,
  }) => {
    const canvasesAdded = await countCanvasesAdded(page);
    const { startsAt } = await readCampaignWindow(page);
    await page.evaluate(() => sessionStorage.clear());

    await openAt(page, startsAt.getTime());
    await expect(banner(page)).toBeVisible();
    expect(await canvasesAdded()).toBe(1);
    expect(
      await page.evaluate((key) => sessionStorage.getItem(key), confettiKey),
    ).toBe("true");

    await expect(async () => {
      await page.clock.runFor(second);
      await expect(page.locator("body > canvas")).toHaveCount(0);
    }).toPass();

    await navigateInSite(page, "About", "/about");
    await expect(banner(page)).toBeVisible();
    expect(await canvasesAdded()).toBe(1);

    await page.evaluate((key) => sessionStorage.removeItem(key), confettiKey);
    await navigateInSite(page, "Software Design Guide", "/designguide");
    await expect(banner(page)).toBeVisible();
    expect(await canvasesAdded()).toBe(2);
  });

  test("is still correct after an in-site navigation", async ({ page }) => {
    const { startsAt } = await readCampaignWindow(page);

    await openAt(page, startsAt.getTime() + day);
    await expect(banner(page)).toBeVisible();

    await navigateInSite(page, "About", "/about");
    await expect(banner(page)).toBeVisible();
    await expect(banner(page).locator("[data-campaign-copy]")).toHaveText(
      fixture.banner,
    );
    await expect(banner(page).locator("[data-campaign-cta]")).toHaveText(
      fixture.cta,
    );
    await expect(banner(page).locator("a[data-campaign-link]")).toHaveAttribute(
      "href",
      fixture.href,
    );
  });
});

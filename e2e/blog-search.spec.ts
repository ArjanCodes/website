import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const slugs = [
  "walrus-operator-tricks",
  "dependency-injection-basics",
  "rust-ownership-primer",
] as const;
const matchingSlug = "walrus-operator-tricks";
const matchingQuery = "walrus";
const matchingTitle = "Walrus Operator Tricks";
const unmatchedQuery = "xylophone";

const searchInput = (page: Page) =>
  page.getByPlaceholder("Search for blog posts...");
const allPosts = (page: Page) => page.locator("#all-posts");
const resultsContainer = (page: Page) =>
  page.locator("#search-results-container");
const resultItems = (page: Page) =>
  page.locator("#search-results-list ul > li");

const expectAllPosts = async (page: Page) => {
  await expect(allPosts(page)).toBeVisible();
  await expect(resultsContainer(page)).toBeHidden();
  for (const slug of slugs) {
    await expect(
      allPosts(page).locator(`a[href="/blog/${slug}"]`).first(),
    ).toBeVisible();
  }
};

const expectSingleMatch = async (page: Page) => {
  await expect(resultsContainer(page)).toBeVisible();
  await expect(allPosts(page)).toBeHidden();
  await expect(resultItems(page)).toHaveCount(1);
  await expect(resultItems(page).locator("h3")).toHaveText(matchingTitle);
  await expect(
    resultItems(page).getByRole("link", { name: "Continue Reading..." }),
  ).toHaveAttribute("href", `/blog/${matchingSlug}`);
  await expect(page.locator("#search-results-count")).toHaveText(
    `Found 1 result for '${matchingQuery}' :`,
  );
};

test.describe("the blog search", () => {
  test("shows the matching post and hides the others", async ({ page }) => {
    await page.goto("/blog");
    await expectAllPosts(page);

    await searchInput(page).pressSequentially(matchingQuery);

    await expectSingleMatch(page);
    await expect(page).toHaveURL(`/blog?q=${matchingQuery}`);
  });

  test("fills the field and filters the list from the q parameter", async ({
    page,
  }) => {
    await page.goto(`/blog?q=${matchingQuery}`);

    await expect(searchInput(page)).toHaveValue(matchingQuery);
    await expectSingleMatch(page);
  });

  test("restores the full list when the field is empty", async ({ page }) => {
    await page.goto(`/blog?q=${matchingQuery}`);
    await expectSingleMatch(page);

    await searchInput(page).clear();

    await expectAllPosts(page);
    await expect(allPosts(page).locator("li")).toHaveCount(slugs.length);
  });

  test("shows the no results text when nothing matches", async ({ page }) => {
    await page.goto("/blog");

    await searchInput(page).pressSequentially(unmatchedQuery);

    await expect(resultsContainer(page)).toBeVisible();
    await expect(page.locator("#search-results-count")).toHaveText(
      `Found no results for '${unmatchedQuery}' .`,
    );
    await expect(resultItems(page)).toHaveCount(0);
  });
});

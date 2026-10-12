import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const posts = {
  walrus: { slug: "walrus-operator-tricks", title: "Walrus Operator Tricks" },
  injection: {
    slug: "dependency-injection-basics",
    title: "Dependency Injection Basics",
  },
  rust: { slug: "rust-ownership-primer", title: "Rust Ownership Primer" },
  pytest: {
    slug: "pytest-fixtures-explained",
    title: "Pytest Fixtures Explained",
  },
} as const;

const tabs = (page: Page) => page.getByRole("navigation", { name: "Topics" });
const activeTab = (page: Page) => tabs(page).locator("a[aria-current='page']");
const featured = (page: Page) => page.locator("#featured > a");
const rows = (page: Page) => page.locator("#all-articles li > a");
const postLinks = (page: Page) =>
  page.locator("#featured > a, #all-articles li > a");

const expectPosts = async (
  page: Page,
  expected: (typeof posts)[keyof typeof posts][],
) => {
  await expect(postLinks(page)).toHaveCount(expected.length);
  for (const { slug, title } of expected) {
    await expect(postLinks(page).filter({ hasText: title })).toHaveAttribute(
      "href",
      `/blog/${slug}`,
    );
  }
};

test.describe("the blog index", () => {
  test("marks All as active and lists every post", async ({ page }) => {
    await page.goto("/blog");

    await expect(activeTab(page)).toHaveText("All");
    await expect(tabs(page).getByRole("link").nth(1)).toHaveText("Python");
    await expectPosts(page, Object.values(posts));
    await expect(page.locator("main").getByRole("textbox")).toHaveCount(0);
  });

  test("features the three newest posts and lists the rest by year", async ({
    page,
  }) => {
    await page.goto("/blog");

    await expect(featured(page)).toHaveCount(3);
    await expect(featured(page).locator("h3")).toHaveText([
      posts.walrus.title,
      posts.injection.title,
      posts.rust.title,
    ]);
    await expect(
      page.getByRole("heading", { name: "All articles" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "2024" })).toBeVisible();
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page)).toHaveAttribute(
      "href",
      `/blog/${posts.pytest.slug}`,
    );
  });

  test("opens the post from the card and from the row", async ({ page }) => {
    await page.goto("/blog");

    await featured(page).first().click();
    await expect(page).toHaveURL(`/blog/${posts.walrus.slug}`);

    await page.goto("/blog");
    await rows(page).first().click();
    await expect(page).toHaveURL(`/blog/${posts.pytest.slug}`);
  });

  test("narrows to a topic from its tab", async ({ page }) => {
    await page.goto("/blog");

    await tabs(page).getByRole("link", { name: "Testing" }).click();

    await expect(page).toHaveURL("/blog/tags/software-testing/");
    await expect(activeTab(page)).toHaveText("Testing");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Testing");
    await expectPosts(page, [posts.pytest]);

    await tabs(page).getByRole("link", { name: "Python" }).click();

    await expect(activeTab(page)).toHaveText("Python");
    await expectPosts(page, [posts.walrus, posts.injection, posts.pytest]);
  });

  test("keeps a tag page for a tag without a tab", async ({ page }) => {
    await page.goto("/blog/tags/rust/");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rust");
    await expect(activeTab(page)).toHaveCount(0);
    await expectPosts(page, [posts.rust]);
  });
});

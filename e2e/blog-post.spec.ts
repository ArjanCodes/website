import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const path = "/blog/walrus-operator-tricks";

const sections = ["Read loops", "Reading chunks", "When to avoid it"];

const code = "while (chunk := stream.read(1024)):\n    process(chunk)";

const keepReading = [
  { slug: "dependency-injection-basics", title: "Dependency Injection Basics" },
  { slug: "rust-ownership-primer", title: "Rust Ownership Primer" },
  { slug: "pytest-fixtures-explained", title: "Pytest Fixtures Explained" },
];

type ClipboardWindow = Window & { copiedText?: string };

const postHeader = (page: Page) => page.getByRole("main").locator("header");
const onThisPage = (page: Page) =>
  page.getByRole("navigation", { name: "On this page" });
const keepReadingSection = (page: Page) =>
  page.getByRole("region", { name: "Keep reading" });

test.describe("the blog post page", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (text: string) => {
            (window as ClipboardWindow).copiedText = text;
          },
        },
      });
    });
    await page.goto(path);
  });

  test("shows the title and the meta line", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Walrus Operator Tricks",
    );
    await expect(postHeader(page)).toContainText("Mar 10, 2025");
    await expect(postHeader(page)).toContainText("1 min read");
    await expect(
      postHeader(page).getByRole("link", { name: "Python", exact: true }),
    ).toHaveAttribute("href", "/blog/tags/python/");
  });

  test("lists the sections and jumps to one", async ({ page, isMobile }) => {
    test.skip(isMobile, "The section list is hidden on narrow screens");

    await expect(onThisPage(page).getByRole("link")).toHaveText(sections);

    await onThisPage(page).getByRole("link", { name: sections[2] }).click();

    await expect(
      page.getByRole("heading", { level: 2, name: sections[2] }),
    ).toBeInViewport();
    await expect(page).toHaveURL(/#when-to-avoid-it$/);
  });

  test("shows the guide form once", async ({ page }) => {
    const form = page.locator("form#blog-post-guide-form");

    await expect(form).toHaveCount(1);
    await expect(
      form.getByRole("button", { name: "Send guide" }),
    ).toBeVisible();
  });

  test("links three recent posts and all articles", async ({ page }) => {
    const cards = keepReadingSection(page).locator("a:has(h3)");

    await expect(cards).toHaveCount(keepReading.length);
    await expect(cards.locator("h3")).toHaveText(
      keepReading.map(({ title }) => title),
    );
    for (const [index, { slug }] of keepReading.entries()) {
      await expect(cards.nth(index)).toHaveAttribute("href", `/blog/${slug}`);
    }
    await expect(
      keepReadingSection(page).getByRole("link", { name: "All articles" }),
    ).toHaveAttribute("href", "/blog/");
  });

  test("copies the code block", async ({ page, isMobile }) => {
    test.skip(isMobile, "The copy button is hidden on narrow screens");

    await page.getByTitle("Copy to clipboard").click();

    await expect
      .poll(() =>
        page.evaluate(() => (window as ClipboardWindow).copiedText?.trim()),
      )
      .toBe(code);
  });

  test("links back to the blog", async ({ page }) => {
    await expect(
      postHeader(page).getByRole("link", { name: "Blog", exact: true }),
    ).toHaveAttribute("href", "/blog/");
  });
});

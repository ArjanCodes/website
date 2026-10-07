import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const subscribeEndpoint =
  "https://europe-west1-arjancodes-gcp.cloudfunctions.net/gen2_subscribe_to_form";

type SubscribeBody = { form_id: string; email: string; source: string };

type LeadForm = {
  name: string;
  path: string;
  instanceId: string;
  formId: string;
  buttonLabel: string;
  thankYouPath: string;
};

const forms: LeadForm[] = [
  {
    name: "newsletter",
    path: "/newsletter",
    instanceId: "newsletter-page",
    formId: "2149464042",
    buttonLabel: "Subscribe",
    thankYouPath: "/newsletter/thank-you",
  },
  {
    name: "design guide",
    path: "/designguide",
    instanceId: "designguide-page",
    formId: "2147672016",
    buttonLabel: "Send guide",
    thankYouPath: "/designguide/thank-you",
  },
  {
    name: "retreat waitlist",
    path: "/retreat",
    instanceId: "retreat-waitlist",
    formId: "2149702928",
    buttonLabel: "Join the waitlist",
    thankYouPath: "/retreat/thank-you",
  },
];

const [newsletter] = forms;
const validEmail = "playwright-run@example.com";

const mockSubscribe = async (page: Page, status = 200) => {
  const requests: SubscribeBody[] = [];
  await page.route(subscribeEndpoint, async (route) => {
    requests.push(route.request().postDataJSON());
    await new Promise((resolve) => setTimeout(resolve, 300));
    await route.fulfill({
      status,
      json: { status },
      headers: { "access-control-allow-origin": "*" },
    });
  });
  return requests;
};

const formParts = (page: Page, form: LeadForm) => ({
  island: page.locator(`astro-island:has(#${form.instanceId}-form)`),
  email: page.locator(`#${form.instanceId}-email`),
  honeypot: page.locator(`#${form.instanceId}-website`),
  button: page
    .locator(`#${form.instanceId}-form`)
    .getByRole("button", { name: form.buttonLabel }),
});

const openForm = async (page: Page, form: LeadForm, query = "") => {
  await page.clock.install();
  await page.goto(`${form.path}${query}`);
  const parts = formParts(page, form);
  await parts.island.scrollIntoViewIfNeeded();
  await expect(parts.island).not.toHaveAttribute("ssr");
  return parts;
};

const actLikeAPerson = async (page: Page) => {
  for (let step = 1; step <= 8; step++) {
    await page.mouse.move(20 + step * 15, 40 + step * 10);
  }
  await page.clock.runFor(3000);
};

const typeEmail = async (page: Page, form: LeadForm, email: string) => {
  const { email: input } = formParts(page, form);
  await input.click();
  await input.pressSequentially(email);
};

const submitValidEmail = async (page: Page, form: LeadForm) => {
  await typeEmail(page, form, validEmail);
  await actLikeAPerson(page);
  await formParts(page, form).button.click();
};

for (const form of forms) {
  test.describe(`the ${form.name} form`, () => {
    test("an invalid email shows the validation message and sends no request", async ({
      page,
    }) => {
      const requests = await mockSubscribe(page);
      const { button } = await openForm(page, form);
      await typeEmail(page, form, "not-an-email");
      await page.keyboard.press("Tab");
      await expect(
        page
          .locator(`#${form.instanceId}-form`)
          .getByText("Please enter a valid email address"),
      ).toBeVisible();
      await actLikeAPerson(page);
      if (await button.isEnabled()) await button.click();
      await expect(button).not.toHaveAttribute("aria-busy", "true");
      expect(requests).toEqual([]);
    });

    test("a valid submit sends the form id and email and opens the thank-you page", async ({
      page,
    }) => {
      const requests = await mockSubscribe(page);
      const { button } = await openForm(page, form);
      await submitValidEmail(page, form);
      await expect(button).toHaveAttribute("aria-busy", "true");
      await expect(button.locator("svg.animate-spin")).toBeVisible();
      await page.waitForURL(`**${form.thankYouPath}`);
      expect(requests).toEqual([
        { form_id: form.formId, email: validEmail, source: "" },
      ]);
    });
  });
}

test.describe("the newsletter form edge cases", () => {
  test("a utm_source query parameter is sent as source", async ({ page }) => {
    const requests = await mockSubscribe(page);
    await openForm(page, newsletter, "?utm_source=playwright");
    await submitValidEmail(page, newsletter);
    await page.waitForURL(`**${newsletter.thankYouPath}`);
    expect(requests).toHaveLength(1);
    expect(requests[0].source).toBe("playwright");
  });

  test("a 400 response shows the invalid email toast", async ({ page }) => {
    await mockSubscribe(page, 400);
    await openForm(page, newsletter);
    await submitValidEmail(page, newsletter);
    await expect(page.locator(".toastify")).toContainText(
      "Invalid email. Please try again with a different email address.",
    );
  });

  test("a 500 response shows the technical difficulties toast", async ({
    page,
  }) => {
    await mockSubscribe(page, 500);
    await openForm(page, newsletter);
    await submitValidEmail(page, newsletter);
    await expect(page.locator(".toastify")).toContainText(
      "We're experiencing technical difficulties. Please try again later.",
    );
  });

  test("a filled honeypot field sends no request", async ({ page }) => {
    const requests = await mockSubscribe(page);
    const { honeypot, button } = await openForm(page, newsletter);
    await honeypot.evaluate((input: HTMLInputElement) => {
      input.value = "https://spam.example.com";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await typeEmail(page, newsletter, validEmail);
    await actLikeAPerson(page);
    if (await button.isEnabled()) await button.click();
    await expect(button).not.toHaveAttribute("aria-busy", "true");
    await expect(page).toHaveURL(new RegExp(`${newsletter.path}$`));
    expect(requests).toEqual([]);
  });
});

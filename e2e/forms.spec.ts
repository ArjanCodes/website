import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const subscribeEndpoint =
  "https://europe-west1-arjancodes-gcp.cloudfunctions.net/gen2_subscribe_to_form";

type SubscribeBody = { form_id: string; email: string; source: string };

type EmailForm = {
  name: string;
  path: string;
  instanceId: string;
  buttonLabel: string;
};

type LeadForm = EmailForm & { formId: string; thankYouPath: string };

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
    name: "coding agent guide",
    path: "/agentguide",
    instanceId: "agentguide-page",
    formId: "2149805878",
    buttonLabel: "Send guide",
    thankYouPath: "/agentguide/thank-you",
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

const footer: EmailForm = {
  name: "footer newsletter",
  path: "/",
  instanceId: "footer",
  buttonLabel: "Subscribe",
};

const [newsletter] = forms;
const validEmail = "playwright-run@example.com";

// The service answers with a plain-text message, such as "Invalid email.".
const mockSubscribe = async (page: Page, status = 200, body = "") => {
  const requests: SubscribeBody[] = [];
  await page.route(subscribeEndpoint, async (route) => {
    requests.push(route.request().postDataJSON());
    await new Promise((resolve) => setTimeout(resolve, 300));
    await route.fulfill({
      status,
      body,
      contentType: "text/plain",
      headers: { "access-control-allow-origin": "*" },
    });
  });
  return requests;
};

const formElementId = (form: EmailForm) =>
  form === footer ? "footer-newsletter-form" : `${form.instanceId}-form`;

const formParts = (page: Page, form: EmailForm) => ({
  form: page.locator(`#${formElementId(form)}`),
  island: page.locator(`astro-island:has(#${formElementId(form)})`),
  email: page.locator(`#${form.instanceId}-email`),
  honeypot: page.locator(`#${form.instanceId}-website`),
  error: page.locator(`#${form.instanceId}-email-error`),
  button: page
    .locator(`#${formElementId(form)}`)
    .getByRole("button", { name: form.buttonLabel }),
});

const openForm = async (page: Page, form: EmailForm, query = "") => {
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

const typeEmail = async (page: Page, form: EmailForm, email: string) => {
  const { email: input } = formParts(page, form);
  await input.click();
  await input.pressSequentially(email);
};

const submitValidEmail = async (page: Page, form: EmailForm) => {
  await typeEmail(page, form, validEmail);
  await actLikeAPerson(page);
  await formParts(page, form).button.click();
};

const errorText = "Enter a valid email address.";

for (const form of [...forms, footer]) {
  test.describe(`the ${form.name} form validation`, () => {
    test("turns off browser validation", async ({ page }) => {
      const parts = await openForm(page, form);
      await expect(parts.form).toHaveAttribute("novalidate");
      await expect(parts.email).not.toHaveAttribute("required");
      await expect(parts.email).toHaveAttribute("type", "email");
    });

    test("leaving the empty field shows no error", async ({ page }) => {
      const parts = await openForm(page, form);
      await parts.email.click();
      await page.keyboard.press("Tab");
      await expect(parts.error).toBeHidden();
      await expect(parts.email).not.toHaveAttribute("aria-invalid");
      await expect(parts.button).toBeEnabled();
    });

    test("leaving the field with an invalid email shows the error", async ({
      page,
    }) => {
      const parts = await openForm(page, form);
      await typeEmail(page, form, "not-an-email");
      await page.keyboard.press("Tab");
      await expect(parts.error).toHaveText(errorText);
      await expect(parts.email).toHaveAttribute("aria-invalid", "true");
      await expect(parts.email).toHaveAttribute(
        "aria-describedby",
        `${form.instanceId}-email-error`,
      );
      await expect(parts.button).toBeEnabled();
    });

    test("submitting an empty field shows the error, focuses the field and sends no request", async ({
      page,
    }) => {
      const requests = await mockSubscribe(page);
      const parts = await openForm(page, form);
      await actLikeAPerson(page);
      await parts.button.click();
      await expect(parts.error).toHaveText(errorText);
      await expect(parts.email).toBeFocused();
      await expect(parts.button).not.toHaveAttribute("aria-busy", "true");
      expect(requests).toEqual([]);
    });

    test("submitting an invalid email shows the error and sends no request", async ({
      page,
    }) => {
      const requests = await mockSubscribe(page);
      const parts = await openForm(page, form);
      await typeEmail(page, form, "not-an-email");
      await actLikeAPerson(page);
      await parts.button.click();
      await expect(parts.error).toHaveText(errorText);
      await expect(parts.email).toBeFocused();
      expect(requests).toEqual([]);
    });

    test("the error clears while typing a valid email", async ({ page }) => {
      const parts = await openForm(page, form);
      await typeEmail(page, form, "not-an-email");
      await page.keyboard.press("Tab");
      await expect(parts.error).toBeVisible();
      await parts.email.click();
      await parts.email.press("ControlOrMeta+a");
      await parts.email.pressSequentially(validEmail);
      await expect(parts.email).toBeFocused();
      await expect(parts.error).toBeHidden();
      await expect(parts.email).not.toHaveAttribute("aria-invalid");
    });

    test("pressing Enter with a valid email sends the request", async ({
      page,
    }) => {
      const requests = await mockSubscribe(page);
      const parts = await openForm(page, form);
      await typeEmail(page, form, validEmail);
      await actLikeAPerson(page);
      await parts.email.press("Enter");
      await expect.poll(() => requests.length).toBe(1);
      expect(requests[0].email).toBe(validEmail);
    });
  });
}

for (const form of forms) {
  test.describe(`the ${form.name} form`, () => {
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

  test("a 400 for a rejected email shows the invalid email toast", async ({
    page,
  }) => {
    await mockSubscribe(page, 400, "Invalid email.");
    await openForm(page, newsletter);
    await submitValidEmail(page, newsletter);
    await expect(page.locator(".toastify")).toContainText(
      "Invalid email. Please try again with a different email address.",
    );
  });

  for (const body of ["Invalid form.", "Invalid payload."]) {
    test(`a 400 with "${body}" shows the generic error toast`, async ({
      page,
    }) => {
      await mockSubscribe(page, 400, body);
      await openForm(page, newsletter);
      await submitValidEmail(page, newsletter);
      await expect(page.locator(".toastify")).toContainText(
        "Something went wrong. Please try again.",
      );
    });
  }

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
    await button.click();
    await expect(button).not.toHaveAttribute("aria-busy", "true");
    await expect(page).toHaveURL(new RegExp(`${newsletter.path}$`));
    expect(requests).toEqual([]);
  });
});

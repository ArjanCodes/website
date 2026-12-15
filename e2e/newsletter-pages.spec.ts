import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// The newsletter pages against a mocked newsletter API and a stand-in for
// Cloudflare Turnstile. The build uses the production API's address.
const api = "https://newsletter.arjancodes.com";
const token = "aGVsbG8.c2lnbmVk";

type Call = {
  method: string;
  path: string;
  url: string;
  body: unknown;
  linkToken?: string;
};
type Reply = { status: number; json?: unknown };
type Handler = (call: Call) => Reply;

// Answers the API's requests with `handler`, and records them.
const mockApi = async (page: Page, handler: Handler) => {
  const calls: Call[] = [];
  await page.route(`${api}/**`, async (route, request) => {
    const cors = {
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "Content-Type, Link-Token",
      "access-control-allow-methods": "GET, POST, PUT",
    };
    if (request.method() === "OPTIONS") {
      return route.fulfill({ status: 204, headers: cors });
    }
    const url = new URL(request.url());
    const call: Call = {
      method: request.method(),
      path: url.pathname,
      url: request.url(),
      body: request.postData() ? request.postDataJSON() : undefined,
      linkToken: (await request.headerValue("link-token")) ?? undefined,
    };
    calls.push(call);
    const reply = handler(call);
    await route.fulfill({
      status: reply.status,
      headers: cors,
      ...(reply.json === undefined ? { body: "" } : { json: reply.json }),
    });
  });
  return calls;
};

const refusal = (status: number, error: string): Reply => ({
  status,
  json: { error, message: error },
});

// A Turnstile that answers at once, and counts its resets.
const mockTurnstile = (page: Page) =>
  page.route("https://challenges.cloudflare.com/**", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      headers: { "access-control-allow-origin": "*" },
      body: `window.turnstileResets = 0;
window.turnstile = {
  render(container, options) {
    container.textContent = "Turnstile (" + options.sitekey + ")";
    options.callback("turnstile-answer");
    return "widget";
  },
  reset() { window.turnstileResets++; },
};`,
    }),
  );

const consent = "I agree to get the newsletter. Unsubscribe at any time.";

test.describe("the signup page", () => {
  const openSignup = async (page: Page, handler: Handler) => {
    await mockTurnstile(page);
    const calls = await mockApi(page, (call) =>
      call.method === "GET"
        ? { status: 200, json: { slug: "friday-loop", consent_text: consent } }
        : handler(call),
    );
    await page.goto("/newsletter/subscribe?form=friday-loop");
    await expect(page.getByText(consent)).toBeVisible();
    await expect(page.getByText("Turnstile (")).toBeVisible();
    return calls;
  };
  const email = (page: Page) => page.locator("#newsletter-email");
  const signUp = (page: Page) =>
    page
      .locator("[data-signup]")
      .getByRole("button", { name: "Sign up" })
      .click();

  test("is not indexed", async ({ page }) => {
    await page.goto("/newsletter/subscribe");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, nofollow",
    );
  });

  test("signs up and says to check the inbox", async ({ page }) => {
    const calls = await openSignup(page, () => ({ status: 202 }));
    await expect(page.locator("#newsletter-website")).toBeHidden();
    await email(page).fill("someone@simulator.amazonses.com");
    await signUp(page);
    await expect(
      page.getByRole("heading", { name: "Check your inbox" }),
    ).toBeVisible();
    expect(calls.map(({ method, path }) => `${method} ${path}`)).toEqual([
      "GET /public/forms/friday-loop",
      "POST /public/subscribe/friday-loop",
    ]);
    expect(calls[1].body).toEqual({
      email: "someone@simulator.amazonses.com",
      turnstile_token: "turnstile-answer",
    });
  });

  test("checks the email address before sending", async ({ page }) => {
    const calls = await openSignup(page, () => ({ status: 202 }));
    await email(page).fill("not-an-email");
    await signUp(page);
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(email(page)).toHaveAttribute("aria-invalid", "true");
    expect(calls).toHaveLength(1);
  });

  test("a failed bot check gets a new Turnstile answer", async ({ page }) => {
    await openSignup(page, () => refusal(400, "not_human"));
    await email(page).fill("someone@simulator.amazonses.com");
    await signUp(page);
    await expect(page.getByRole("alert")).toHaveText(
      "The check against bots failed. Please try again.",
    );
    expect(await page.evaluate("window.turnstileResets")).toBe(1);
  });

  test("shows the form before its consent text arrives", async ({ page }) => {
    await mockTurnstile(page);
    let answer = () => {};
    const answered = new Promise<void>((resolve) => {
      answer = resolve;
    });
    const calls = await mockApi(page, () => ({ status: 202 }));
    await page.route(`${api}/public/forms/**`, async (route) => {
      await answered;
      await route.fulfill({
        json: { slug: "friday-loop", consent_text: consent },
        headers: { "access-control-allow-origin": "*" },
      });
    });
    await page.goto("/newsletter/subscribe?form=friday-loop");
    await email(page).fill("someone@simulator.amazonses.com");
    await expect(page.getByText("Turnstile (")).toBeVisible();
    await signUp(page);
    await expect(page.getByRole("alert")).toHaveText(
      "Wait a moment for the form to finish loading, then sign up again.",
    );
    expect(calls).toEqual([]);

    answer();
    await expect(page.getByText(consent)).toBeVisible();
    await signUp(page);
    await expect(
      page.getByRole("heading", { name: "Check your inbox" }),
    ).toBeVisible();
  });

  test("an unknown form says so", async ({ page }) => {
    await mockTurnstile(page);
    await mockApi(page, () => refusal(404, "not_found"));
    await page.goto("/newsletter/subscribe?form=nope");
    await expect(
      page.getByRole("heading", { name: "This form doesn't exist" }),
    ).toBeVisible();
  });

  test("no form at all says so, without asking the API", async ({ page }) => {
    const calls = await mockApi(page, () => ({ status: 500 }));
    await page.goto("/newsletter/subscribe");
    await expect(
      page.getByRole("heading", { name: "This form doesn't exist" }),
    ).toBeVisible();
    expect(calls).toEqual([]);
  });
});

const linkPages = ["confirm", "unsubscribe", "preferences"] as const;

for (const name of linkPages) {
  test.describe(`the ${name} page`, () => {
    test("is not indexed and sends no referrer", async ({ page }) => {
      await mockApi(page, () => refusal(400, "invalid_link"));
      await page.goto(`/newsletter/${name}#${token}`);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex, nofollow",
      );
      await expect(page.locator('meta[name="referrer"]')).toHaveAttribute(
        "content",
        "no-referrer",
      );
    });

    test("without a token says the link isn't valid", async ({ page }) => {
      const calls = await mockApi(page, () => ({ status: 500 }));
      await page.goto(`/newsletter/${name}`);
      await expect(
        page.getByRole("heading", { name: "This link isn't valid any more" }),
      ).toBeVisible();
      expect(calls).toEqual([]);
    });
  });
}

test.describe("the confirm page", () => {
  test("confirms only when the button is clicked", async ({ page }) => {
    const calls = await mockApi(page, () => ({
      status: 200,
      json: { form: "friday-loop", categories: ["newsletter"] },
    }));
    await page.goto(`/newsletter/confirm#${token}`);
    const button = page.getByRole("button", { name: "Confirm my email" });
    await expect(button).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(calls).toEqual([]);

    await button.click();
    await expect(
      page.getByRole("heading", { name: "You're in!" }),
    ).toBeFocused();
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({
      method: "POST",
      path: "/public/confirm",
      body: { token },
    });
    expect(calls[0].url).not.toContain(token);
  });

  test("an expired or used link says so", async ({ page }) => {
    await mockApi(page, () => refusal(400, "invalid_link"));
    await page.goto(`/newsletter/confirm#${token}`);
    await page.getByRole("button", { name: "Confirm my email" }).click();
    await expect(
      page.getByRole("heading", { name: "This link isn't valid any more" }),
    ).toBeVisible();
  });

  test("a suppressed address says so", async ({ page }) => {
    await mockApi(page, () => refusal(409, "suppressed"));
    await page.goto(`/newsletter/confirm#${token}`);
    await page.getByRole("button", { name: "Confirm my email" }).click();
    await expect(
      page.getByRole("heading", { name: "I can't send email to this address" }),
    ).toBeVisible();
  });

  test("a server error lets the visitor try again", async ({ page }) => {
    await mockApi(page, () => ({ status: 502 }));
    await page.goto(`/newsletter/confirm#${token}`);
    const button = page.getByRole("button", { name: "Confirm my email" });
    await button.click();
    await expect(page.getByRole("alert")).toHaveText(
      "Something went wrong. Please try again.",
    );
    await expect(button).toBeEnabled();
  });
});

test.describe("the unsubscribe page", () => {
  test("unsubscribes on a click and names the category", async ({ page }) => {
    const calls = await mockApi(page, () => ({
      status: 200,
      json: { category: { slug: "newsletter", name: "The Friday Loop" } },
    }));
    await page.goto(`/newsletter/unsubscribe#${token}`);
    const button = page.getByRole("button", { name: "Unsubscribe" });
    await expect(button).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(calls).toEqual([]);

    await button.click();
    await expect(
      page.getByRole("heading", { name: "You're unsubscribed" }),
    ).toBeVisible();
    await expect(
      page.getByRole("main").getByText("The Friday Loop"),
    ).toBeVisible();
    expect(calls).toEqual([
      expect.objectContaining({
        method: "POST",
        path: "/public/unsubscribe",
        body: { token },
      }),
    ]);
  });

  test("an invalid link says so", async ({ page }) => {
    await mockApi(page, () => refusal(400, "invalid_link"));
    await page.goto(`/newsletter/unsubscribe#${token}`);
    await page.getByRole("button", { name: "Unsubscribe" }).click();
    await expect(
      page.getByRole("heading", { name: "This link isn't valid any more" }),
    ).toBeVisible();
  });
});

test.describe("the preferences page", () => {
  const categories = [
    {
      slug: "newsletter",
      name: "The Friday Loop",
      description: "Python and coding news, every Friday.",
      subscribed: true,
    },
    {
      slug: "courses",
      name: "Courses",
      description: "When a new course comes out.",
      subscribed: false,
    },
  ];
  const preferences = (chosen: string[]) => ({
    email: "someone@simulator.amazonses.com",
    categories: categories.map((category) => ({
      ...category,
      subscribed: chosen.includes(category.slug),
    })),
  });

  const openPreferences = async (page: Page, onWrite?: Handler) => {
    const calls = await mockApi(page, (call) => {
      if (call.method === "GET") {
        return { status: 200, json: preferences(["newsletter"]) };
      }
      if (onWrite) return onWrite(call);
      if (call.method === "PUT") {
        const { categories } = call.body as { categories: string[] };
        return { status: 200, json: preferences(categories) };
      }
      return { status: 204 };
    });
    await page.goto(`/newsletter/preferences#${token}`);
    await expect(
      page.getByRole("heading", { name: "Your email preferences" }),
    ).toBeVisible();
    return calls;
  };

  test("reads the preferences with the token in a header", async ({ page }) => {
    const calls = await openPreferences(page);
    await expect(
      page.getByText("someone@simulator.amazonses.com"),
    ).toBeVisible();
    await expect(page.getByLabel(/The Friday Loop/)).toBeChecked();
    await expect(page.getByLabel(/Courses/)).not.toBeChecked();
    await expect(page.getByText("When a new course comes out.")).toBeVisible();
    expect(calls).toEqual([
      expect.objectContaining({
        method: "GET",
        path: "/public/preferences",
        linkToken: token,
      }),
    ]);
    expect(calls[0].url).not.toContain(token);
  });

  test("saves the ticked categories", async ({ page }) => {
    const calls = await openPreferences(page);
    await page.getByLabel(/Courses/).check();
    await page.getByRole("button", { name: "Save preferences" }).click();
    await expect(page.getByRole("status")).toHaveText(
      "Saved. You'll get the emails you ticked.",
    );
    expect(calls[1]).toMatchObject({
      method: "PUT",
      linkToken: token,
      body: { categories: ["newsletter", "courses"] },
    });
  });

  test("unsubscribes from everything", async ({ page }) => {
    const calls = await openPreferences(page);
    await page
      .getByRole("button", { name: "Unsubscribe from everything" })
      .click();
    await expect(page.getByRole("status")).toHaveText(
      "You're unsubscribed from everything.",
    );
    await expect(page.getByLabel(/The Friday Loop/)).not.toBeChecked();
    expect(calls[1]).toMatchObject({ method: "PUT", body: { categories: [] } });
  });

  test("a suppressed address can't subscribe again", async ({ page }) => {
    await openPreferences(page, () => refusal(409, "suppressed"));
    await page.getByLabel(/Courses/).check();
    await page.getByRole("button", { name: "Save preferences" }).click();
    await expect(page.getByRole("alert")).toContainText(
      "bounced or was reported as spam",
    );
  });

  test("deletes the data only after confirming", async ({ page }) => {
    const calls = await openPreferences(page);
    await page.getByRole("button", { name: "Delete my data" }).click();
    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(
      page.getByRole("button", { name: "Yes, delete my data" }),
    ).toBeHidden();
    expect(calls).toHaveLength(1);

    await page.getByRole("button", { name: "Delete my data" }).click();
    await page.getByRole("button", { name: "Yes, delete my data" }).click();
    await expect(
      page.getByRole("heading", { name: "Your data is deleted" }),
    ).toBeVisible();
    expect(calls[1]).toMatchObject({
      method: "POST",
      path: "/public/erase",
      body: { token },
    });
  });

  test("an invalid link says so", async ({ page }) => {
    await mockApi(page, () => refusal(400, "invalid_link"));
    await page.goto(`/newsletter/preferences#${token}`);
    await expect(
      page.getByRole("heading", { name: "This link isn't valid any more" }),
    ).toBeVisible();
  });
});

test("the site doesn't link to the new newsletter pages", async ({ page }) => {
  for (const path of ["/", "/newsletter"]) {
    await page.goto(path);
    await expect(
      page.locator(
        'a[href*="/newsletter/subscribe"], a[href*="/newsletter/confirm"], a[href*="/newsletter/unsubscribe"], a[href*="/newsletter/preferences"]',
      ),
    ).toHaveCount(0);
  }
});

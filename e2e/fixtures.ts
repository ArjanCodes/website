import { test as base, expect, type Route } from "@playwright/test";

export type Location = { country_code: string };

export type CurrencyRates = { date: string; eur: Record<string, number> };

export const defaultLocation: Location = { country_code: "NL" };

export const defaultCurrencyRates: CurrencyRates = {
  date: "2026-01-01",
  eur: {
    usd: 1.1,
    gbp: 0.85,
    try: 40,
    cad: 1.5,
    aud: 1.7,
    chf: 0.95,
    sek: 11,
    nok: 11.5,
    dkk: 7.45,
    pln: 4.3,
    inr: 95,
    brl: 6.2,
    jpy: 170,
    eur: 1,
  },
};

export const outOfScopeHosts = [
  "googletagmanager.com",
  "google-analytics.com",
  "youtube.com",
  "youtube-nocookie.com",
  "ytimg.com",
  "latestvid.arjan.codes",
] as const;

const localProtocols = new Set(["blob:", "data:"]);
const localHosts = new Set(["localhost", "127.0.0.1"]);
const locationHosts = new Set(["ipapi.co"]);
const currencyHosts = new Set([
  "cdn.jsdelivr.net",
  "latest.currency-api.pages.dev",
]);

const isOutOfScope = (hostname: string) =>
  outOfScopeHosts.some(
    (host) => hostname === host || hostname.endsWith(`.${host}`),
  );

type Options = {
  location: Location;
  currencyRates: CurrencyRates;
  cookieBannerAccepted: boolean;
};

export const test = base.extend<Options>({
  location: [defaultLocation, { option: true }],
  currencyRates: [defaultCurrencyRates, { option: true }],
  cookieBannerAccepted: [true, { option: true }],
  context: async (
    { context, baseURL, location, currencyRates, cookieBannerAccepted },
    use,
  ) => {
    if (cookieBannerAccepted) {
      await context.addCookies([
        { name: "cookiebanner-accepted", value: "true", url: baseURL },
      ]);
    }

    const unmocked: string[] = [];
    const fulfillJson = (route: Route, body: unknown) =>
      route.fulfill({
        json: body,
        headers: { "access-control-allow-origin": "*" },
      });

    await context.route("**/*", (route, request) => {
      const { protocol, hostname } = new URL(request.url());
      if (localProtocols.has(protocol) || localHosts.has(hostname)) {
        return route.continue();
      }
      if (locationHosts.has(hostname)) return fulfillJson(route, location);
      if (currencyHosts.has(hostname)) return fulfillJson(route, currencyRates);
      if (isOutOfScope(hostname)) return route.abort();
      unmocked.push(request.url());
      return route.abort();
    });

    await use(context);

    expect(
      unmocked,
      `The test made external requests with no mock:\n${unmocked.join("\n")}`,
    ).toEqual([]);
  },
});

export { expect };

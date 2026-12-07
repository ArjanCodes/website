import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  currenciesWithDollarSign,
  currencyLookup,
  localeLookup,
} from "./consts.ts";

// A typo here ("bds", "hk") silently drops the estimated local price.
const isoCurrencies = new Set(
  Intl.supportedValuesOf("currency").map((code) => code.toLowerCase()),
);

describe("the country lookups", () => {
  test("map every country to an ISO 4217 currency", () => {
    for (const [country, currency] of currencyLookup) {
      assert.ok(isoCurrencies.has(currency), `${country}: ${currency}`);
    }
  });

  test("give every dollar-sign override an ISO 4217 currency", () => {
    for (const currency of currenciesWithDollarSign.keys()) {
      assert.ok(isoCurrencies.has(currency), currency);
    }
  });

  test("cover the same countries for currency and locale", () => {
    assert.deepEqual(
      [...currencyLookup.keys()].sort(),
      [...localeLookup.keys()].sort(),
    );
  });
});

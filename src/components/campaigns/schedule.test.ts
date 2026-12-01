import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { activeCampaign } from "./active.ts";
import { scheduleCampaigns } from "./schedule.ts";

const regular = new Map([["yearly", 500]]);
const before = new Date("2000-01-01T00:00:00Z");

const entry = (
  id: string,
  data: { start?: string; end?: string; [key: string]: unknown } = {},
) => ({
  id,
  data: {
    banner: "Sale",
    cta: "Buy",
    href: "/mastery",
    countdown: false,
    confetti: false,
    salePrices: {},
    ...data,
  },
});

const schedule = (entries: ReturnType<typeof entry>[], now = before) =>
  scheduleCampaigns(entries, regular, now);

describe("start and end times", () => {
  test("starts at 09:00 Amsterdam time in winter (CET)", () => {
    const [campaign] = schedule([entry("a", { start: "2026-01-15" })]);
    assert.equal(campaign.startsAt, "2026-01-15T08:00:00.000Z");
  });

  test("starts at 09:00 Amsterdam time in summer (CEST)", () => {
    const [campaign] = schedule([entry("a", { start: "2026-07-15" })]);
    assert.equal(campaign.startsAt, "2026-07-15T07:00:00.000Z");
  });

  test("ends at midnight Pacific time after the end date (PST)", () => {
    const [campaign] = schedule([entry("a", { end: "2026-01-15" })]);
    assert.equal(campaign.endsAt, "2026-01-16T08:00:00.000Z");
  });

  test("ends at midnight Pacific time after the end date (PDT)", () => {
    const [campaign] = schedule([entry("a", { end: "2026-07-15" })]);
    assert.equal(campaign.endsAt, "2026-07-16T07:00:00.000Z");
  });

  test("ends at the end of the month and year", () => {
    const [campaign] = schedule([entry("a", { end: "2026-12-31" })]);
    assert.equal(campaign.endsAt, "2027-01-01T08:00:00.000Z");
  });

  test("a one-day campaign is valid", () => {
    const [campaign] = schedule([
      entry("a", { start: "2026-07-15", end: "2026-07-15" }),
    ]);
    assert.ok(campaign);
  });

  test("rejects an end before the start", () => {
    assert.throws(
      () => schedule([entry("a", { start: "2026-07-15", end: "2026-07-14" })]),
      /"a" must end after it starts/,
    );
  });

  test("rejects a countdown without an end date", () => {
    assert.throws(
      () => schedule([entry("a", { start: "2026-07-15", countdown: true })]),
      /"a" shows a countdown but has no end date/,
    );
  });

  test("drops campaigns that have ended", () => {
    const campaigns = schedule(
      [entry("a", { start: "2026-07-01", end: "2026-07-15" })],
      new Date("2026-07-16T07:00:00Z"),
    );
    assert.deepEqual(campaigns, []);
  });

  test("keeps a campaign until its last moment", () => {
    const campaigns = schedule(
      [entry("a", { start: "2026-07-01", end: "2026-07-15" })],
      new Date("2026-07-16T06:59:59Z"),
    );
    assert.equal(campaigns.length, 1);
  });

  test("is active only between its start and end", () => {
    const campaigns = schedule([
      entry("a", { start: "2026-07-01", end: "2026-07-15" }),
    ]);
    const at = (iso: string) => activeCampaign(campaigns, new Date(iso))?.id;
    assert.equal(at("2026-07-01T06:59:59Z"), undefined);
    assert.equal(at("2026-07-01T07:00:00Z"), "a");
    assert.equal(at("2026-07-16T06:59:59Z"), "a");
    assert.equal(at("2026-07-16T07:00:00Z"), undefined);
  });
});

describe("several campaigns", () => {
  test("returns back-to-back campaigns sorted by start", () => {
    const campaigns = schedule([
      entry("b", { start: "2026-08-01", end: "2026-08-10" }),
      entry("a", { start: "2026-07-01", end: "2026-07-31" }),
    ]);
    assert.deepEqual(
      campaigns.map((campaign) => campaign.id),
      ["a", "b"],
    );
  });

  test("rejects overlapping campaigns", () => {
    assert.throws(
      () =>
        schedule([
          entry("a", { start: "2026-07-01", end: "2026-07-31" }),
          entry("b", { start: "2026-07-31", end: "2026-08-10" }),
        ]),
      /"a" overlaps with campaign "b"/,
    );
  });

  test("rejects a campaign without dates next to another", () => {
    assert.throws(
      () =>
        schedule([
          entry("a", { start: "2026-07-01", end: "2026-07-31" }),
          entry("b", { start: "2026-08-01" }),
        ]),
      /"b" has no start or end date, so it must be the only campaign/,
    );
  });

  test("a single campaign without dates is always active", () => {
    const campaigns = schedule([entry("a")]);
    assert.equal(activeCampaign(campaigns, new Date())?.id, "a");
  });
});

describe("sale prices", () => {
  test("accepts a sale price below the regular price", () => {
    const [campaign] = schedule([entry("a", { salePrices: { yearly: 400 } })]);
    assert.deepEqual(campaign.salePrices, { yearly: 400 });
  });

  test("rejects an unknown pricing id", () => {
    assert.throws(
      () => schedule([entry("a", { salePrices: { lifetime: 400 } })]),
      /"a" has a sale price for unknown pricing id "lifetime"/,
    );
  });

  test("rejects a sale price equal to the regular price", () => {
    assert.throws(
      () => schedule([entry("a", { salePrices: { yearly: 500 } })]),
      /must be lower than the regular EUR price 500/,
    );
  });

  test("rejects a sale price above the regular price", () => {
    assert.throws(
      () => schedule([entry("a", { salePrices: { yearly: 600 } })]),
      /must be lower than the regular EUR price 500/,
    );
  });
});

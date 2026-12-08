import assert from "node:assert/strict";
import { test } from "node:test";
import { pagePath } from "./page-path.ts";

const path = (pathname: string) =>
  pagePath(new URL(pathname, "https://www.arjancodes.com"));

test("drops the .html extension of a built page", () => {
  assert.equal(path("/mastery.html"), "/mastery");
  assert.equal(path("/agentguide/thank-you.html"), "/agentguide/thank-you");
});

test("keeps the home page at /", () => {
  assert.equal(path("/index.html"), "/");
  assert.equal(path("/"), "/");
});

test("drops a trailing slash", () => {
  assert.equal(path("/mastery/"), "/mastery");
  assert.equal(path("/mastery"), "/mastery");
});

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// public/_headers, as Cloudflare Pages reads it: a path, then its headers
// indented below it, with # comments.
const blocks = new Map<string, Map<string, string>>();
let current: Map<string, string> | undefined;
for (const line of readFileSync(
  new URL("../public/_headers", import.meta.url),
  "utf8",
).split("\n")) {
  if (!line.trim() || line.startsWith("#")) continue;
  if (/^\s/.test(line)) {
    const [name, ...value] = line.trim().split(":");
    current?.set(name.toLowerCase(), value.join(":").trim());
  } else {
    assert.ok(!blocks.has(line), `${line} has two blocks`);
    current = new Map();
    blocks.set(line, current);
  }
}

test("caches the hashed build files in /_astro/ for a year", () => {
  const cacheControl = blocks.get("/_astro/*")?.get("cache-control") ?? "";
  assert.match(cacheControl, /\bmax-age=31536000\b/);
  assert.match(cacheControl, /\bimmutable\b/);
});

test("lets pages and unhashed files revalidate", () => {
  for (const [path, headers] of blocks) {
    if (path !== "/_astro/*") {
      assert.ok(!headers.has("cache-control"), `${path} sets Cache-Control`);
    }
  }
});

test("sends the security headers to every path", () => {
  const all = blocks.get("/*");
  assert.ok(all, "no /* block");
  assert.ok(all.has("strict-transport-security"));
  assert.ok(all.has("x-content-type-options"));
});

test("sends no referrer from the newsletter pages an email links to", () => {
  for (const page of ["confirm", "unsubscribe", "preferences"]) {
    assert.equal(
      blocks.get(`/newsletter/${page}`)?.get("referrer-policy"),
      "no-referrer",
      `/newsletter/${page}`,
    );
  }
});

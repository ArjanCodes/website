import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { describe, test } from "node:test";
import { contentSecurityPolicy, inlineScriptHashes } from "./csp.mjs";

const hash = (body: string) =>
  `'sha256-${createHash("sha256").update(body).digest("base64")}'`;

describe("inlineScriptHashes", () => {
  test("hashes every inline script the browser could run", () => {
    const html = [
      "<script>a()</script>",
      '<script type="module">b()</script>',
      '<script type="text/partytown">c()</script>',
    ].join("");
    assert.deepEqual(inlineScriptHashes(html), [
      hash("a()"),
      hash("b()"),
      hash("c()"),
    ]);
  });

  test("leaves out external scripts and JSON data", () => {
    const html = [
      '<script type="module" src="/_astro/page.js"></script>',
      '<script type="application/ld+json">{"@type":"WebPage"}</script>',
    ].join("");
    assert.deepEqual(inlineScriptHashes(html), []);
  });
});

describe("contentSecurityPolicy", () => {
  const directive = (name: string) =>
    contentSecurityPolicy([hash("a()")])
      .split("; ")
      .find((d) => d.startsWith(`${name} `));

  test("allows inline scripts only by hash", () => {
    assert.match(directive("script-src") ?? "", /^script-src 'self' 'sha256-/);
    assert.doesNotMatch(directive("script-src") ?? "", /unsafe/);
  });

  test("keeps the site out of other sites' frames", () => {
    assert.equal(directive("frame-ancestors"), "frame-ancestors 'none'");
  });
});

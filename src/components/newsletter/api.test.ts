import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { ApiError, newsletterApi, readToken } from "./api.ts";

const base = "https://newsletter.example.test";
const token = "abc.def-ghi_jkl";
const realFetch = globalThis.fetch;

type Call = { url: string; init: RequestInit };

const answer = (status: number, body?: unknown) => {
  const calls: Call[] = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init: init ?? {} });
    return new Response(body === undefined ? null : JSON.stringify(body), {
      status,
    });
  };
  return calls;
};

afterEach(() => {
  globalThis.fetch = realFetch;
});

test("reads the token after the #", () => {
  assert.equal(readToken(`#${token}`), token);
  assert.equal(readToken(""), undefined);
  assert.equal(readToken("#"), undefined);
  assert.equal(readToken(`#${"x".repeat(201)}`), undefined);
});

test("sends a link's token in the body, never in the URL", async () => {
  const calls = answer(200, { category: { slug: "news", name: "News" } });
  const api = newsletterApi(base);
  await api.unsubscribe(token);
  await api.confirm(token);
  for (const call of calls) {
    assert.ok(!call.url.includes(token), call.url);
    assert.deepEqual(JSON.parse(String(call.init.body)), { token });
  }
});

test("sends the preferences token in the Link-Token header", async () => {
  const calls = answer(200, { email: "a@example.com", categories: [] });
  const api = newsletterApi(base);
  await api.preferences(token);
  await api.choose(token, []);
  assert.deepEqual(
    calls.map(({ url, init }) => [init.method, url]),
    [
      ["GET", `${base}/public/preferences`],
      ["PUT", `${base}/public/preferences`],
    ],
  );
  for (const { init } of calls) {
    assert.equal((init.headers as Record<string, string>)["Link-Token"], token);
  }
  assert.deepEqual(JSON.parse(String(calls[1].init.body)), { categories: [] });
});

test("turns an error answer into an ApiError with its code", async () => {
  answer(400, { error: "invalid_link", message: "The link isn't valid" });
  await assert.rejects(
    newsletterApi(base).confirm(token),
    (error) =>
      error instanceof ApiError &&
      error.status === 400 &&
      error.code === "invalid_link",
  );
});

test("an error answer without JSON still rejects", async () => {
  globalThis.fetch = async () => new Response("Bad gateway", { status: 502 });
  await assert.rejects(
    newsletterApi(base).erase(token),
    (error) => error instanceof ApiError && error.status === 502 && !error.code,
  );
});

test("accepts a signup answered with 202 and no body", async () => {
  const calls = answer(202);
  await newsletterApi(base).subscribe("friday loop", {
    email: "someone@example.com",
    turnstile_token: "turnstile",
  });
  assert.equal(calls[0].url, `${base}/public/subscribe/friday%20loop`);
});

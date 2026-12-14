// The newsletter API's public routes, as the newsletter pages call them from
// the browser. The token of a link never goes into a URL: it goes in the
// request body or the Link-Token header.

const TIMEOUT = 10_000;

export type Category = {
  slug: string;
  name: string;
  description: string;
  subscribed: boolean;
};

export type Preferences = { email: string; categories: Category[] };

/** An answer other than success, with the API's error code when it sent one. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string | undefined;

  constructor(status: number, code: string | undefined, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

/** The link's token: what follows `#` in the URL, if anything does. */
export const readToken = (hash: string): string | undefined => {
  const token = hash.replace(/^#/, "").trim();
  return token.length > 0 && token.length <= 200 ? token : undefined;
};

export const newsletterApi = (base: string) => {
  const request = async (
    method: string,
    path: string,
    options: { body?: unknown; token?: string } = {},
  ): Promise<Response> => {
    const headers: Record<string, string> = {};
    if (options.body !== undefined)
      headers["Content-Type"] = "application/json";
    if (options.token !== undefined) headers["Link-Token"] = options.token;
    const response = await fetch(`${base}${path}`, {
      method,
      headers,
      body:
        options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new ApiError(
        response.status,
        typeof error.error === "string" ? error.error : undefined,
        typeof error.message === "string"
          ? error.message
          : `The newsletter API answered ${response.status}`,
      );
    }
    return response;
  };

  return {
    /** The text to show below a signup form. */
    form: async (form: string) =>
      (await (
        await request("GET", `/public/forms/${encodeURIComponent(form)}`)
      ).json()) as { slug: string; consent_text: string },

    /** Asks for a confirmation email. Accepted (202) whatever the address. */
    subscribe: async (
      form: string,
      body: { email: string; turnstile_token: string; website?: string },
    ) => {
      await request("POST", `/public/subscribe/${encodeURIComponent(form)}`, {
        body,
      });
    },

    confirm: async (token: string) =>
      (await (
        await request("POST", "/public/confirm", { body: { token } })
      ).json()) as { form: string; categories: string[] },

    unsubscribe: async (token: string) =>
      (await (
        await request("POST", "/public/unsubscribe", { body: { token } })
      ).json()) as { category: { slug: string; name: string } },

    preferences: async (token: string) =>
      (await (
        await request("GET", "/public/preferences", { token })
      ).json()) as Preferences,

    /** Keeps the categories given and leaves the rest; none leaves them all. */
    choose: async (token: string, categories: string[]) =>
      (await (
        await request("PUT", "/public/preferences", {
          token,
          body: { categories },
        })
      ).json()) as Preferences,

    erase: async (token: string) => {
      await request("POST", "/public/erase", { body: { token } });
    },
  };
};

export type NewsletterApi = ReturnType<typeof newsletterApi>;

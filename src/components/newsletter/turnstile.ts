// The Cloudflare Turnstile widget on a signup form. Its script loads only
// on the page that shows a form, the first time one is shown.

const SCRIPT =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: "light" | "dark";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  reset: (widget: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let loading: Promise<Turnstile> | undefined;

const loadTurnstile = () => {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    script.onload = () =>
      window.turnstile
        ? resolve(window.turnstile)
        : reject(new Error("Turnstile didn't load"));
    script.onerror = () => {
      loading = undefined;
      reject(new Error("Turnstile didn't load"));
    };
    document.head.append(script);
  });
  return loading;
};

/** Shows the widget in a container, and gives its current answer. */
export const renderTurnstile = (container: HTMLElement, sitekey: string) => {
  let token: string | undefined;
  let reset = () => {};
  loadTurnstile()
    .then((turnstile) => {
      const widget = turnstile.render(container, {
        sitekey,
        theme: document.documentElement.classList.contains("dark")
          ? "dark"
          : "light",
        callback: (answer) => {
          token = answer;
        },
        "expired-callback": () => {
          token = undefined;
        },
        "error-callback": () => {
          token = undefined;
        },
      });
      reset = () => {
        token = undefined;
        turnstile.reset(widget);
      };
    })
    .catch(() => {
      container.textContent =
        "The check against bots didn't load. Reload the page to try again.";
    });
  return { token: () => token, reset: () => reset() };
};

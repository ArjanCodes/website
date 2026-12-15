// What the newsletter pages' scripts share: finding the page, switching
// between its states (the `data-state` blocks), and the error line.
import { ApiError, type NewsletterApi, newsletterApi } from "./api.ts";

export const GENERIC_ERROR = "Something went wrong. Please try again.";

export type NewsletterPage = {
  root: HTMLElement;
  api: NewsletterApi;
  /** The element with `data-<name>` inside the page. */
  part: <T extends HTMLElement = HTMLElement>(name: string) => T;
  /**
   * Shows the `data-state` block of that name, hides the others, and puts
   * the block's `data-title` in the page's heading.
   */
  show: (state: string) => void;
  /** Shows an error below the page; an empty message clears it. */
  error: (message?: string) => void;
};

/**
 * Runs `start` on every load of the page called `name`, including a visit
 * through the client router.
 */
export const onNewsletterPage = (
  name: string,
  start: (page: NewsletterPage) => void,
) => {
  document.addEventListener("astro:page-load", () => {
    const root = document.querySelector<HTMLElement>(
      `[data-newsletter="${name}"]`,
    );
    if (!root) return;
    const errorLine = root.querySelector<HTMLElement>("[data-error]");
    const heading = root.querySelector<HTMLElement>("[data-heading]");
    const page: NewsletterPage = {
      root,
      api: newsletterApi(root.dataset.api ?? ""),
      part: <T extends HTMLElement>(part: string) => {
        const element = root.querySelector<T>(`[data-${part}]`);
        if (!element) throw new Error(`The page has no data-${part}`);
        return element;
      },
      show: (state) => {
        for (const block of root.querySelectorAll<HTMLElement>(
          "[data-state]",
        )) {
          block.hidden = block.dataset.state !== state;
          if (!block.hidden && heading) {
            heading.textContent = block.dataset.title ?? "";
          }
        }
        // A click that changed the state hid (or disabled) the button it
        // was on: move the focus to the new heading, so a screen reader
        // reads it next. Not on load, before the visitor did anything.
        const focus = document.activeElement;
        if (
          heading &&
          navigator.userActivation?.hasBeenActive &&
          (focus === document.body || focus?.closest("[hidden]"))
        ) {
          heading.tabIndex = -1;
          heading.focus();
        }
        page.error();
      },
      error: (message = "") => {
        if (errorLine) errorLine.textContent = message;
      },
    };
    start(page);
  });
};

/** Disables a button while its request runs. */
export const busy = async <T>(
  button: HTMLButtonElement,
  work: () => Promise<T>,
): Promise<T> => {
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  try {
    return await work();
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
};

/** Whether an error is the API refusing the link (expired, used, unknown). */
export const isInvalidLink = (error: unknown) =>
  error instanceof ApiError && error.code === "invalid_link";

export const isSuppressed = (error: unknown) =>
  error instanceof ApiError && error.code === "suppressed";

import { createSignal, onMount, Show } from "solid-js";
import { subscribeToForm } from "@/components/forms/form-service";
import { useSpamDetection } from "@/components/forms/use-spam-shield";
import { showErrorToast } from "@/utils/toast";

const NEWSLETTER_FORM_ID = "2149464042";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateEmail = (value: string) =>
  EMAIL_REGEX.test(value.trim()) ? undefined : "Enter a valid email address.";

const FooterNewsletterForm = () => {
  const { calculateSpamScore } = useSpamDetection();
  const [email, setEmail] = createSignal("");
  const [website, setWebsite] = createSignal("");
  const [source, setSource] = createSignal("");
  const [error, setError] = createSignal<string>();
  const [status, setStatus] = createSignal<"idle" | "pending" | "success">(
    "idle",
  );
  let input: HTMLInputElement | undefined;

  const emailId = "footer-email";
  const errorId = "footer-email-error";

  onMount(() => {
    const utmSource = new URLSearchParams(window.location.search).get(
      "utm_source",
    );
    if (utmSource) setSource(utmSource);
  });

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    const validationError = validateEmail(email());
    setError(validationError);
    if (validationError) {
      input?.focus();
      return;
    }
    if (website().trim().length > 0 || calculateSpamScore() >= 0.7) return;

    setStatus("pending");
    try {
      await subscribeToForm({
        form_id: NEWSLETTER_FORM_ID,
        email: email().trim(),
        source: source(),
      });
      setStatus("success");
    } catch (submitError) {
      setStatus("idle");
      showErrorToast(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <Show
      when={status() !== "success"}
      fallback={
        <p role="status" class="mt-0 text-foreground text-sm">
          Thanks for subscribing. See you on Friday.
        </p>
      }
    >
      <form
        id="footer-newsletter-form"
        class="w-full"
        novalidate
        onSubmit={handleSubmit}
        data-astro-reload
      >
        <div class="max-w-xs">
          <div class="flex h-10 items-center rounded-lg border border-input bg-background p-1 pl-3 transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/30 has-[input[aria-invalid=true]]:border-destructive motion-reduce:transition-none">
            <label for={emailId} class="sr-only">
              Email address
            </label>
            <input
              ref={input}
              id={emailId}
              name="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              value={email()}
              onInput={(event) => {
                setEmail(event.currentTarget.value);
                if (error()) setError(validateEmail(event.currentTarget.value));
              }}
              onBlur={() => {
                if (email().length > 0) setError(validateEmail(email()));
              }}
              aria-invalid={error() ? "true" : undefined}
              aria-describedby={error() ? errorId : undefined}
              class="h-full min-w-0 flex-1 bg-transparent text-foreground text-sm placeholder:text-muted-foreground/70 focus-visible:outline-none"
            />
            <input
              type="text"
              name="website"
              value={website()}
              onInput={(event) => setWebsite(event.currentTarget.value)}
              autocomplete="off"
              tabIndex={-1}
              aria-hidden="true"
              class="hidden"
            />
            <button
              type="submit"
              disabled={status() === "pending"}
              aria-busy={status() === "pending"}
              class="inline-flex h-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-3 font-semibold text-primary-foreground text-xs uppercase tracking-wide transition-[transform,background-color] duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:cursor-wait disabled:opacity-80 motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              <Show when={status() === "pending"}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="size-4 animate-spin motion-reduce:animate-none"
                  aria-hidden="true"
                >
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
              </Show>
              Subscribe
            </button>
          </div>
          <Show when={error()}>
            <p id={errorId} class="mt-1.5 text-destructive text-xs">
              {error()}
            </p>
          </Show>
        </div>
        <p class="mt-2 text-muted-foreground text-xs">
          Free. Unsubscribe at any time.
        </p>
      </form>
    </Show>
  );
};

export default FooterNewsletterForm;

import { createSignal, Show } from "solid-js";
import { NEWSLETTER_FORM_ID } from "@/components/forms/form-service";
import { useSubscribeForm } from "@/components/forms/use-subscribe-form";

const FooterNewsletterForm = () => {
  const [subscribed, setSubscribed] = createSignal(false);
  const { email, error, pending, setWebsite, handleSubmit, emailInput } =
    useSubscribeForm({
      formId: () => NEWSLETTER_FORM_ID,
      onSuccess: () => setSubscribed(true),
    });

  const emailId = "footer-email";
  const errorId = "footer-email-error";

  return (
    <Show
      when={!subscribed()}
      fallback={
        <p role="status" class="mt-0 text-sm text-foreground">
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
          <div class="field flex h-10 items-center rounded-lg border border-input bg-background p-1 pl-3 has-[input[aria-invalid=true]]:border-destructive">
            <label for={emailId} class="sr-only">
              Email address
            </label>
            <input
              ref={emailInput.ref}
              id={emailId}
              name="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              value={email()}
              onInput={emailInput.onInput}
              onBlur={emailInput.onBlur}
              aria-invalid={error() ? "true" : undefined}
              aria-describedby={error() ? errorId : undefined}
              class="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70"
            />
            <input
              type="text"
              name="website"
              onInput={(event) => setWebsite(event.currentTarget.value)}
              autocomplete="off"
              tabindex={-1}
              aria-hidden="true"
              class="hidden"
            />
            <button
              type="submit"
              disabled={pending()}
              aria-busy={pending() ? "true" : undefined}
              class="inline-flex h-full shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-3 text-xs font-semibold tracking-wide whitespace-nowrap text-primary-foreground uppercase transition-[transform,background-color] duration-150 hover:bg-primary/90 active:scale-[0.97] disabled:cursor-wait disabled:opacity-80 motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              <Show when={pending()}>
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
            <p id={errorId} class="mt-1.5 text-xs text-destructive">
              {error()}
            </p>
          </Show>
        </div>
        <p class="mt-2 text-xs text-muted-foreground">
          Free. Unsubscribe at any time.
        </p>
      </form>
    </Show>
  );
};

export default FooterNewsletterForm;

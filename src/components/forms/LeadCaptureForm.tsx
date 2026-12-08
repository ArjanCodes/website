import { Show } from "solid-js";
import { useSubscribeForm } from "./use-subscribe-form";

type Props = {
  formId: string;
  instanceId: string;
  submitButtonLabel?: string;
  thankYouUrl: string;
};

const LeadCaptureForm = (props: Props) => {
  const { email, error, pending, setWebsite, handleSubmit, emailInput } =
    useSubscribeForm({
      formId: () => props.formId,
      onSuccess: () => {
        window.location.href = props.thankYouUrl;
      },
    });

  const emailId = () => `${props.instanceId}-email`;
  const errorId = () => `${props.instanceId}-email-error`;

  return (
    <form
      id={`${props.instanceId}-form`}
      class="w-full"
      novalidate
      onSubmit={handleSubmit}
      data-astro-reload
    >
      <div class="flex h-14 items-center rounded-lg border border-input bg-background p-1.5 pl-4 transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/30 has-[input[aria-invalid=true]]:border-destructive motion-reduce:transition-none">
        <label for={emailId()} class="sr-only">
          Email address
        </label>
        <input
          ref={emailInput.ref}
          id={emailId()}
          name="email"
          type="email"
          autocomplete="email"
          placeholder="Your email"
          value={email()}
          onInput={emailInput.onInput}
          onBlur={emailInput.onBlur}
          aria-invalid={error() ? "true" : undefined}
          aria-describedby={error() ? errorId() : undefined}
          class="h-full min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none"
        />
        <input
          id={`${props.instanceId}-website`}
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
          class="inline-flex h-full shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold tracking-wide whitespace-nowrap text-primary-foreground uppercase transition-[transform,background-color] duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none active:scale-[0.97] disabled:cursor-wait disabled:opacity-80 motion-reduce:transition-none motion-reduce:active:scale-100"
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
          {props.submitButtonLabel ?? "Submit"}
        </button>
      </div>
      <Show when={error()}>
        <p id={errorId()} class="mt-1.5 text-xs text-destructive">
          {error()}
        </p>
      </Show>
    </form>
  );
};

export default LeadCaptureForm;

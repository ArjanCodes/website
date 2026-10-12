import type { AnyFieldApi } from "@tanstack/solid-form";
import { createForm } from "@tanstack/solid-form";
import { onMount, Show } from "solid-js";
import { showErrorToast } from "@/utils/toast";
import { type SubscribePayload, subscribeToForm } from "./form-service";
import { useSpamDetection } from "./use-spam-shield";

type Props = {
  formId: string;
  instanceId: string;
  submitButtonLabel?: string;
  thankYouUrl: string;
  errorToastMessage?: string;
};

interface FieldInfoProps {
  field: AnyFieldApi;
  id: string;
}

const hasFieldError = (field: AnyFieldApi) =>
  field.state.meta.isTouched && !field.state.meta.isValid;

const FieldInfo = (props: FieldInfoProps) => {
  return (
    <Show when={hasFieldError(props.field)}>
      <p id={props.id} class="mt-1.5 text-destructive text-xs">
        {props.field.state.meta.errors.join(",")}
      </p>
    </Show>
  );
};

const LeadCaptureForm = (props: Props) => {
  const {
    formId,
    instanceId,
    submitButtonLabel = "Submit",
    thankYouUrl,
    errorToastMessage = "Something went wrong. Please try again.",
  } = props;

  const { calculateSpamScore } = useSpamDetection();

  const form = createForm(() => ({
    defaultValues: {
      email: "",
      source: "",
      website: "",
    },
    onSubmit: async ({ value }) => {
      if (value.website && value.website.trim().length > 0) {
        return;
      }

      const spamScore = calculateSpamScore();
      if (spamScore >= 0.7) {
        return;
      }

      const payload: SubscribePayload = {
        form_id: formId,
        email: value.email,
        source: value.source || "",
      };

      try {
        await subscribeToForm(payload);
        if (typeof window !== "undefined") {
          window.location.href = thankYouUrl;
        }
      } catch (error) {
        showErrorToast(
          error instanceof Error ? error.message : errorToastMessage,
        );
      }
    },
  }));

  onMount(() => {
    const urlSearchParams = new URLSearchParams(window.location.search);
    const params = Object.fromEntries(urlSearchParams.entries());
    if (params.utm_source && typeof params.utm_source === "string") {
      form.setFieldValue("source", params.utm_source);
    }
  });

  const emailId = `${instanceId}-email`;
  const errorId = `${instanceId}-email-error`;

  return (
    <form
      id={`${instanceId}-form`}
      class="w-full"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      data-astro-reload
    >
      <form.Field
        name="email"
        validators={{
          onBlur: ({ value }) => {
            const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!EMAIL_REGEX.test(value)) {
              return "Please enter a valid email address";
            }
            return undefined;
          },
        }}
        children={(field) => (
          <>
            <div class="flex h-14 items-center rounded-lg border border-input bg-background p-1.5 pl-4 transition-[border-color,box-shadow] duration-150 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/30 has-[input[aria-invalid=true]]:border-destructive motion-reduce:transition-none">
              <label for={emailId} class="sr-only">
                Email address
              </label>
              <input
                id={emailId}
                name={field().name}
                value={field().state.value}
                onBlur={field().handleBlur}
                onInput={(e) => field().handleChange(e.target.value)}
                type="email"
                required
                autocomplete="email"
                placeholder="Your email"
                aria-required="true"
                aria-invalid={hasFieldError(field()) ? "true" : undefined}
                aria-describedby={hasFieldError(field()) ? errorId : undefined}
                class="h-full min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none"
              />
              <form.Field
                name="website"
                validators={{
                  onBlur: ({ value }) => {
                    if (value && value.trim().length > 0) {
                      return "Invalid submission";
                    }
                  },
                  onChange: ({ value }) => {
                    if (value && value.trim().length > 0) {
                      return "Invalid submission";
                    }
                  },
                }}
                children={(honeypot) => (
                  <input
                    id={`${instanceId}-${honeypot().name}`}
                    name={honeypot().name}
                    value={honeypot().state.value}
                    onBlur={honeypot().handleBlur}
                    onInput={(e) => honeypot().handleChange(e.target.value)}
                    type="text"
                    autocomplete="off"
                    aria-hidden="true"
                    tabIndex={-1}
                    class="hidden"
                  />
                )}
              />
              <form.Subscribe
                selector={(state) => ({
                  canSubmit: state.canSubmit,
                  isSubmitting: state.isSubmitting,
                })}
                children={(state) => (
                  <button
                    type="submit"
                    class="inline-flex h-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-5 font-semibold text-primary-foreground text-sm uppercase tracking-wide transition-[transform,background-color] duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:cursor-wait disabled:opacity-80 motion-reduce:transition-none motion-reduce:active:scale-100"
                    disabled={state().isSubmitting || !state().canSubmit}
                    aria-busy={state().isSubmitting}
                  >
                    <Show when={state().isSubmitting}>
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
                    {submitButtonLabel}
                  </button>
                )}
              />
            </div>
            <FieldInfo field={field()} id={errorId} />
          </>
        )}
      />
    </form>
  );
};

export default LeadCaptureForm;

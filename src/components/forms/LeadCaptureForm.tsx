import { onMount, Show } from "solid-js";
import { showErrorToast } from "@/utils/toast";
import { subscribeToForm, type SubscribePayload } from "./form-service";
import { createForm } from "@tanstack/solid-form";
import type { AnyFieldApi } from "@tanstack/solid-form";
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
}

const FieldInfo = (props: FieldInfoProps) => {
  return (
    <div class="text-destructive text-xs font-normal">
      {props.field.state.meta.isTouched && !props.field.state.meta.isValid ? (
        <>{props.field.state.meta.errors.join(",")}</>
      ) : null}
    </div>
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

      // Do something with form data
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
      } catch (error: { message: string } | any) {
        showErrorToast(
          error && typeof error === "object" && "message" in error
            ? error.message
            : errorToastMessage,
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

  return (
    <form
      id={`${instanceId}-form`}
      class="mb-2 flex flex-wrap items-start gap-1 md:flex-nowrap"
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
        children={(field) => {
          return (
            <div class="w-full space-y-2">
              <label for={`${instanceId}-${field().name}`} class="sr-only">
                Email
              </label>
              <input
                id={`${instanceId}-${field().name}`}
                name={field().name}
                value={field().state.value}
                onBlur={field().handleBlur}
                onInput={(e) => field().handleChange(e.target.value)}
                type="email"
                required
                autocomplete="email"
                placeholder="Your email"
                class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
                aria-label="Email address"
                aria-required="true"
              />
              <FieldInfo field={field()} />
            </div>
          );
        }}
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
        children={(field) => {
          return (
            <div>
              <label for={`${instanceId}-${field().name}`} class="sr-only">
                Website
              </label>
              <input
                id={`${instanceId}-${field().name}`}
                name={field().name}
                value={field().state.value}
                onBlur={field().handleBlur}
                onInput={(e) => field().handleChange(e.target.value)}
                type="text"
                autocomplete="off"
                placeholder="Your website"
                class="hidden"
                aria-hidden="true"
                tabIndex={-1}
              />
              <FieldInfo field={field()} />
            </div>
          );
        }}
      />
      <form.Subscribe
        selector={(state) => ({
          canSubmit: state.canSubmit,
          isSubmitting: state.isSubmitting,
        })}
        children={(state) => {
          return (
            <button
              type="submit"
              class="bg-primary text-primary-foreground inline-flex w-full items-center justify-center rounded-md px-6 py-2.5 font-semibold whitespace-nowrap uppercase transition-colors hover:brightness-110 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 md:w-fit"
              disabled={state().isSubmitting || !state().canSubmit}
              aria-busy={state().isSubmitting}
            >
              <Show when={state().isSubmitting}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="mr-2 size-5 animate-spin"
                  aria-hidden={state().isSubmitting}
                >
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
              </Show>
              {submitButtonLabel}
            </button>
          );
        }}
      />
    </form>
  );
};

export default LeadCaptureForm;

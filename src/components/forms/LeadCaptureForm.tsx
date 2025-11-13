import { createSignal, onMount, Show } from "solid-js";
import { showErrorToast } from "@/utils/toast";
import {
  validateEmail,
  subscribeToForm,
  classifyError,
  type SubscribePayload,
} from "./form-service";

type Props = {
  formId: string;
  submitButtonLabel?: string;
  thankYouUrl: string;
  errorToastMessage?: string;
};

const isValidFormId = (id: string): boolean => /^\d+$/.test(id);

const LeadCaptureForm = (props: Props) => {
  const {
    formId,
    submitButtonLabel = "Submit",
    thankYouUrl,
    errorToastMessage = "Something went wrong. Please try again.",
  } = props;

  if (!formId || !isValidFormId(formId) || !thankYouUrl) {
    return null;
  }

  const [isSubmitting, setIsSubmitting] = createSignal(false);
  const [source, setSource] = createSignal("");
  const [honeypotFilled, setHoneypotFilled] = createSignal(false);

  onMount(() => {
    try {
      const urlSearchParams = new URLSearchParams(window.location.search);
      const params = Object.fromEntries(urlSearchParams.entries());
      if (params.utm_source && typeof params.utm_source === "string") {
        setSource(params.utm_source);
      }
    } catch {
      // Silently fail
    }
  });

  const handleHoneypotChange = (event: Event) => {
    const input = event.target as HTMLInputElement;
    setHoneypotFilled(input.value.trim().length > 0);
  };

  const extractEmail = (formElement: HTMLFormElement): string | null => {
    const emailInput = formElement.email as HTMLInputElement | null;
    return emailInput?.value?.trim() || null;
  };

  const handleSubmit = async (event: Event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const formElement = event.target as HTMLFormElement | null;
      if (!formElement) {
        throw new Error("Form element not found.");
      }

      if (honeypotFilled()) {
        return;
      }

      const email = extractEmail(formElement);
      if (!email) {
        throw new Error("Please enter your email.");
      }

      if (!validateEmail(email)) {
        throw new Error("Please enter a valid email address.");
      }

      const payload: SubscribePayload = {
        form_id: formId,
        email,
        source: source(),
      };

      await subscribeToForm(payload);

      if (typeof window !== "undefined") {
        window.location.href = thankYouUrl;
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : errorToastMessage;
      showErrorToast(message || classifyError(error));
    } finally {
      try {
        const formElement = event.target as HTMLFormElement | null;
        formElement?.reset();
      } catch {
        // Silently fail
      }
      setIsSubmitting(false);
    }
  };

  return (
    <form
      id={`${formId}-form`}
      class="mb-2 flex flex-wrap items-center gap-3 md:flex-nowrap"
      onSubmit={handleSubmit}
      data-astro-reload
    >
      <label for={`${formId}-email`} class="sr-only">
        Your email
      </label>
      <input
        id={`${formId}-email`}
        name="email"
        type="email"
        placeholder="Your email"
        required
        autocomplete="email"
        class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
        disabled={isSubmitting()}
        aria-label="Email address"
        aria-required="true"
      />
      <input
        type="text"
        name="website"
        autocomplete="off"
        tabIndex={-1}
        onChange={handleHoneypotChange}
        class="hidden"
        aria-hidden="true"
      />
      <button
        type="submit"
        class="bg-primary text-primary-foreground inline-flex w-full items-center justify-center rounded-md px-6 py-2.5 font-semibold whitespace-nowrap uppercase transition-colors hover:brightness-110 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 md:w-fit"
        form={`${formId}-form`}
        disabled={isSubmitting()}
        aria-busy={isSubmitting()}
      >
        <Show when={isSubmitting()}>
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
            aria-hidden={isSubmitting()}
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </Show>
        {submitButtonLabel}
      </button>
    </form>
  );
};

export default LeadCaptureForm;

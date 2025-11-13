import { createSignal, onMount, Show } from "solid-js";
import { showErrorToast } from "@/utils/toast";

type Props = {
  formId: string;
  submitButtonLabel?: string;
  thankYouUrl: string;
  errorToastMessage?: string;
};

const ConvertkitForm = (props: Props) => {
  const {
    formId,
    submitButtonLabel = "Submit",
    thankYouUrl,
    errorToastMessage = "Something went wrong. Please try again.",
  } = props;

  // Validate required props
  if (!formId || !submitButtonLabel || !thankYouUrl) {
    return null;
  }

  if (!formId.match(/^\d+$/)) {
    return null;
  }

  const [isSubmitting, setIsSubmitting] = createSignal(false);
  const [source, setSource] = createSignal("");
  const [honeypotFilled, setHoneypotFilled] = createSignal(false);

  const handleHoneypotChange = (event: Event) => {
    const input = event.target as HTMLInputElement;
    setHoneypotFilled(input.value.trim().length > 0);
  };

  onMount(() => {
    try {
      const urlSearchParams = new URLSearchParams(window.location.search);
      const params = Object.fromEntries(urlSearchParams.entries());

      if (params.utm_source && typeof params.utm_source === "string") {
        setSource(params.utm_source);
      }
    } catch {
      // Silently fail if URL parsing fails
    }
  });

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (event: Event) => {
    event.preventDefault();

    setIsSubmitting(true);

    try {
      const formElement = event.target as HTMLFormElement | null;
      if (!formElement) {
        showErrorToast("Form element not found.");
        setIsSubmitting(false);
        return;
      }

      if (honeypotFilled()) {
        setIsSubmitting(false);
        return;
      }

      const emailInput = formElement.email as HTMLInputElement | null;
      if (!emailInput) {
        showErrorToast("Email input not found.");
        setIsSubmitting(false);
        return;
      }

      const email = emailInput.value?.trim();

      if (!email) {
        showErrorToast("Please enter your email.");
        setIsSubmitting(false);
        return;
      }

      if (!validateEmail(email)) {
        showErrorToast("Please enter a valid email address.");
        setIsSubmitting(false);
        return;
      }

      const response = await fetch(
        "https://europe-west1-arjancodes-gcp.cloudfunctions.net/subscribe_to_form",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            form_id: formId,
            email,
            source: source(),
          }),
          keepalive: true,
          signal: AbortSignal.timeout(10000), // 10 second timeout
        },
      );

      if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown error");
        throw new Error(
          `Server error: ${response.status}. ${errorText}`.substring(0, 100),
        );
      }

      if (typeof window !== "undefined") {
        window.location.href = thankYouUrl;
      }
    } catch (error) {
      const errorMessage =
        error instanceof TypeError && error.message.includes("Failed to fetch")
          ? "Network error. Please check your connection and try again."
          : error instanceof Error && error.name === "AbortError"
            ? "Request timeout. Please try again."
            : errorToastMessage;

      showErrorToast(errorMessage);
    } finally {
      try {
        const formElement = event.target as HTMLFormElement | null;
        if (formElement) {
          formElement.reset();
        }
      } catch {
        // Silently fail if form reset fails
      }
      setIsSubmitting(false);
    }
  };

  return (
    <form
      id={`convertkit-${formId}-form`}
      class="mb-2 flex flex-wrap items-center gap-3 md:flex-nowrap"
      onSubmit={handleSubmit}
      data-astro-reload
    >
      <label for={`convertkit-${formId}-email`} class="sr-only">
        Your email
      </label>
      <input
        id={`convertkit-${formId}-email`}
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
        form={`convertkit-${formId}-form`}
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

export default ConvertkitForm;

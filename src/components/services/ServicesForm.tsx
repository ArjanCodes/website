import { createSignal, onMount, Show } from "solid-js";
import { showErrorToast } from "@/utils/toast";

const ServicesForm = () => {
  const [isSubmitting, setIsSubmitting] = createSignal(false);

  const handleSubmit = async (event: Event) => {
    event.preventDefault();

    setIsSubmitting(true);

    const email = ((event.target as HTMLFormElement).email as HTMLInputElement)
      ?.value;

    if (!email) {
      showErrorToast("Please enter your email");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8080", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
        keepalive: true,
      });

      if (!response.ok)
        throw new Error("Something went wrong. Please try again.");

      if (typeof window !== "undefined") {
        window.location.href = "/services/thank-you";
      }
    } catch (error) {
      showErrorToast("Something went wrong. Please try again.");
    } finally {
      (event.target as HTMLFormElement).reset();
      setIsSubmitting(false);
    }
  };
  return (
    <form
      id="services-form"
      class="mb-2 flex flex-wrap items-center gap-3 md:flex-nowrap"
      onSubmit={handleSubmit}
      data-astro-reload
    >
      <label for="services-form-email" class="sr-only">
        Your email
      </label>
      <input
        id="services-form-email"
        name="email"
        type="email"
        placeholder="Your email"
        required
        class="border-primary/55 bg-background text-foreground focus:ring-primary h-12 w-full rounded-md border px-4 text-base focus:ring-2 focus:outline-none"
      />
      <button
        type="submit"
        class="bg-primary text-primary-foreground inline-flex w-full items-center justify-center rounded-md px-6 py-2.5 font-semibold whitespace-nowrap uppercase transition-colors hover:brightness-110 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 md:w-fit"
        form="services-form"
        disabled={isSubmitting()}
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
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </Show>
        Submit
      </button>
    </form>
  );
};

export default ServicesForm;

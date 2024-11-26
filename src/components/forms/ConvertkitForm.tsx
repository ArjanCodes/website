import { createSignal, Show } from "solid-js";
import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

type Props = {
  formId: string;
  submitButtonLabel: string;
  successToastMessage: string;
  errorToastMessage: string;
};

const ConvertkitForm = (props: Props) => {
  const {
    formId,
    submitButtonLabel = "Submit",
    successToastMessage,
    errorToastMessage = "Something went wrong. Please try again.",
  } = props;

  const [isSubmitting, setIsSubmitting] = createSignal(false);

  const handleSubmit = async (event: Event) => {
    event.preventDefault();

    setIsSubmitting(true);

    const email = ((event.target as HTMLFormElement).email as HTMLInputElement)
      ?.value;

    if (!email) {
      Toastify({
        text: "Please enter your email",
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: {
          background: "#EF4444",
        },
      }).showToast();
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(
        "https://europe-west1-arjancodes-gcp.cloudfunctions.net/kit_proxy",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: { email_address: email },
            path: `/forms/${formId}/subscribers`,
          }),
        },
      );

      if (!response.ok)
        throw new Error("Primary API failed. Trying fallback...");

      Toastify({
        text: successToastMessage,
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: {
          background: "#10B981",
        },
      }).showToast();
    } catch (error) {
      const response = await fetch(
        `https://api.convertkit.com/v3/forms/${formId}/subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json; charset=utf-8",
          },
          body: JSON.stringify({
            api_key: "3STeFMQQhdoaZyGpyTd4-g",
            email: (event.target as HTMLFormElement).email.value,
          }),
        },
      );

      if (!response.ok) {
        Toastify({
          text: errorToastMessage,
          duration: 3000,
          close: true,
          gravity: "bottom",
          position: "right",
          style: {
            background: "#EF4444",
          },
        }).showToast();

        (event.target as HTMLFormElement).reset();
        setIsSubmitting(false);
        return;
      }

      Toastify({
        text: successToastMessage,
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: {
          background: "#10B981",
        },
      }).showToast();
    } finally {
      (event.target as HTMLFormElement).reset();
      setIsSubmitting(false);
    }
  };
  return (
    <form
      id={`convertkit-${formId}-form`}
      class="mb-2 flex flex-wrap items-center gap-2 sm:flex-nowrap"
      onSubmit={handleSubmit}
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
        class="focus:ring-offset-3 h-12 w-full rounded-md bg-fog px-4 text-base text-primary-dark focus:outline-none focus:ring-2 focus:ring-secondary-dark/55 focus:ring-offset-primary-dark"
      />
      <button
        type="submit"
        class="inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-md bg-secondary-dark font-bold uppercase text-primary-dark transition-colors hover:brightness-110 focus:ring-2 focus:ring-secondary-dark focus:ring-offset-2 focus:ring-offset-white focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 sm:w-1/2 md:w-1/3"
        form={`convertkit-${formId}-form`}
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

        {submitButtonLabel}
      </button>
    </form>
  );
};

export default ConvertkitForm;

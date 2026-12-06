import { createSignal, onMount } from "solid-js";
import { showErrorToast } from "@/utils/toast";
import { GENERIC_ERROR, subscribeToForm, validateEmail } from "./form-service";
import { useSpamDetection } from "./use-spam-shield";

/**
 * State and handlers shared by the email forms. The email is checked on
 * blur once it has a value, always on submit, and on every keystroke while
 * an error shows, so the error clears as soon as the address is valid.
 */
export const useSubscribeForm = (options: {
  formId: string;
  onSuccess: () => void;
}) => {
  const { calculateSpamScore } = useSpamDetection();
  const [email, setEmail] = createSignal("");
  const [website, setWebsite] = createSignal("");
  const [source, setSource] = createSignal("");
  const [error, setError] = createSignal<string>();
  const [pending, setPending] = createSignal(false);
  let input: HTMLInputElement | undefined;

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

    setPending(true);
    try {
      await subscribeToForm({
        form_id: options.formId,
        email: email().trim(),
        source: source(),
      });
      options.onSuccess();
    } catch (submitError) {
      setPending(false);
      showErrorToast(
        submitError instanceof Error ? submitError.message : GENERIC_ERROR,
      );
    }
  };

  return {
    email,
    error,
    pending,
    setWebsite,
    handleSubmit,
    emailInput: {
      ref: (element: HTMLInputElement) => {
        input = element;
      },
      onInput: (event: InputEvent & { currentTarget: HTMLInputElement }) => {
        setEmail(event.currentTarget.value);
        if (error()) setError(validateEmail(event.currentTarget.value));
      },
      onBlur: () => {
        if (email().length > 0) setError(validateEmail(email()));
      },
    },
  };
};

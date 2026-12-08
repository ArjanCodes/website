const SUBSCRIBE_ENDPOINT =
  "https://europe-west1-arjancodes-gcp.cloudfunctions.net/gen2_subscribe_to_form";
const REQUEST_TIMEOUT = 10000; // 10 seconds

export const NEWSLETTER_FORM_ID = "2149464042";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const GENERIC_ERROR = "Something went wrong. Please try again.";

export const validateEmail = (value: string) =>
  EMAIL_REGEX.test(value.trim()) ? undefined : "Enter a valid email address.";

interface SubscribePayload {
  form_id: string;
  email: string;
  source: string;
}

export const subscribeToForm = async (
  payload: SubscribePayload,
): Promise<void> => {
  const response = await fetch(SUBSCRIBE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT),
  });

  if (!response.ok) {
    let errorMessage = GENERIC_ERROR;

    // The service also answers 400 for an unknown form or a malformed
    // payload; only "Invalid email." means the address itself was rejected.
    if (
      response.status === 400 &&
      (await response.text()).trim() === "Invalid email."
    ) {
      errorMessage =
        "Invalid email. Please try again with a different email address.";
    } else if (response.status >= 500) {
      errorMessage =
        "We're experiencing technical difficulties. Please try again later.";
    }

    throw Object.assign(new Error(errorMessage), {
      statusCode: response.status,
    });
  }
};

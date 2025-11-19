const SUBSCRIBE_ENDPOINT =
  "https://europe-west1-arjancodes-gcp.cloudfunctions.net/subscribe_to_form";
// const SUBSCRIBE_ENDPOINT = "http://localhost:8080";
const REQUEST_TIMEOUT = 10000; // 10 seconds
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface SubscribePayload {
  form_id: string;
  email: string;
  source: string;
}

export const validateEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email);
};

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
    let errorMessage = "Something went wrong. Please try again.";

    if (response.status === 400) {
      errorMessage =
        "Invalid input. Please check your information and try again.";
    } else if (response.status >= 500) {
      errorMessage =
        "We're experiencing technical difficulties. Please try again later.";
    }

    const error = new Error(errorMessage);
    (error as any).statusCode = response.status;
    throw error;
  }
};

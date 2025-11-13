const SUBSCRIBE_ENDPOINT =
  "https://europe-west1-arjancodes-gcp.cloudfunctions.net/subscribe_to_form";
const REQUEST_TIMEOUT = 10000;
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
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(
      `Server error: ${response.status}. ${errorText}`.substring(0, 100),
    );
  }
};

export const classifyError = (error: unknown): string => {
  if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
    return "Network error. Please check your connection and try again.";
  }
  if (error instanceof Error && error.name === "AbortError") {
    return "Request timeout. Please try again.";
  }
  return "Something went wrong. Please try again.";
};

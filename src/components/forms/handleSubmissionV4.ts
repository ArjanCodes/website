import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export async function handleFormSubmission(
  formId: string,
  data: any,
  successMessage: string,
  errorMessage?: string,
) {
  const FORM_URL = `https://europe-west1-arjancodes-gcp.cloudfunctions.net/kit_proxy`;

  try {
    const response = await fetch(FORM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: data,
        path: `/forms/${formId}/subscribers`,
      }),
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    Toastify({
      text: successMessage,
      duration: 3000,
      close: true,
      gravity: "bottom",
      position: "right",
      stopOnFocus: true,
      style: {
        background: "green",
        fontFamily: "inherit",
      },
    }).showToast();
  } catch (error) {
    Toastify({
      text: errorMessage || "Something went wrong. Please try again later.",
      duration: 3000,
      close: true,
      gravity: "bottom",
      position: "right",
      stopOnFocus: true,
      style: {
        background: "red",
        fontFamily: "inherit",
      },
    }).showToast();
  }
}

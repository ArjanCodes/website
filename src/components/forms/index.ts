import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export function handleFormSubmission(
  formId: string,
  data: any,
  successMessage: string,
  errorMessage?: string,
) {
  const FORM_URL = `https://europe-west1-arjancodes-gcp.cloudfunctions.net/kit_proxy`;

  fetch(FORM_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      data: data,
      path: `/forms/${formId}/subscribers`,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      Toastify({
        text: successMessage,
        duration: 3000,
        close: true,
        gravity: "bottom", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: "green",
          fontFamily: "inherit",
        },
      }).showToast();
    })
    .catch(() => {
      Toastify({
        text: errorMessage || "Something went wrong. Please try again later.",
        duration: 3000,
        close: true,
        gravity: "bottom", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: "red",
          fontFamily: "inherit",
        },
      }).showToast();
    });
}

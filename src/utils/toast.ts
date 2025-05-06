import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export const showToast = (message: string, background: string) => {
  Toastify({
    text: message,
    duration: 3000,
    close: true,
    gravity: "bottom",
    position: "right",
    style: {
      background,
    },
  }).showToast();
};

export const showErrorToast = (message: string) => {
  showToast(message, "#EF4444");
};

export const showSuccessToast = (message: string) => {
  showToast(message, "#10B981");
};

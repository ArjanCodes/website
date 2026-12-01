import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

const showToast = (message: string, background: string) => {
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

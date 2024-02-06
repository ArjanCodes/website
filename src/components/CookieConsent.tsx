import { onMount } from "solid-js";

export default function CookieConsent() {
  let dialogRef: HTMLDialogElement | undefined = undefined;

  onMount(() => {
    if (!localStorage.getItem("cookie_consent")) {
      dialogRef?.showModal();
    }
  });

  const handleAccept = () => {
    dialogRef?.close();
    localStorage.setItem("cookie_consent", "true");
  };

  return (
    <dialog
      id="cookie-consent"
      ref={dialogRef}
      aria-label="Cookie consent"
      aria-modal="true"
      class={`fixed bottom-10 mx-4 text-balance rounded-lg bg-fog px-8 py-4 shadow-lg transition-all duration-300 ease-in-out backdrop:bg-black/50 sm:bottom-4 sm:right-4 sm:max-w-md`}
    >
      <div class="text-sm text-primary-dark">
        <p class="mb-2 text-lg font-semibold">We use cookies</p>

        <p class="w-full font-light">
          We use cookies to enhance your experience. By continuing to visit this
          site you agree to our use of cookies.{" "}
          <a
            href="/legal/privacy/"
            class="font-semibold underline underline-offset-2"
          >
            Learn more
          </a>
        </p>

        <div class="w-full px-8">
          <button
            class="mt-4 w-full rounded-lg bg-secondary-dark px-4 py-2 font-semibold text-gray-700"
            onClick={handleAccept}
          >
            Accept
          </button>
        </div>
      </div>
    </dialog>
  );
}

import { createSignal, onMount } from "solid-js";

export default function CookieConsent() {
  const [show, setShow] = createSignal(false);

  onMount(() => {
    if (localStorage.getItem("cookie_consent")) {
      return;
    }
    setShow(true);
  });

  const handleAccept = () => {
    setShow(false);
    localStorage.setItem("cookie_consent", "true");
  };

  return (
    <div
      class={`${show() ? "opacity-100" : "opacity-0"} fixed bottom-4 right-4 z-50 max-w-md text-balance rounded-lg bg-primary-dark px-8 py-4 text-sm text-fog shadow-lg transition-all duration-300 ease-in-out`}
    >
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
  );
}

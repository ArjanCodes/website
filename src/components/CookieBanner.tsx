import { createSignal, onCleanup, onMount } from "solid-js";

const cookieName = "cookiebanner-accepted";
const scrollThreshold = 80;

const setCookie = (name: string, value: string, days: number) => {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
};

const hasCookie = (name: string) =>
  document.cookie
    .split(";")
    .some((cookie) => cookie.trim().startsWith(`${name}=`));

const CookieBanner = () => {
  const [isVisible, setIsVisible] = createSignal(false);
  const [isInitialized, setIsInitialized] = createSignal(false);
  let scrollOrigin = 0;

  const accept = () => {
    setCookie(cookieName, "true", 365);
    setIsVisible(false);
    window.removeEventListener("scroll", onScroll);
  };

  const onScroll = () => {
    if (Math.abs(window.scrollY - scrollOrigin) > scrollThreshold) accept();
  };

  const checkCookieStatus = () => {
    if (!hasCookie(cookieName)) {
      setTimeout(() => {
        scrollOrigin = window.scrollY;
        setIsVisible(true);
        window.addEventListener("scroll", onScroll, { passive: true });
      }, 100);
    }
    setIsInitialized(true);
  };

  onMount(() => {
    checkCookieStatus();
    document.addEventListener("astro:after-swap", checkCookieStatus);
    onCleanup(() => {
      document.removeEventListener("astro:after-swap", checkCookieStatus);
      window.removeEventListener("scroll", onScroll);
    });
  });

  return (
    <div
      style={{
        display: isInitialized() ? "block" : "none",
        opacity: isVisible() ? 1 : 0,
        transform: isVisible() ? "translateY(0)" : "translateY(100%)",
        transition: "opacity 300ms ease-in-out, transform 300ms ease-in-out",
        "pointer-events": isVisible() ? "auto" : "none",
      }}
      class="fixed inset-x-4 bottom-4 z-50 rounded-lg border border-muted-foreground/40 bg-card px-4 py-3 text-card-foreground shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-md"
    >
      <div class="flex items-center gap-4">
        <p class="m-0 text-sm leading-snug text-pretty">
          We use cookies to improve your experience.{" "}
          <a
            href="/legal/privacy"
            class="whitespace-nowrap underline underline-offset-2 hover:text-primary"
          >
            Privacy policy
          </a>
        </p>
        <button
          type="button"
          onClick={accept}
          class="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-semibold tracking-wide text-primary-foreground uppercase transition-colors hover:brightness-110"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;

import { createSignal, onMount } from "solid-js";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = createSignal(false);
  const [isInitialized, setIsInitialized] = createSignal(false);

  // Helper function to set a cookie
  const setCookie = (name: string, value: string, days: number) => {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      expires = `; expires=${date.toUTCString()}`;
    }
    document.cookie = `${name}=${value || ""}${expires}; path=/`;
  };

  // Helper function to get a cookie
  const getCookie = (name: string) => {
    const nameEQ = `${name}=`;
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  };

  // Handle accept button click
  const handleAccept = () => {
    setCookie("cookiebanner-accepted", "true", 365); // Set cookie for 1 year
    setIsVisible(false);
  };

  // Handle learn more button click
  const handleLearnMore = () => {
    window.open("/legal/privacy", "_blank");
  };

  // Check cookie status and show banner if needed
  const checkCookieStatus = () => {
    if (!getCookie("cookiebanner-accepted")) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        setIsVisible(true);
      }, 100);
    }
    setIsInitialized(true);
  };

  // Initialize on mount
  onMount(() => {
    checkCookieStatus();

    // Handle Astro view transitions if needed
    document.addEventListener("astro:after-swap", checkCookieStatus);

    // Cleanup
    return () => {
      document.removeEventListener("astro:after-swap", checkCookieStatus);
    };
  });

  return (
    <div
      style={{
        display: isInitialized() ? "block" : "none", // Prevent initial flicker
        opacity: isVisible() ? 1 : 0,
        transform: isVisible() ? "translateY(0)" : "translateY(100%)",
        transition: "opacity 300ms ease-in-out, transform 300ms ease-in-out",
      }}
      class="fixed right-0 bottom-6 z-50 mx-auto w-full max-w-sm rounded-lg border border-muted-foreground/40 bg-card p-5 text-card-foreground shadow-2xl sm:right-6 sm:mx-0"
    >
      <div class="flex flex-col gap-2">
        <div class="text-sm md:text-base">
          We use cookies to enhance your experience. By continuing to visit this
          site you agree to our use of cookies.
        </div>
        <div class="mt-1 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleLearnMore}
            class="rounded-md border border-primary px-4 py-2 font-medium text-primary text-sm transition-colors hover:bg-primary/5"
          >
            Learn More
          </button>
          <button
            type="button"
            onClick={handleAccept}
            class="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground text-sm transition-colors hover:brightness-110"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;

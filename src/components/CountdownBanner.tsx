import { Show, createEffect, createSignal } from "solid-js";
import CountdownTimer from "./CountdownTimer";
import confetti from "canvas-confetti";

const Banner = () => {
  const [showBanner, setShowBanner] = createSignal(false);

  const startDate = new Date("2024-05-03").getTime();
  const endDate = new Date("2024-06-10").getTime();
  const currentDate = new Date().getTime();

  createEffect(() => {
    if (
      !document.cookie.includes("showBdayBanner") &&
      currentDate > startDate &&
      currentDate < endDate
    ) {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.2 },
      });
    }
  });

  createEffect(() => {
    const handleScroll = () => {
      const banner = document.querySelector("[data-banner]");
      if (window.scrollY > 80) {
        banner!.classList.add("sticky");
        banner!.classList.remove("top-20");
        banner!.classList.add("top-0");
      } else {
        banner!.classList.remove("sticky");
        banner!.classList.add("top-20");
      }
    };

    window.addEventListener("scroll", handleScroll);

    if (
      !document.cookie.includes("showBdayBanner=false") &&
      currentDate > startDate &&
      currentDate < endDate
    ) {
      setShowBanner(true);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  });

  const closeBanner = () => {
    setShowBanner(false);
    document.cookie =
      "showBdayBanner=false; expires=Fri, 31 Dec 9999 23:59:59 GMT; path=/;";
  };

  return (
    <div
      class={`${showBanner() ? "block" : "hidden"} left-0 top-20 z-10 w-full bg-secondary-dark`}
      data-banner
    >
      <div class="mx-auto flex max-w-[85rem] flex-col items-center gap-4 px-4 py-4 lg:flex-row lg:justify-between lg:px-8">
        <h4 class="text-center font-semibold md:text-left md:text-[1.25rem]">
          Birthday week sale! 🥳 Use coupon <b>47ISNOTOLD</b> to get 15% off all
          courses
        </h4>
        <CountdownTimer endDate={endDate} />
        <button
          class="h-6 text-primary-dark"
          onClick={closeBanner}
          data-close-button
        >
          <svg
            id="menu-icon"
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Banner;

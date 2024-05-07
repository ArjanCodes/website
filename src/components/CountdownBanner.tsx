import { createEffect, createSignal, onCleanup } from "solid-js";
import confetti from "canvas-confetti";

const oneSecondInMs = 1000;
const oneMinuteInMs = 60 * oneSecondInMs;
const oneHourInMs = 60 * oneMinuteInMs;
const oneDayInMs = 24 * oneHourInMs;

type Props = {
  startDate: number;
  endDate: number;
};

const Banner = (props: Props) => {
  const { startDate, endDate } = props;
  const [showBanner, setShowBanner] = createSignal(false);

  const currentDate = new Date().getTime();

  const remainingTime = endDate - currentDate;

  const [days, setDays] = createSignal(Math.floor(remainingTime / oneDayInMs));

  const [hours, setHours] = createSignal(
    Math.floor((remainingTime / oneHourInMs) % 24),
  );

  const [minutes, setMinutes] = createSignal(
    Math.floor((remainingTime / oneMinuteInMs) % 60),
  );

  const [seconds, setSeconds] = createSignal(
    Math.floor((remainingTime / oneSecondInMs) % 60),
  );

  const interval = setInterval(() => {
    const currentDate = new Date().getTime();
    setDays(Math.floor((endDate - currentDate) / oneDayInMs));
    setHours(Math.floor(((endDate - currentDate) / oneHourInMs) % 24));
    setMinutes(Math.floor(((endDate - currentDate) / oneMinuteInMs) % 60));
    setSeconds(Math.floor(((endDate - currentDate) / oneSecondInMs) % 60));

    if (days() === 0 && hours() === 0 && minutes() === 0 && seconds() === 0) {
      clearInterval(interval);
      setShowBanner(false);
    }
  }, 1000);

  onCleanup(() => {
    clearInterval(interval);
  });

  createEffect(() => {
    if (
      !document.cookie.includes("showBdayBanner=false") &&
      currentDate > startDate &&
      currentDate < endDate
    ) {
      setShowBanner(true);
    }
  }, [startDate, endDate, currentDate]);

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
  }, [startDate, endDate, currentDate]);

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
        <div class="flex gap-2">
          <div class="flex h-16 w-16 flex-col items-center justify-center rounded-md bg-primary-dark text-fog">
            <div class="text-lg font-bold md:text-2xl">
              {days().toString().padStart(2, "0")}
            </div>
            <div class="text-xs md:text-sm">days</div>
          </div>
          <div class="flex h-16 w-16 flex-col items-center justify-center rounded-md bg-primary-dark text-fog">
            <div class="text-lg font-bold md:text-2xl">
              {hours().toString().padStart(2, "0")}
            </div>
            <div class="text-xs md:text-sm">hours</div>
          </div>
          <div class="flex h-16 w-16 flex-col items-center justify-center rounded-md bg-primary-dark text-fog">
            <div class="text-lg font-bold md:text-2xl">
              {minutes().toString().padStart(2, "0")}
            </div>
            <div class="text-xs md:text-sm">minutes</div>
          </div>
          <div class="flex h-16 w-16 flex-col items-center justify-center rounded-md bg-primary-dark text-fog">
            <div class="text-lg font-bold md:text-2xl">
              {seconds().toString().padStart(2, "0")}
            </div>
            <div class="text-xs md:text-sm">seconds</div>
          </div>
        </div>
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

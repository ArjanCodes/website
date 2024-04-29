import { createSignal } from "solid-js";
import CountdownTimer from "./CountdownTimer";

const CountdownBanner = () => {
  // Countdown will be visible from 3rd of June 2024 to 10th of June 2024
  const startDate = new Date("2024-06-03").getTime();
  const endDate = new Date("2024-06-10").getTime();
  const currentDate = new Date().getTime();

  // const [open, setOpen] = createSignal(
  //   currentDate > startDate && currentDate < endDate,
  // );

  const [open, setOpen] = createSignal(
    !document.cookie.includes("hideCountdownBanner"),
  );

  // On close create a cookie to hide the banner
  const handleClose = () => {
    setOpen(false);
    document.cookie = "hideCountdownBanner=true; max-age=31536000";
  };

  return (
    <div class="absolute left-0 top-24 w-full bg-secondary-dark">
      <div class="mx-auto flex max-w-[85rem] items-center justify-between px-4 py-4 sm:px-8">
        <h4 class="text-[1.25rem] font-semibold">
          Birthday week sale! 🥳 Use coupon <b>47ISNOTOLD</b> to get 15% off all
          courses
        </h4>
        <CountdownTimer endDate={endDate} />
        <button class="h-6 text-primary-dark" onClick={handleClose}>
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
              stroke-line-cap="round"
              stroke-line-join="round"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CountdownBanner;

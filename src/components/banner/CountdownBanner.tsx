import {
  createEffect,
  createSignal,
  onCleanup,
  Show,
  type JSX,
} from "solid-js";
import confetti from "canvas-confetti";
import TimeUnit from "./TimeUnit";

const oneSecondInMs = 1000;
const oneMinuteInMs = 60 * oneSecondInMs;
const oneHourInMs = 60 * oneMinuteInMs;
const oneDayInMs = 24 * oneHourInMs;

type Props = {
  children?: JSX.Element;
  startDate: number; // Expected as a timestamp in milliseconds (e.g., Date.now())
  endDate: number; // Expected as a timestamp in milliseconds (e.g., Date.now())
  href?: string;
  showConfetti?: boolean;
  showCloseButton?: boolean;
  campaignName: string;
};

const CountdownBanner = (props: Props) => {
  const {
    children,
    startDate,
    endDate,
    href,
    showConfetti,
    showCloseButton,
    campaignName,
  } = props;

  const [showBanner, setShowBanner] = createSignal(false);
  const [daysLeft, setDaysLeft] = createSignal(0);
  const [hoursLeft, setHoursLeft] = createSignal(0);
  const [minutesLeft, setMinutesLeft] = createSignal(0);
  const [secondsLeft, setSecondsLeft] = createSignal(0);

  // Set up an interval that will update the remaining time every second
  let interval: number | undefined;

  createEffect(() => {
    const updateRemainingTime = () => {
      const timeLeft = endDate - Date.now();
      setDaysLeft(Math.floor(timeLeft / oneDayInMs));
      setHoursLeft(Math.floor((timeLeft % oneDayInMs) / oneHourInMs));
      setMinutesLeft(Math.floor((timeLeft % oneHourInMs) / oneMinuteInMs));
      setSecondsLeft(Math.floor((timeLeft % oneMinuteInMs) / oneSecondInMs));

      if (timeLeft <= 0) {
        clearInterval(interval);
        setShowBanner(false);
      }
    };

    // Calculate remaining time and set the interval to update every second
    interval = window.setInterval(updateRemainingTime, 1000);
    updateRemainingTime();

    return () => clearInterval(interval);
  });

  // Only show the banner if the current date is between the startDate and endDate
  createEffect(() => {
    const currentDate = new Date().getTime();
    if (
      !document.cookie.includes(`show${campaignName}Banner=false`) &&
      currentDate > startDate &&
      currentDate < endDate
    ) {
      setShowBanner(true);

      // Show confetti if the prop is enabled
      if (showConfetti) {
        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.2 },
        });
      }
    }
  });

  createEffect(() => {
    const handleScroll = () => {
      const banner = document.querySelector("[data-banner]") as HTMLElement;
      if (window.scrollY > 80) {
        banner.classList.add("sticky", "top-0");
      } else {
        banner.classList.remove("sticky", "top-0");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  });

  // Cleanup the interval when the component is unmounted
  onCleanup(() => {
    clearInterval(interval);
  });

  return (
    <Show when={showBanner()}>
      <div
        classList={{
          "left-0 z-10 w-full bg-primary relative": true,
        }}
        data-banner
      >
        <div class="mx-auto flex max-w-[85rem] flex-col items-center gap-4 px-4 py-4 lg:flex-row lg:justify-between lg:px-8">
          <h4 class="text-primary-foreground text-center font-semibold md:text-left md:text-[1.25rem]">
            {children}
          </h4>
          <div class="flex gap-2">
            <TimeUnit unit={daysLeft()} label="days" />
            <TimeUnit unit={hoursLeft()} label="hours" />
            <TimeUnit unit={minutesLeft()} label="minutes" />
            <TimeUnit unit={secondsLeft()} label="seconds" />
            {showCloseButton && (
              <button
                class="text-primary-foreground hover:text-primary-foreground/80 z-10 ml-4 lg:ml-16"
                onClick={() => {
                  setShowBanner(false);
                  document.cookie = `show${campaignName}Banner=false; max-age=31536000`;
                }}
                aria-label="Close banner"
              >
                <span class="sr-only">Close banner</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="size-8"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
        {href && <a href={href} class="absolute inset-0"></a>}
      </div>
    </Show>
  );
};

export default CountdownBanner;

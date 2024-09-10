import { createEffect, createSignal, onCleanup, type JSX } from "solid-js";
import confetti from "canvas-confetti";
import TimeUnit from "./TimeUnit";

const oneSecondInMs = 1000;
const oneMinuteInMs = 60 * oneSecondInMs;
const oneHourInMs = 60 * oneMinuteInMs;
const oneDayInMs = 24 * oneHourInMs;

type Props = {
  children?: JSX.Element;
  startDate: number; // Expected as a timestamp in milliseconds (e.g., Date.now())
  endDate: number;   // Expected as a timestamp in milliseconds (e.g., Date.now())
  href?: string;
  showConfetti?: boolean;
};

const calcDaysLeft = (endDate: number) => Math.floor((endDate - Date.now()) / oneDayInMs);
const calcHoursLeft = (endDate: number) => Math.floor(((endDate - Date.now()) % oneDayInMs) / oneHourInMs);
const calcMinutesLeft = (endDate: number) => Math.floor(((endDate - Date.now()) % oneHourInMs) / oneMinuteInMs);
const calcSecondsLeft = (endDate: number) => Math.floor(((endDate - Date.now()) % oneMinuteInMs) / oneSecondInMs);


const CountdownBanner = (props: Props) => {
  const { children, startDate, endDate, href, showConfetti } = props;

  const [showBanner, setShowBanner] = createSignal(false);
  const [daysLeft, setDaysLeft] = createSignal(calcDaysLeft(endDate));
  const [hoursLeft, setHoursLeft] = createSignal(calcHoursLeft(endDate));
  const [minutesLeft, setMinutesLeft] = createSignal(calcMinutesLeft(endDate));
  const [secondsLeft, setSecondsLeft] = createSignal(calcSecondsLeft(endDate));

  // Set up an interval that will update the remaining time every second
  let interval: number | undefined;

  createEffect(() => {
    const updateRemainingTime = () => {
      const timeLeft = endDate - Date.now();
      setDaysLeft(calcDaysLeft(endDate));
      setHoursLeft(calcHoursLeft(endDate));
      setMinutesLeft(calcMinutesLeft(endDate));
      setSecondsLeft(calcSecondsLeft(endDate));

      if (timeLeft <= 0) {
        clearInterval(interval);
        setShowBanner(false);
      }
    };

    // Calculate remaining time and set the interval to update every second
    interval = window.setInterval(updateRemainingTime, 1000);

    return () => clearInterval(interval);
  });

  // Only show the banner if the current date is between the startDate and endDate
  createEffect(() => {
    const currentDate = new Date().getTime();
    if (
      !document.cookie.includes("showBdayBanner=false") &&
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
    <div
      classList={{
        block: showBanner(),
        hidden: !showBanner(),
        "left-0 z-10 w-full bg-secondary-dark relative": true,
      }}
      data-banner
    >
      <div class="mx-auto flex max-w-[85rem] flex-col items-center gap-4 px-4 py-4 lg:flex-row lg:justify-between lg:px-8">
        <h4 class="text-center font-semibold text-primary-dark md:text-left md:text-[1.25rem]">
          {children}
        </h4>
        <div class="flex gap-2">
          <TimeUnit unit={daysLeft()} label="days" />
          <TimeUnit unit={hoursLeft()} label="hours" />
          <TimeUnit unit={minutesLeft()} label="minutes" />
          <TimeUnit unit={secondsLeft()} label="seconds" />
        </div>
      </div>
      {href && <a href={href} class="absolute inset-0"></a>}
    </div>
  );
};

export default CountdownBanner;

import { createEffect, createSignal, onCleanup, type JSX } from "solid-js";
import confetti from "canvas-confetti";
import TimeUnit from "./TimeUnit";

const oneSecondInMs = 1000;
const oneMinuteInMs = 60 * oneSecondInMs;
const oneHourInMs = 60 * oneMinuteInMs;
const oneDayInMs = 24 * oneHourInMs;

type Props = {
  children?: JSX.Element;
  startDate: number;
  endDate: number;
  href?: string;
  showConfetti?: boolean;
};

const calculateTimeLeft = (endDate: number) => {
  const currentDate = new Date().getTime();
  const remainingTime = endDate - currentDate;
  return {
    days: Math.floor(remainingTime / oneDayInMs),
    hours: Math.floor((remainingTime / oneHourInMs) % 24),
    minutes: Math.floor((remainingTime / oneMinuteInMs) % 60),
    seconds: Math.floor((remainingTime / oneSecondInMs) % 60),
  };
};

const CountdownBanner = (props: Props) => {
  const { children, startDate, endDate, href, showConfetti } = props;
  const [showBanner, setShowBanner] = createSignal(false);

  const [timeLeft, setTimeLeft] = createSignal(calculateTimeLeft(endDate));

  const interval = setInterval(() => {
    const { days, hours, minutes, seconds } = calculateTimeLeft(endDate);
    setTimeLeft({ days, hours, minutes, seconds });

    if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
      clearInterval(interval);
      setShowBanner(false);
    }
  }, 1000);

  createEffect(() => {
    const currentDate = new Date().getTime();
    if (
      !document.cookie.includes("showBdayBanner=false") &&
      currentDate > startDate &&
      currentDate < endDate
    ) {
      setShowBanner(true);
      if (showConfetti) {
        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.2 },
        });
      }
    }
  }, [startDate, endDate]);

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
          <TimeUnit unit={timeLeft().days} label="days" />
          <TimeUnit unit={timeLeft().hours} label="hours" />
          <TimeUnit unit={timeLeft().minutes} label="minutes" />
          <TimeUnit unit={timeLeft().seconds} label="seconds" />
        </div>
      </div>
      {href && <a href={href} class="absolute inset-0"></a>}
    </div>
  );
};

export default CountdownBanner;

import { createEffect, createSignal, onCleanup, type JSX } from "solid-js";
import confetti from "canvas-confetti";
import TimeUnit from "./TimeUnit";
import CloseButton from "./CloseButton";

const oneSecondInMs = 1000;
const oneMinuteInMs = 60 * oneSecondInMs;
const oneHourInMs = 60 * oneMinuteInMs;
const oneDayInMs = 24 * oneHourInMs;

type Props = {
  children?: JSX.Element;
  startDate: number;
  endDate: number;
};

const Banner = (props: Props) => {
  const { children, startDate, endDate } = props;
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

  createEffect(() => {
    if (
      !document.cookie.includes("showBdayBanner=false") &&
      currentDate > startDate &&
      currentDate < endDate
    ) {
      setShowBanner(true);
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.2 },
      });
    }
  }, [startDate, endDate, currentDate]);

  createEffect(() => {
    const handleScroll = () => {
      const banner = document.querySelector("[data-banner]") as HTMLElement;
      if (window.scrollY > 80) {
        banner.classList.add("sticky");
        banner.classList.remove("top-20");
        banner.classList.add("top-0");
      } else {
        banner.classList.remove("sticky");
        banner.classList.add("top-20");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  });

  onCleanup(() => {
    clearInterval(interval);
  });

  const closeBanner = () => {
    setShowBanner(false);
    document.cookie =
      "showBdayBanner=false; expires=Fri, 31 Dec 9999 23:59:59 GMT; path=/;";
  };

  return (
    <div
      classList={{
        block: showBanner(),
        hidden: !showBanner(),
        "left-0 top-20 z-10 w-full bg-secondary-dark": true,
      }}
      data-banner
    >
      <div class="mx-auto flex max-w-[85rem] flex-col items-center gap-4 px-4 py-4 lg:flex-row lg:justify-between lg:px-8">
        <h4 class="text-center font-semibold md:text-left md:text-[1.25rem]">
          {children}
        </h4>
        <div class="flex gap-2">
          <TimeUnit unit={days()} label="days" />
          <TimeUnit unit={hours()} label="hours" />
          <TimeUnit unit={minutes()} label="minutes" />
          <TimeUnit unit={seconds()} label="seconds" />
        </div>
        <CloseButton handleCloseBanner={closeBanner} />
      </div>
    </div>
  );
};

export default Banner;

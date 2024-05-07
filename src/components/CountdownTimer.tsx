import { createSignal, onCleanup } from "solid-js";

type Props = {
  currentDate: number;
  endDate: number;
};

const oneSecondInMs = 1000;
const oneMinuteInMs = 60 * oneSecondInMs;
const oneHourInMs = 60 * oneMinuteInMs;
const oneDayInMs = 24 * oneHourInMs;

const CountdownTimer = (props: Props) => {
  const { currentDate, endDate } = props;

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
    }
  }, 1000);

  onCleanup(() => {
    clearInterval(interval);
  });

  return (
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
  );
};

export default CountdownTimer;

import { createSignal, For, onCleanup, onMount, Show } from "solid-js";

const second = 1000;
const minute = 60 * second;
const hour = 60 * minute;
const day = 24 * hour;

type Props = {
  endsAt: number;
};

const split = (remaining: number) => {
  const left = Math.max(remaining, 0);
  return [
    { value: Math.floor(left / day), label: "days" },
    { value: Math.floor((left % day) / hour), label: "hrs" },
    { value: Math.floor((left % hour) / minute), label: "min" },
    { value: Math.floor((left % minute) / second), label: "sec" },
  ];
};

const PromoCountdown = (props: Props) => {
  const [remaining, setRemaining] = createSignal(props.endsAt - Date.now());

  onMount(() => {
    const tick = () => {
      const next = props.endsAt - Date.now();
      setRemaining(next);
      if (next <= 0) {
        clearInterval(interval);
        document
          .querySelectorAll<HTMLElement>("[data-promo]")
          .forEach((element) => element.setAttribute("hidden", ""));
      }
    };
    const interval = window.setInterval(tick, second);
    tick();
    onCleanup(() => clearInterval(interval));
  });

  const units = () =>
    split(remaining()).filter((unit, index) => index > 0 || unit.value > 0);

  return (
    <div
      class="flex items-baseline gap-1.5 tabular-nums"
      role="timer"
      aria-live="off"
      aria-label="Offer ends in"
    >
      <For each={units()}>
        {(unit, index) => (
          <>
            <Show when={index() > 0}>
              <span
                class="text-xs font-semibold text-white/40"
                aria-hidden="true"
              >
                :
              </span>
            </Show>
            <span class="flex items-baseline gap-1">
              <span class="text-sm font-bold tracking-tight text-emerald-400 sm:text-base">
                {unit.value.toString().padStart(2, "0")}
              </span>
              <span class="text-[0.625rem] font-semibold text-white/70 uppercase">
                {unit.label}
              </span>
            </span>
          </>
        )}
      </For>
    </div>
  );
};

export default PromoCountdown;

import { createEffect, createSignal } from "solid-js";

type Props = {
  unit: number;
  label: string;
};

const TimeUnit = (props: Props) => {
  const { label } = props;

  const [unit, setUnit] = createSignal(props.unit);

  createEffect(() => {
    setUnit(props.unit);
  }, [props.unit]);

  return (
    <div class="flex size-14 flex-col items-center justify-center rounded-md bg-slate-800 text-stone-100 md:size-16">
      <div class="text-lg font-bold md:text-2xl">
        {unit().toString().padStart(2, "0")}
      </div>
      <div class="text-xs md:text-sm">{label}</div>
    </div>
  );
};

export default TimeUnit;

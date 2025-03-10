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
    <div class="bg-secondary text-secondary-foreground flex size-14 flex-col items-center justify-center rounded-md md:size-16">
      <div class="text-lg font-bold md:text-2xl">
        {unit().toString().padStart(2, "0")}
      </div>
      <div class="text-xs md:text-sm">{label}</div>
    </div>
  );
};

export default TimeUnit;

import { Index, createSignal } from "solid-js";
import { Collapse } from "@/components/ui/accordion/Collapse";

type Module = {
  title: string;
  description: string;
  topics: string[];
};

type Props = {
  modules: Module[];
  idPrefix: string;
  defaultOpen?: number;
};

const CurriculumModules = (props: Props) => {
  const [openIndex, setOpenIndex] = createSignal(props.defaultOpen ?? -1);

  const toggle = (index: number) =>
    setOpenIndex((current) => (current === index ? -1 : index));

  return (
    <div class="border-border bg-card divide-border divide-y overflow-hidden rounded-xl border">
      <Index each={props.modules}>
        {(module, index) => {
          const isOpen = () => openIndex() === index;
          const buttonId = `${props.idPrefix}-module-btn-${index}`;
          const regionId = `${props.idPrefix}-module-region-${index}`;
          return (
            <section>
              <button
                id={buttonId}
                aria-controls={regionId}
                aria-expanded={isOpen()}
                class="hover:bg-muted/50 flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left transition-colors duration-200 sm:gap-4 sm:px-6"
                onClick={() => toggle(index)}
              >
                <span class="text-primary font-mono text-xs sm:text-sm">
                  0{index + 1}
                </span>
                <span class="text-foreground flex-1 text-base font-semibold sm:text-lg">
                  {module().title}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class={`text-muted-foreground shrink-0 transition-transform duration-300 ease-in-out ${isOpen() ? "rotate-180" : "rotate-0"}`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <Collapse
                value={isOpen()}
                class="overflow-hidden transition-all duration-300 ease-in-out"
                id={regionId}
                role="region"
                aria-labelledby={buttonId}
              >
                <div class="px-4 pb-5 sm:px-6 sm:pb-6">
                  <p class="text-muted-foreground border-border mb-3 border-t pt-4 text-sm sm:text-base">
                    {module().description}
                  </p>
                  <ul class="space-y-2.5">
                    <Index each={module().topics}>
                      {(topic) => (
                        <li class="text-muted-foreground flex items-start gap-2.5 text-sm sm:text-base">
                          <span
                            aria-hidden="true"
                            class="bg-primary/60 mt-2 size-1 shrink-0 rounded-full"
                          />
                          <span>{topic()}</span>
                        </li>
                      )}
                    </Index>
                  </ul>
                </div>
              </Collapse>
            </section>
          );
        }}
      </Index>
    </div>
  );
};

export default CurriculumModules;

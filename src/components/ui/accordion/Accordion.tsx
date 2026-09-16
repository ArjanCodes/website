import { createSignal, Index, type JSX } from "solid-js";
import { Collapse } from "@/components/ui/accordion/Collapse";

type AccordionItem = {
  title: string | JSX.Element;
  content?: string | JSX.Element;
};

const Accordion = (props: { items: AccordionItem[] }) => {
  const [items, setItems] = createSignal(
    (props.items || []).map(({ title, content }) => ({
      title,
      content,
      isExpanded: false,
    })),
  );

  function handleAccordion(clickedIndex: number) {
    setItems((items) =>
      items.map((item, index) => ({
        ...item,
        isExpanded:
          clickedIndex === index ? !items[clickedIndex].isExpanded : false,
      })),
    );
  }

  function getToggleAriaAttrs(index: number, isExpanded: boolean) {
    return {
      id: `accordion_btn_${index}`,
      "aria-controls": `region_${index}`,
      "aria-expanded": isExpanded,
    };
  }

  function getCollapseAriaAttrs(index: number) {
    return {
      id: `region_${index}`,
      role: "region",
      "aria-labelledby": `accordion_btn_${index}`,
    };
  }
  return (
    <div class="flex w-full flex-col place-content-center items-center gap-4 sm:gap-7">
      <Index each={items()}>
        {(item, index) => (
          <section class="w-full rounded-md bg-card text-foreground">
            <button
              class={`m-0 flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg p-4 text-left font-bold text-inherit ${item().isExpanded ? "shadow-none hover:rounded-none" : "shadow-md"} transition-all duration-300 ease-in-out hover:bg-muted sm:text-xl`}
              onClick={() => handleAccordion(index)}
              {...getToggleAriaAttrs(index, item().isExpanded)}
            >
              {item().title}
              <span
                class={`ChevronButton ${item().isExpanded ? "rotate-180" : "rotate-0"}`}
              >
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>
            <Collapse
              value={item().isExpanded}
              class={`overflow-hidden transition-all duration-300 ease-in-out ${item().isExpanded ? "shadow-md" : "shadow-none"}`}
              {...getCollapseAriaAttrs(index)}
            >
              <p class="block text-base text-foreground sm:text-lg">
                {item().content}
              </p>
            </Collapse>
          </section>
        )}
      </Index>
    </div>
  );
};

export default Accordion;

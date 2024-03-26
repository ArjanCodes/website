import { Index, createSignal, type JSX } from "solid-js";
import { Collapse } from "./Collapse";

type AccordionItem = {
  title: string;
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
      items.map((question, index) => ({
        ...question,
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
        {(question, index) => (
          <section class="w-full rounded-md  bg-white text-primary-dark">
            <button
              class={`m-0 flex w-full cursor-pointer items-center justify-between rounded-lg p-4 text-left font-bold text-inherit ${question().isExpanded ? "shadow-none" : "shadow-md"} transition-shadow duration-300 ease-in-out hover:underline hover:underline-offset-2 sm:text-xl`}
              onClick={() => handleAccordion(index)}
              {...getToggleAriaAttrs(index, question().isExpanded)}
            >
              {question().title}
              <span
                class={`ChevronButton ${question().isExpanded ? "rotate-180" : "rotate-0"}`}
              >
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
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>
            <Collapse
              value={question().isExpanded}
              class={`overflow-hidden transition-all duration-300 ease-in-out ${question().isExpanded ? "shadow-md" : "shadow-none"}`}
              {...getCollapseAriaAttrs(index)}
            >
              <p class="block text-base text-primary-light sm:text-lg">
                {question().content}
              </p>
            </Collapse>
          </section>
        )}
      </Index>
    </div>
  );
};

export default Accordion;

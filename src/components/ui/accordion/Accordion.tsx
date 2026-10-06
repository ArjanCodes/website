import {
  createSignal,
  Index,
  type JSX,
  onCleanup,
  onMount,
  Show,
} from "solid-js";
import { Collapse } from "@/components/ui/accordion/Collapse";

type AccordionItem = {
  id?: string;
  title: string | JSX.Element;
  content?: string | JSX.Element;
};

const Accordion = (props: { items: AccordionItem[] }) => {
  const [items, setItems] = createSignal(
    (props.items || []).map(({ id, title, content }) => ({
      id,
      title,
      content,
      isExpanded: false,
    })),
  );
  const [copiedId, setCopiedId] = createSignal<string>();
  const [copyStatus, setCopyStatus] = createSignal("");
  let copyTimer: ReturnType<typeof setTimeout> | undefined;
  let pendingAnchor: string | undefined;

  function scrollToQuestion(id: string) {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }

  onMount(() => {
    function openLinkedQuestion() {
      const id = window.location.hash.slice(1);
      const target = items().find((item) => item.id === id);
      if (!target) return;
      pendingAnchor = target.isExpanded ? undefined : id;
      setItems((items) =>
        items.map((item) => ({ ...item, isExpanded: item.id === id })),
      );
      scrollToQuestion(id);
    }

    openLinkedQuestion();
    window.addEventListener("hashchange", openLinkedQuestion);
    onCleanup(() =>
      window.removeEventListener("hashchange", openLinkedQuestion),
    );
  });

  onCleanup(() => clearTimeout(copyTimer));

  async function copyLink(id: string) {
    const url = new URL(window.location.href);
    url.hash = id;
    try {
      await navigator.clipboard.writeText(url.href);
      setCopiedId(id);
      setCopyStatus("Link copied to clipboard.");
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        setCopiedId(undefined);
        setCopyStatus("");
      }, 2000);
    } catch {
      setCopyStatus(
        "Couldn't copy automatically. Copy the link from the dialog.",
      );
      window.prompt("Copy this question's link:", url.href);
    }
  }

  function handleAccordion(clickedIndex: number) {
    pendingAnchor = undefined;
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
      id: `${items()[index].id ?? `accordion_${index}`}_btn`,
      "aria-controls": `${items()[index].id ?? `accordion_${index}`}_region`,
      "aria-expanded": isExpanded,
    };
  }

  function getCollapseAriaAttrs(index: number) {
    return {
      id: `${items()[index].id ?? `accordion_${index}`}_region`,
      role: "region",
      "aria-labelledby": `${items()[index].id ?? `accordion_${index}`}_btn`,
    };
  }
  return (
    <div class="flex w-full flex-col place-content-center items-center gap-4 sm:gap-7">
      <span class="sr-only" role="status">
        {copyStatus()}
      </span>
      <Index each={items()}>
        {(item, index) => (
          <section
            id={item().id}
            class="w-full scroll-mt-24 rounded-md bg-card text-foreground"
          >
            <button
              type="button"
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
              onExpanded={() => {
                if (pendingAnchor === item().id && pendingAnchor) {
                  scrollToQuestion(pendingAnchor);
                  pendingAnchor = undefined;
                }
              }}
              class={`overflow-hidden transition-all duration-300 ease-in-out ${item().isExpanded ? "shadow-md" : "shadow-none"}`}
              {...getCollapseAriaAttrs(index)}
            >
              <p class="block text-base text-foreground sm:text-lg">
                {item().content}
              </p>
              <div class="flex justify-end px-4 pb-3">
                <Show when={item().id}>
                  {(id) => (
                    <button
                      type="button"
                      class="cursor-pointer rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
                      aria-label={`Copy link to: ${item().title}`}
                      title={
                        copiedId() === id()
                          ? "Link copied!"
                          : "Copy link to question"
                      }
                      onClick={() => copyLink(id())}
                    >
                      <svg
                        aria-hidden="true"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <Show
                          when={copiedId() === id()}
                          fallback={
                            <>
                              <path d="M10 13a5 5 0 0 0 7 .5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
                              <path d="M14 11a5 5 0 0 0-7-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
                            </>
                          }
                        >
                          <path d="m5 12 4 4L19 6" />
                        </Show>
                      </svg>
                    </button>
                  )}
                </Show>
              </div>
            </Collapse>
          </section>
        )}
      </Index>
    </div>
  );
};

export default Accordion;

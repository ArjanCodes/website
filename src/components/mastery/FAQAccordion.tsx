import Accordion from "@/components/ui/accordion/Accordion";
import type { FaqItem } from "./faq";

const FAQAccordion = (props: { items: FaqItem[] }) => (
  <Accordion
    items={props.items.map(({ id, question, answer }) => ({
      id,
      title: question,
      content: (
        <div
          class="space-y-2 px-4 py-4 [&_a]:underline [&_a]:underline-offset-2"
          innerHTML={answer}
        />
      ),
    }))}
  />
);

export default FAQAccordion;

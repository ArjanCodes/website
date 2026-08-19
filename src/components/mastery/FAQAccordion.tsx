import Accordion from "@/components/ui/accordion/Accordion";

const FAQAccordion = () => {
  const items = [
    {
      title: "Who is Software Design Mastery for?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Developers who can already write code and want to get deliberate
            about how they structure it. If you've shipped software and felt a
            system get harder to change over time, this program is aimed at you.
          </span>
        </span>
      ),
    },
    {
      title: "Do I need to know a specific programming language?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            The course material is written in Python, but the program teaches
            design, not syntax. The principles and trade-offs you learn apply to
            any programming language.
          </span>
        </span>
      ),
    },
    {
      title: "What's the difference between Basic and Complete?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Basic gives you the full learning pathway, all three levels, plus
            access to the student community. Complete adds all additional
            content and monthly live sessions with Arjan.
          </span>
        </span>
      ),
    },
    {
      title: "Is this a subscription?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Basic and Complete are billed yearly. The lifetime option is a
            single payment with no renewal.
          </span>
        </span>
      ),
    },
    {
      title: "What happens when my year ends?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            You keep access as long as your plan is active. Renew to keep going,
            or move to the lifetime option at any time.
          </span>
        </span>
      ),
    },
    {
      title: "Can I get this for my whole team?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Yes, see the{" "}
            <a
              href="/teams"
              class="underline underline-offset-2"
            >
              Teams page
            </a>{" "}
            for team seats and invoicing.
          </span>
        </span>
      ),
    },
    {
      title: "Is there a refund policy?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">Yes, 30 days, no questions asked.</span>
        </span>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;

import Accordion from "@/components/ui/accordion/Accordion";

const FAQAccordion = () => {
  const items = [
    {
      title: "Who is Software Design Mastery for?",
      content: (
        <div class="space-y-2 px-4 py-4">
          <p>
            Developers who can already write code and want to get deliberate
            about how they structure it. If you've shipped software and felt a
            system get harder to change over time, this program is aimed at you.
          </p>
        </div>
      ),
    },
    {
      title: "Do I need to know a specific programming language?",
      content: (
        <div class="space-y-2 px-4 py-4">
          <p>
            The program teaches design, not syntax. Examples are readable if
            you're comfortable in any mainstream object-oriented language.
          </p>
        </div>
      ),
    },
    {
      title: "What's the difference between Basic and Complete?",
      content: (
        <div class="space-y-2 px-4 py-4">
          <p>
            Basic covers the Core Designer and System Designer levels. Complete
            adds the Master Designer level, worked case studies and community
            access.
          </p>
        </div>
      ),
    },
    {
      title: "Is this a subscription?",
      content: (
        <div class="space-y-2 px-4 py-4">
          <p>
            Basic and Complete are billed yearly. The lifetime option is a
            single payment with no renewal.
          </p>
        </div>
      ),
    },
    {
      title: "Can I upgrade later?",
      content: (
        <div class="space-y-2 px-4 py-4">
          <p>
            Yes. You'll find upgrade links inside the platform, and you pay the
            difference between the plans.
          </p>
        </div>
      ),
    },
    {
      title: "What happens when my year ends?",
      content: (
        <div class="space-y-2 px-4 py-4">
          <p>
            You keep access as long as your plan is active. Renew to keep going,
            or move to the lifetime option at any time.
          </p>
        </div>
      ),
    },
    {
      title: "Can I get this for my whole team?",
      content: (
        <div class="space-y-2 px-4 py-4">
          <p>
            Yes, see the{" "}
            <span class="text-foreground font-bold">
              <a href="/teams">Teams page</a>
            </span>{" "}
            for licences and invoicing.
          </p>
        </div>
      ),
    },
    {
      title: "Is there a refund policy?",
      content: (
        <div class="space-y-2 px-4 py-4">
          <p>Yes, 30 days, no questions asked.</p>
        </div>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;

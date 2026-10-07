import Accordion from "@/components/ui/accordion/Accordion";

const FAQAccordion = () => {
  const items = [
    {
      id: "faq-audience",
      title: "Who is Software Design Mastery for?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Software Design Mastery is for developers who can already make
            software work and want to understand <strong>why</strong> good
            software is structured the way it is.
          </span>
          <span class="block">
            That includes junior and intermediate developers who want to grow
            toward senior-level thinking, as well as developers who use AI
            heavily and have realized they can now build systems that are more
            complex than they fully understand.
          </span>
          <span class="block">
            You should be comfortable reading and writing code. The program
            builds from there, so you can get started with little or no
            architecture experience.
          </span>
        </span>
      ),
    },
    {
      id: "faq-programming-language",
      title: "Do I need to know a specific programming language?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            The examples and exercises use Python to explore software design.
            The principles and trade-offs you learn apply to other programming
            languages as well.
          </span>
        </span>
      ),
    },
    {
      id: "faq-ai",
      title: "Does software design still matter when AI can write code?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            <strong>
              AI makes software design judgment even more valuable.
            </strong>
          </span>
          <span class="block">
            AI can produce code extremely quickly. Evaluating that code takes
            judgment, which you develop through practice and experience.
          </span>
          <span class="block">
            You still need to decide where responsibilities belong, which
            abstractions make sense, how components should interact, what
            trade-offs are acceptable, and whether the generated code actually
            fits your system.
          </span>
          <span class="block">
            Software Design Mastery teaches you how to make those decisions and
            use AI without giving up control of your codebase. AI is integrated
            throughout the program, so you'll see where it can help and where
            you need to be especially careful.
          </span>
        </span>
      ),
    },
    {
      id: "faq-basic-vs-complete",
      title: "What's the difference between Basic and Complete?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Basic gives you the complete Software Design Mastery learning
            pathway, including all three levels, exercises, quizzes, and access
            to the student community. Complete includes everything in Basic,
            plus the Mastery Content Library with additional courses, deep
            dives, Design Wins, and workshop recordings. The library will
            continue to grow with new material over time.
          </span>
        </span>
      ),
    },
    {
      id: "faq-content-library",
      title: "What's included in the Mastery Content Library?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            The library contains additional material for going deeper beyond the
            core Mastery pathway. It currently includes courses on Pythonic
            Design Patterns, Domain Modeling, and Advanced Python, Design Wins,
            and recordings of previous workshops and live sessions. New material
            will be added to the library over time.
          </span>
        </span>
      ),
    },
    {
      id: "faq-subscription",
      title: "Is this a subscription?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Basic and Complete are subscriptions and automatically renew at the
            end of your chosen billing period. Depending on the payment option
            you choose, you can pay monthly or yearly. You can cancel at any
            time to prevent the next renewal. Complete Lifetime is a single
            payment with no renewal.
          </span>
        </span>
      ),
    },
    {
      id: "faq-parity-pricing",
      title: "Do you offer parity pricing?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            No, I don't offer purchasing power parity pricing. If you're looking
            for a lower upfront cost, the monthly subscription lets you pay one
            month at a time instead of paying for a full year or lifetime
            access.
          </span>
        </span>
      ),
    },
    {
      id: "faq-scholarships",
      title: "Do you offer scholarships?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            No, I don't offer scholarships. If the upfront cost is a barrier,
            consider the monthly subscription. It gives you a lower-cost way to
            get started, and you can cancel at any time.
          </span>
        </span>
      ),
    },
    {
      id: "faq-cancellation",
      title: "What happens if I cancel my subscription?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            You'll keep access to everything included in your plan until the end
            of your current billing period. After that, your access ends and you
            won't be charged again. If you'd prefer permanent access without a
            recurring subscription, you can choose Complete Lifetime.
          </span>
        </span>
      ),
    },
    {
      id: "faq-teams",
      title: "Can I get this for my whole team?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Yes. We offer team packages with multiple seats and company
            invoicing. See the{" "}
            <a href="/teams" class="underline underline-offset-2">
              Teams page
            </a>{" "}
            for details.
          </span>
        </span>
      ),
    },
    {
      id: "faq-live-sessions",
      title: "Are there live sessions?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            I occasionally organize live workshops, Q&As, and other sessions for
            Mastery members. These are bonuses rather than a fixed part of the
            program, so there is no guaranteed schedule. Recordings of selected
            sessions may be added to the Mastery Content Library.
          </span>
        </span>
      ),
    },
    {
      id: "faq-refund-policy",
      title: "Is there a refund policy?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Monthly plans come with a 7-day money-back guarantee. Yearly and
            lifetime plans come with a 30-day money-back guarantee. If it's not
            right for you, request a refund within your plan's guarantee period
            and we'll give you a full refund. No questions asked. You can also
            cancel your subscription at any time to prevent the next renewal.
          </span>
        </span>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;

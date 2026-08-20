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
            The examples and exercises use Python, but the program teaches
            design, not syntax. The principles and trade-offs you learn apply to
            other programming languages as well.
          </span>
        </span>
      ),
    },
    {
      title: "Does software design still matter when AI can write code?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            More than ever. AI makes it much faster to produce code, but you
            still need to decide what to build, how to structure it, which
            trade-offs to make, and whether the generated code actually makes
            sense. Software Design Mastery teaches you how to make those
            decisions and use AI without giving up control of your codebase. AI
            is integrated throughout the program, so you'll see where it can
            help and where you need to be especially careful.
          </span>
        </span>
      ),
    },
    {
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
      title: "Is there a refund policy?",
      content: (
        <span class="block space-y-2 px-4 py-4">
          <span class="block">
            Yearly and lifetime plans come with a 30-day money-back guarantee.
            If it's not right for you, we'll give you a full refund. No
            questions asked. Monthly plans aren't covered by the guarantee, but
            you can cancel at any time.
          </span>
        </span>
      ),
    },
  ];

  return <Accordion items={items} />;
};

export default FAQAccordion;

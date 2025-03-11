import Accordion from "@/components/ui/accordion/Accordion";

type Props = {
  curriculum: {
    title: string;
    description?: string | undefined;
    package?: string[] | undefined;
    isNew?: boolean | undefined;
    sections?:
      | {
          content: string;
          title: string;
        }[]
      | undefined;
  }[];
};

const CurriculumAccordion = (props: Props) => {
  const { curriculum } = props;

  const items = curriculum
    .map((item, index) => {
      return {
        title: (
          <div class="flex flex-wrap items-center gap-5">
            <span>
              {index + 1}. {item.title}{" "}
              {item.package?.includes("professional") ||
              item.package?.includes("complete")
                ? "[COMPLETE/PROFESSIONAL package only]"
                : null}
            </span>
            {item.isNew && (
              <span class="bg-primary rounded-lg px-2 py-1 text-center text-sm font-bold whitespace-nowrap uppercase">
                Brand new!
              </span>
            )}
          </div>
        ),
        content: (
          <div class="text-foreground space-y-4 px-4 py-4 text-base">
            {item.description && <p>{item.description}</p>}
            {item.sections && (
              <ul class="list-inside space-y-2">
                {item.sections.map((section) => (
                  <li>
                    {section.title && <b>{section.title}:</b>} {section.content}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ),
      };
    })
    .concat({
      title: (
        <div class="flex flex-wrap items-center gap-5">
          <span>
            {curriculum.length + 1}. Pythonic Patterns Course Extension
          </span>

          <span class="bg-primary text-primary-foreground rounded-lg px-2 py-1 text-center text-sm font-bold whitespace-nowrap uppercase">
            Now Available!
          </span>
        </div>
      ),
      content: (
        <div class="text-foreground space-y-4 px-4 py-4 text-base">
          <p>
            <span class="font-bold">Design Patterns</span> are like the dovetail
            joint in carpentry—reliable, reusable solutions. The classic 1994
            book introduced patterns based on object-oriented design, but those
            are now nearly 30 years old. Sticking with them can leave your code
            feeling outdated. ⚙️
          </p>
          <p>
            That's why I created{" "}
            <span class="font-bold">Pythonic Patterns</span>, an extension of{" "}
            <span class="font-bold">The Software Designer Mindset</span>. It
            brings modern language features and moves beyond rigid
            object-oriented methods. 🐍✨
          </p>
          <p>
            <span class="font-bold">Pythonic Patterns</span> includes my
            favorite, battle-tested patterns, adapted for modern languages like
            Python. You'll learn to harness {""}
            <span class="font-bold">powerful tools</span> like protocol classes,
            tuples, higher-order functions, and partial function application.
            With these, you'll be able to design{" "}
            <span class="font-bold">cleaner, faster software</span> like never
            before.
          </p>
          <p class="w-full text-left font-bold">Here's what you'll get:</p>
          <ul class="ml-4 w-full list-inside list-disc space-y-2 sm:ml-6">
            <li>
              3+ hours of extra video content covering modern versions of{" "}
              <span class="font-bold">
                Strategy, Bridge, Command, Template Method,
              </span>{" "}
              and more
            </li>
            <li>Advanced patterns using functional programming concepts</li>
            <li>Practical Python code examples 🐍</li>
            <li>
              Quizzes, exercises and{" "}
              <span class="font-bold">Mermaid diagrams</span>
            </li>
            <li>
              <span class="font-bold">Reference implementations</span> for each
              pattern
            </li>
            <li>
              <span class="font-bold">Lifetime access</span> and{" "}
              <span class="font-bold">A Certificate of Completion</span> 🎓
            </li>
          </ul>
          <p>
            Regular price: <span class="font-bold">$179</span>. But, if you
            order <span class="font-bold">Pythonic Patterns</span> along with{" "}
            <span class="font-bold">The Software Designer Mindset</span> today,
            it's just <span class="font-bold">$99</span>. Simply select the
            extension at checkout to get the discount.
          </p>
        </div>
      ),
    });

  return <Accordion items={items} />;
};

export default CurriculumAccordion;

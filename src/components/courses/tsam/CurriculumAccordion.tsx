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
  const items = curriculum.map((item, index) => {
    return {
      title: (
        <div class="flex items-center gap-5">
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
              {item.sections.map((section, innerIndex) => (
                <li>
                  <b>
                    {index + 1}.{innerIndex + 1}. {section.title}
                  </b>
                  : {section.content}
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    };
  });

  return <Accordion items={items} />;
};

export default CurriculumAccordion;
